# One-time AWS setup — owner-run

The site works locally without an AWS account. The steps below create real IAM and hosting resources. They are prepared for a standard commercial AWS account; they have not been executed in your account. Do not send credentials to the assistant. Use an authorized federated session with MFA and a reviewed budget.

## 1. Prepare the repository

Publish this checkout to your intended GitHub repository, using `main` as the deployment branch. The examples use `OWNER/aws-blueprint`; replace OWNER with your exact GitHub owner. Do not enable cloud deployment yet.

In repository Settings → Environments, create **aws-preview** and **production**. Restrict both to `main`. Configure required reviewers on **production**, with self-review prevention where available. Verify that these protection features are supported for the repository's visibility and plan. An `environment:` field alone does not pause a job. Do not set `AWS_DEPLOY_ENABLED` until this protection is working.

## 2. Select and verify your AWS target

Install AWS CLI v2 for your machine using the official instructions. Authenticate with your organization's federated/Identity Center profile. These examples assume your selected profile has already been authenticated; they never create access keys.

```sh
export AWS_PROFILE=YOUR_FEDERATED_PROFILE
export AWS_REGION=us-east-1
aws sts get-caller-identity
aws configure get region
```

Read the account ID from the first result. Verify it manually, then set:

```sh
export EXPECTED_ACCOUNT_ID=YOUR_12_DIGIT_ACCOUNT_ID
export STACK_NAME=blueprint-dev
export REPOSITORY=OWNER/aws-blueprint
```

The supplied bootstrap permissions are scoped to lowercase stack names starting with `blueprint-`, and buckets generated for that stack's `SiteBucket` resource. Use a dedicated learning account. Review `samples/infra/bootstrap.yaml` before running it.

## 3. Register GitHub's OIDC provider

Check whether the provider already exists:

```sh
aws iam list-open-id-connect-providers
```

If `arn:aws:iam::ACCOUNT_ID:oidc-provider/token.actions.githubusercontent.com` exists, inspect it with `aws iam get-open-id-connect-provider --open-id-connect-provider-arn ...`. It must have the expected URL and `sts.amazonaws.com` client ID. Reuse it; do not delete or replace a shared provider.

If it is absent, create it once:

```sh
aws iam create-open-id-connect-provider \
  --url https://token.actions.githubusercontent.com \
  --client-id-list sts.amazonaws.com
```

The current IAM API can retrieve the provider certificate thumbprint when it is omitted. Check current official IAM guidance for your account requirements. Set the resulting ARN:

```sh
export OIDC_PROVIDER_ARN="arn:aws:iam::${EXPECTED_ACCOUNT_ID}:oidc-provider/token.actions.githubusercontent.com"
```

## 4. Create the three scoped roles

This bootstrap creates a preview role, a production deployment role and a CloudFormation service role. The GitHub roles trust only the exact repository/environment subjects. Neither can create IAM roles. The CloudFormation role cannot create IAM resources.

```sh
aws cloudformation deploy \
  --stack-name blueprint-bootstrap \
  --template-file samples/infra/bootstrap.yaml \
  --capabilities CAPABILITY_IAM \
  --parameter-overrides \
    "Repository=$REPOSITORY" \
    "OidcProviderArn=$OIDC_PROVIDER_ARN" \
    "SiteStackName=$STACK_NAME"
aws cloudformation describe-stacks --stack-name blueprint-bootstrap \
  --query 'Stacks[0].Outputs'
```

Review the exact role policies, not just their names. `ValidateTemplate` and resource-creation operations require wildcard scope where the service has no existing resource ID. The CloudFormation role has specific S3 and CloudFront actions and no general administrator policy. Its CloudFront management permissions cover generated resources in this account. Use a dedicated account; after initial creation you can narrow those ARNs to the created resource IDs. Publishing is restricted to the generated site bucket pattern. Invalidation initially permits an unknown distribution ID; tighten it after the first run as shown below.

Optional DNS changes are deliberately excluded from the bootstrap role. For a custom domain, first have the owner obtain an issued ACM certificate **in us-east-1**. If using Route 53, add a reviewed policy on CloudFormationRole allowing `route53:ChangeResourceRecordSets` and `route53:GetHostedZone` on only your zone ARN, and `route53:GetChange` on `arn:aws:route53:::change/*`. Add `acm:DescribeCertificate` on the exact certificate ARN if needed by your provisioning path. Do not broaden this to all DNS zones.

## 5. Set GitHub repository variables

In Settings → Secrets and variables → Actions → **Variables**, set:

| Variable | Value |
| --- | --- |
| `AWS_REGION` | Chosen region, for example `us-east-1` |
| `AWS_ACCOUNT_ID` | The verified 12-digit account ID |
| `AWS_STACK_NAME` | `blueprint-dev` |
| `AWS_PREVIEW_ROLE_ARN` | `PreviewRoleArn` bootstrap output |
| `AWS_DEPLOY_ROLE_ARN` | `DeployRoleArn` bootstrap output |
| `AWS_CFN_ROLE_ARN` | `CloudFormationRoleArn` bootstrap output |
| `AWS_DEPLOY_ENABLED` | `true`, only after environment reviewers/branch restrictions are configured |

These are identifiers, not credentials. Do not create AWS access-key secrets. The workflow exchanges OIDC tokens for temporary sessions.

Leave `AWS_PARAMETERS_JSON` unset for the default CloudFront hostname. For a reviewed custom domain, set it to a JSON array of CloudFormation parameter objects:

```json
[
  {"ParameterKey":"DomainName","ParameterValue":"course.example.com"},
  {"ParameterKey":"CertificateArn","ParameterValue":"arn:aws:acm:us-east-1:ACCOUNT_ID:certificate/CERTIFICATE_ID"},
  {"ParameterKey":"HostedZoneId","ParameterValue":"YOUR_PUBLIC_ZONE_ID"}
]
```

Use an empty `HostedZoneId` if another DNS provider owns DNS; configure the DNS alias/CNAME yourself. The default script preserves existing stack parameters on later updates unless you deliberately supply overrides. CloudFormation Rules require a domain and certificate together.

## 6. Run and review

Run **Deploy AWS Blueprint** from GitHub Actions on `main`. Check validation first, then open the preview summary. Confirm account, region, stack, commit, resource changes and replacement risk. The production job should pause for a reviewer. Approve only after inspecting the saved change set and `deployment-review` artifact. The deploy job verifies the hashes and executes that exact change-set ARN, then syncs files, invalidates CloudFront and smoke-tests HTTPS.

Record the workflow run URL, live URL and smoke result in ROADMAP.md after observing them. They are currently pending; local compilation and mocked command tests do not prove a live deployment.

## 7. Tighten invalidation scope

Read `DistributionId` from the site stack outputs, then update bootstrap with that exact value:

```sh
aws cloudformation deploy \
  --stack-name blueprint-bootstrap \
  --template-file samples/infra/bootstrap.yaml \
  --capabilities CAPABILITY_IAM \
  --parameter-overrides \
    "Repository=$REPOSITORY" "OidcProviderArn=$OIDC_PROVIDER_ARN" \
    "SiteStackName=$STACK_NAME" "DistributionId=YOUR_DISTRIBUTION_ID"
```

Reapply the same exact value on later bootstrap updates. If an infrastructure change replaces the distribution, update this scope deliberately before publication.

## 8. Cleanup

Use an authorized owner session, not the publishing role, to remove resources. Read samples/README.md and export the same verified target:

```sh
export CONFIRM_DELETE="$STACK_NAME"
bash samples/scripts/teardown.sh
```

After confirming that the site stack is gone and no workflow needs the roles, you may delete `blueprint-bootstrap`. The bootstrap does not own the OIDC provider. Remove that provider only if no other project uses it. Remove separately created DNS/certificate resources deliberately; check billing afterward.

Official references: [IAM OIDC provider](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html), [GitHub role trust](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html), [environment protection](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments), [CloudFront certificates](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html). Verified December 7, 2026.

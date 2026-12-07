# Samples: prerequisites, costs and cleanup

All deployments are optional. The course and Playground work offline without AWS credentials. These examples create real resources. Read the scripts, confirm the account/region and use an authorized temporary session. Do not deploy the three equivalent IaC examples on top of the same resources.

## Validation status

CloudFormation templates are linted locally. The CDK sample is compiled and synthesized and its generated CloudFormation is linted. The HCL sample is initialized and validated using OpenTofu; this is not a cloud plan/apply. Deployment-script decisions are tested with a fake CLI. No example has been deployed in the owner's AWS account, and costs/free-tier eligibility have not been measured there.

| Sample | How to use | Costs and teardown |
| --- | --- | --- |
| `infra/site.yaml` | Canonical private S3 + CloudFront + OAC + headers. Follow `docs/aws-setup.md`; use `scripts/deploy.sh`. | S3 storage/requests, CloudFront delivery/requests and invalidations can be billed. Free-tier eligibility depends on your account/plan and usage. Run `scripts/teardown.sh` with exact account/stack confirmation. |
| `infra/terraform/` | Run `tofu init`, `tofu validate`, `tofu plan -out=site.tfplan`, then review and `tofu apply site.tfplan`. Terraform supports the same command sequence. Set `-var=name=blueprint-tofu` to avoid policy-name collisions with other samples. | Same hosting costs; local state can contain sensitive data. Keep it out of Git. `infra/terraform/teardown.sh` shows a destroy plan, confirms the bucket and empties it before applying. Set `IAC_BIN=terraform` if that is your chosen state owner. |
| `infra/cdk/` | Node and optional sample dependencies required: `npm ci`, `npm run synth`, `npm run diff`, then `npm run deploy` after account/region/bootstrap review. L1 TypeScript constructs mirror the YAML. | Same hosting costs, plus persistent CDK bootstrap S3/ECR resources if used. Run `infra/cdk/teardown.sh` with exact bucket confirmation. Bootstrap cleanup is separate and must not affect other projects. |
| `infra/bootstrap.yaml` | Owner-run IAM roles for GitHub OIDC; see `docs/aws-setup.md`. Uses an existing OIDC provider. | These IAM roles have no usage charge; workloads they authorize do. Delete bootstrap only after disabling workflows and removing the site stack. Do not remove a shared OIDC provider. |
| `github-workflows/aws-infra.yml` | Copy to `.github/workflows/deploy.yml` in the project. Configure the variables and protected environments in the setup guide. | GitHub runner/artifact allowances depend on your plan; AWS costs above still apply. Disable `AWS_DEPLOY_ENABLED`, then remove site/bootstrap resources deliberately. |
| `buildspec.yml` | CodeBuild build-only specification. Packages the site and selected source fragments for the native pipeline. Node 24 is selected in the supported standard image. | CodeBuild minutes, artifacts and logs may be billed. It does not deploy by itself. Remove the native pipeline/build-project stack and unused artifacts after use. |
| `codepipeline/pipeline.yaml` | A deployable native CloudFormation definition, with parameters for existing scoped service roles and source/artifact buckets. Read its README. | CodePipeline, CodeBuild, S3 and log charges can apply; no automatic source polling. Use `codepipeline/teardown.sh`, then separately remove the site and preexisting resources you created for the sample. |
| `.gitlab-ci.yml` | Copy to the project root. Configure `CI_IMAGE` with Bash, Node 24, Python 3, AWS CLI v2 and curl. Set AWS region/account/role variables, protect the default branch and production environment, and enable only after IAM OIDC setup. | Runner minutes/artifacts and AWS workloads can be billed. Disable `AWS_DEPLOY_ENABLED`, remove site via the shared teardown and remove only dedicated GitLab roles/providers. |
| `playground/` and `practice/` | Learning fixtures, not production deployment instructions. Some deliberately contain errors. | Parsing and simulation are local and free. Clear drafts through Legal; no AWS teardown is needed unless you actually deploy modified examples elsewhere. |

Current official pricing: [AWS Free Tier](https://aws.amazon.com/free/), [S3](https://aws.amazon.com/s3/pricing/), [CloudFront](https://aws.amazon.com/cloudfront/pricing/), [CodePipeline](https://aws.amazon.com/codepipeline/pricing/), [CodeBuild](https://aws.amazon.com/codebuild/pricing/). Recheck before execution. There is no promise of a zero bill. Custom domains and Route 53 zones can add charges; the default uses the CloudFront hostname. EKS is an overview lesson, not a free sample deployment.

## Separate infrastructure and content

CloudFormation/CDK/HCL provision infrastructure; they do not upload this repository's HTML automatically. The shared publishing script reads the canonical CloudFormation outputs. For HCL or CDK, obtain that sample's bucket/distribution outputs and publish only the validated `_site/` directory, then invalidate CloudFront and run `scripts/smoke.sh`. Never sync this repository root.

## State and parallelism

The minimal HCL example uses local state for one person. For a team, configure a reviewed encrypted remote backend and locking before concurrent work. Do not share state files in chat or commit them. Commit the provider lock file, but never the state or saved plans. Verify compatibility before moving state between tools.

## GitLab OIDC setup

Use the GitLab `id_tokens` feature, not removed legacy JWT variables. Register `https://gitlab.com` (or your issuer) in IAM with audience `sts.amazonaws.com`, constrain its trust to your exact `project_path:GROUP/PROJECT:ref_type:branch:ref:main` subject, and protect the production job. Assign a dedicated, scoped role policy based on the GitHub preview/publishing actions in the bootstrap. Set `DEPLOY_ROLE_ARN`, `CFN_ROLE_ARN`, `EXPECTED_ACCOUNT_ID`, `AWS_REGION`, `CI_IMAGE`, and `AWS_DEPLOY_ENABLED`. The temporary token file is mode-restricted and removed after the job. GitLab's manual job is explicitly blocking (`allow_failure: false`).

See [GitLab's official AWS OIDC guide](https://docs.gitlab.com/ci/cloud_services/aws/). Included sample images and dependencies are authoring/deployment requirements, not dependencies of the static course.

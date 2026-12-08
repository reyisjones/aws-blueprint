# Deployment behavior and recovery

## GitHub Pages

The public course is hosted at <https://reyisjones.github.io/aws-blueprint/>. The `.github/workflows/pages.yml` workflow validates and builds the course on every push to `main`, uploads only `_site/`, then publishes that artifact using GitHub Pages. It can also be run manually. Repository Settings → Pages must use **GitHub Actions** as the build source.

All assets use relative URLs and course navigation uses URL fragments, so the site works under `/aws-blueprint/`. GitHub Pages serves HTTPS; the HTML supplies the course Content Security Policy. AWS-specific response headers and infrastructure are part of the optional AWS deployment below.

To recover from a failed Pages deployment, inspect the **Publish GitHub Pages** run, fix the reported validation or publishing error and rerun it. To restore earlier course content, revert the relevant source change and push to `main`.

## Optional AWS deployment

The AWS production workflow is `.github/workflows/deploy.yml`. It is inert until the owner sets `AWS_DEPLOY_ENABLED=true`. Setup is in [aws-setup.md](aws-setup.md). No live AWS deployment has been observed in this project yet.

## Data flow

1. Validate content, Spanish coverage, graph fixtures, contrast, publishing allowlist and CloudFormation.
2. Sign in with the preview OIDC role, validate the account and create a CREATE or UPDATE change set.
3. Store `_site/` and `deployment-review/` in one artifact from the current run. `review.json` records the commit, target, exact change-set ARN, template digest and every site's file digest.
4. Require the configured production reviewer. The production job checks out the same run commit, downloads the artifact and verifies all digests and target fields.
5. Execute the saved ARN, wait for stack completion, then publish exactly the reviewed files. Never rebuild after approval.
6. Invalidate CloudFront, wait for completion and check the live HTML, scripts, stylesheet, sample lesson, font and security headers.

Concurrency serializes the whole deployment workflow and does not cancel one in progress. GitHub's artifact retention is three days; approve promptly or create a new review. A later stack update can invalidate a saved change set. Do not bypass that failure with a fresh, unreviewed deployment.

## No-op and failure behavior

A failed change-set creation is a no-op only when its AWS status reason explicitly says there are no changes. Permission errors, validation errors and network errors fail the job. An empty infrastructure change set can still publish new course files. The script preserves optional custom-domain parameters on updates.

If execution fails, the script prints stack events. Find the first resource failure and examine rollback status. Do not repeatedly rerun against ROLLBACK_COMPLETE without reviewing whether the stack should be deleted and recreated. Publishing never runs after a failed execute job step.

If sync succeeds but smoke fails, inspect CSP, MIME types, origin access and distribution cache. The script is not an atomic release system: files sync in place. To roll course content back, redeploy a reviewed prior commit through the same workflow; infrastructure rollback needs its own reviewed change set. A future improvement is immutable versioned asset paths and staged content promotion.

## Local execution

With an authorized temporary AWS session, the variables in aws-setup.md and a real target account:

```sh
export CFN_ROLE_ARN=YOUR_CLOUDFORMATION_ROLE_ARN
export SOURCE_REVISION=YOUR_REVIEWED_COMMIT
export REVIEW_DIR="$PWD/deployment-review"
bash samples/scripts/deploy.sh preview
# Review summary.md and changes.json before the next command.
bash samples/scripts/deploy.sh execute
bash samples/scripts/deploy.sh publish
```

Do not copy a review from another commit or account. `tools/check_deploy.py` tests command selection and no-op/failure guards using a fake CLI; it does not deploy anything.

# Native CodePipeline sample

This optional CloudFormation template creates two CodeBuild projects and a queued V2 pipeline: S3 source → build → CloudFormation change-set preview → manual approval → execute → publish/smoke. It is an alternate platform example; the project's production workflow is GitHub Actions.

## Prerequisites

Supply these existing resources as template parameters, all in the intended account/region:

- `SourceBucket`: a private versioned bucket containing a single source ZIP, `SourceKey` defaults to `source.zip`.
- `ArtifactBucket`: a private artifact bucket with appropriate encryption and bucket policy.
- `PipelineRoleArn`: a role trusted by `codepipeline.amazonaws.com`, scoped to read the source object/version, read/write artifacts, start/get results for the two CodeBuild projects, create/describe/delete/execute change sets on `TargetStack`, validate the template where needed, and pass only `CloudFormationRoleArn` to CloudFormation.
- `BuildRoleArn`: a role trusted by `codebuild.amazonaws.com`, with artifact bucket access and CloudWatch Logs permissions for its project.
- `PublishRoleArn`: a CodeBuild role with input artifact/log access, read outputs for `TargetStack`, write/delete only its site objects and invalidate/read invalidations for its distribution. Bootstrap with temporary generated-resource scope only as needed, then tighten to observed ARNs.
- `CloudFormationRoleArn`: a CloudFormation service role with only the resource actions required by `infra/site.yaml`. The default template uses no IAM resources. The `CloudFormationRole` policy in `infra/bootstrap.yaml` illustrates the required hosting actions; adjust its bucket-name scope to the native `TargetStack`.

These service roles are passed in deliberately. The sample does not create broad administrator roles. Review the official [CodePipeline service-role policy guide](https://docs.aws.amazon.com/codepipeline/latest/userguide/how-to-custom-role.html) and [CodeBuild service-role guide](https://docs.aws.amazon.com/codebuild/latest/userguide/setting-up-service-role.html) for your account. Grant approvers `codepipeline:PutApprovalResult` only on this pipeline's manual approval action.

## Run

Create `native-parameters.json` locally using the CloudFormation parameter structure with your bucket names and role ARNs. Do not include credentials. Use a different `TargetStack` than the GitHub example.

```sh
# Prepare the ZIP with all tracked source files at its root, excluding .git and state.
git archive --format=zip HEAD -o /tmp/blueprint-source.zip
aws s3 cp /tmp/blueprint-source.zip "s3://YOUR_SOURCE_BUCKET/source.zip"
aws cloudformation create-stack --stack-name blueprint-native-pipeline \
  --template-body file://samples/codepipeline/pipeline.yaml \
  --parameters file://native-parameters.json
aws cloudformation wait stack-create-complete --stack-name blueprint-native-pipeline
aws cloudformation describe-stacks --stack-name blueprint-native-pipeline \
  --query 'Stacks[0].Outputs'
aws codepipeline start-pipeline-execution --name YOUR_PIPELINE_NAME
```

Commit the project first so `git archive HEAD` contains the new content. Source polling is disabled; start runs explicitly. In CloudFormation, review `blueprint-review` on the target stack before approving the pipeline action. Queued execution prevents one run from replacing another run's pending change set.

This minimal native example does not implement the GitHub script's special empty-change-set path. On a pure content update with no infrastructure change, its CloudFormation preview action may fail as empty. Review that status explicitly; do not treat other failures as no-ops. For the complete no-op publishing behavior use the GitHub/shared-script workflow.

## Cleanup and cost

Read the table in `samples/README.md`. Delete the pipeline stack with `teardown.sh`, then delete its separate site stack with the shared `samples/scripts/teardown.sh`. Source/artifact buckets and their versions, service roles and log groups are separate; remove only resources created for this example. Versioned buckets need version-aware cleanup, not just `aws s3 rm` on current objects. Check billing afterward.

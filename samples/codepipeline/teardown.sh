#!/usr/bin/env bash
set -euo pipefail
: "${EXPECTED_ACCOUNT_ID:?Set account ID}"
: "${AWS_REGION:?Set AWS_REGION}"
: "${PIPELINE_STACK_NAME:?Set the native pipeline CloudFormation stack name}"
: "${CONFIRM_DELETE:?Set this to the exact pipeline stack name}"
[[ "$CONFIRM_DELETE" == "$PIPELINE_STACK_NAME" ]] || exit 1
[[ "$(aws sts get-caller-identity --query Account --output text)" == "$EXPECTED_ACCOUNT_ID" ]] || exit 1
aws cloudformation delete-stack --stack-name "$PIPELINE_STACK_NAME"
aws cloudformation wait stack-delete-complete --stack-name "$PIPELINE_STACK_NAME"
echo 'The site stack, preexisting service roles and source/artifact bucket versions are separate. Review and remove them deliberately.'

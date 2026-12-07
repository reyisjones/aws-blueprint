#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
: "${EXPECTED_ACCOUNT_ID:?Set the account ID}"
: "${AWS_REGION:?Set AWS_REGION}"
: "${CDK_STACK_NAME:=BlueprintSite}"
[[ "$(aws sts get-caller-identity --query Account --output text)" == "$EXPECTED_ACCOUNT_ID" ]] || { echo 'Wrong account' >&2; exit 1; }
bucket="$(aws cloudformation describe-stacks --stack-name "$CDK_STACK_NAME" --query "Stacks[0].Outputs[?OutputKey=='BucketName'].OutputValue | [0]" --output text)"
[[ -n "$bucket" && "$bucket" != None ]] || exit 1
: "${CONFIRM_DELETE_BUCKET:?Set this to the exact output bucket name}"
[[ "$CONFIRM_DELETE_BUCKET" == "$bucket" ]] || exit 1
aws s3 rm "s3://$bucket/" --recursive --only-show-errors
npm run destroy -- --force
# CDK bootstrap resources are separate. Never delete a shared CDKToolkit stack blindly.

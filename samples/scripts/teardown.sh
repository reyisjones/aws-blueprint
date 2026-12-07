#!/usr/bin/env bash
# Explicitly empties only this CloudFormation stack's bucket, then deletes its stack.
set -euo pipefail
export AWS_PAGER=''
: "${AWS_REGION:?Set AWS_REGION}"
: "${EXPECTED_ACCOUNT_ID:?Set EXPECTED_ACCOUNT_ID}"
: "${STACK_NAME:?Set STACK_NAME}"
: "${CONFIRM_DELETE:?Set CONFIRM_DELETE to the exact stack name; all its site files will be deleted}"
[[ "$CONFIRM_DELETE" == "$STACK_NAME" ]] || { echo 'Confirmation mismatch' >&2; exit 1; }
[[ "$(aws sts get-caller-identity --query Account --output text)" == "$EXPECTED_ACCOUNT_ID" ]] || { echo 'Wrong account' >&2; exit 1; }
bucket="$(aws cloudformation describe-stacks --stack-name "$STACK_NAME" --query "Stacks[0].Outputs[?OutputKey=='BucketName'].OutputValue | [0]" --output text)"
if [[ "$bucket" != None && -n "$bucket" ]]; then
  aws s3 rm "s3://$bucket/" --recursive --only-show-errors
fi
aws cloudformation delete-stack --stack-name "$STACK_NAME"
aws cloudformation wait stack-delete-complete --stack-name "$STACK_NAME"
echo 'Stack removed. Check billing and any separately created bootstrap resources.'

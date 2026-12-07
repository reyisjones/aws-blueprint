#!/usr/bin/env bash
set -euo pipefail
umask 077
cd "$(dirname "${BASH_SOURCE[0]}")"
: "${EXPECTED_ACCOUNT_ID:?Set the account ID}"
: "${IAC_BIN:=tofu}"
[[ "$IAC_BIN" == tofu || "$IAC_BIN" == terraform ]] || exit 2
[[ "$(aws sts get-caller-identity --query Account --output text)" == "$EXPECTED_ACCOUNT_ID" ]] || { echo 'Wrong account' >&2; exit 1; }
bucket="$("$IAC_BIN" output -raw bucket_name)"
: "${CONFIRM_DELETE_BUCKET:?Set this to the exact output bucket name}"
[[ "$CONFIRM_DELETE_BUCKET" == "$bucket" ]] || { echo 'Wrong bucket confirmation' >&2; exit 1; }
plan="$(mktemp)"; trap 'rm -f "$plan"' EXIT
"$IAC_BIN" plan -destroy -out="$plan"
printf 'The above destroy plan is about to be applied. Type the bucket name: '
read -r confirmation
[[ "$confirmation" == "$bucket" ]] || exit 1
aws s3 rm "s3://$bucket/" --recursive --only-show-errors
"$IAC_BIN" apply "$plan"

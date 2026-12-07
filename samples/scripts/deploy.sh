#!/usr/bin/env bash
# Three layers: CI YAML -> this script -> infra/site.yaml. No stored keys.
set -euo pipefail
export AWS_PAGER=''
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
command_name="${1:-}"
: "${AWS_REGION:?Set AWS_REGION}"
: "${EXPECTED_ACCOUNT_ID:?Set the 12-digit target account ID}"
: "${STACK_NAME:=blueprint-dev}"
: "${REVIEW_DIR:=$ROOT/.deployment-review}"
: "${SOURCE_REVISION:=${GITHUB_SHA:-local}}"
[[ "$EXPECTED_ACCOUNT_ID" =~ ^[0-9]{12}$ ]] || { echo 'Invalid target account ID' >&2; exit 1; }
[[ "$STACK_NAME" =~ ^[A-Za-z][-A-Za-z0-9]{0,90}$ ]] || { echo 'Invalid stack name' >&2; exit 1; }
[[ "$(aws sts get-caller-identity --query Account --output text)" == "$EXPECTED_ACCOUNT_ID" ]] || { echo 'Wrong AWS account' >&2; exit 1; }
mkdir -p "$REVIEW_DIR"
export STACK_NAME SOURCE_REVISION EXPECTED_ACCOUNT_ID AWS_REGION REVIEW_DIR
case "$command_name" in
  preview)
    : "${CFN_ROLE_ARN:?Set the CloudFormation execution role ARN}"
    node "$ROOT/tools/build_site.js"
    aws cloudformation validate-template --template-body "file://$ROOT/samples/infra/site.yaml" > "$REVIEW_DIR/validation.json"
    stack_type=CREATE
    if aws cloudformation describe-stacks --stack-name "$STACK_NAME" > "$REVIEW_DIR/before.json" 2> "$REVIEW_DIR/describe-error.txt"; then
      status="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["Stacks"][0]["StackStatus"])' "$REVIEW_DIR/before.json")"
      [[ "$status" == REVIEW_IN_PROGRESS ]] || stack_type=UPDATE
    fi
    # A missing stack is expected on the first run; permission/network errors are not.
    if [[ -s "$REVIEW_DIR/describe-error.txt" ]] && ! grep -q 'does not exist' "$REVIEW_DIR/describe-error.txt"; then
      cat "$REVIEW_DIR/describe-error.txt" >&2; exit 1
    fi
    change_name="blueprint-$(date -u +%Y%m%d%H%M%S)-${RANDOM}"
    if [[ -n "${PARAMETERS_JSON:-}" ]]; then
      python3 -c 'import json,os,pathlib; v=json.loads(os.environ["PARAMETERS_JSON"]); assert isinstance(v,list); pathlib.Path(os.environ["REVIEW_DIR"],"parameters.json").write_text(json.dumps(v))'
      PARAMETERS_FILE="$REVIEW_DIR/parameters.json"
    elif [[ -z "${PARAMETERS_FILE:-}" && "$stack_type" == UPDATE ]]; then
      # Preserve existing optional domain settings unless deliberately overridden.
      python3 -c 'import json,sys; v=json.load(open(sys.argv[1])); print(json.dumps([{"ParameterKey":p["ParameterKey"],"UsePreviousValue":True} for p in v["Stacks"][0].get("Parameters",[])]))' "$REVIEW_DIR/before.json" > "$REVIEW_DIR/parameters.json"
      PARAMETERS_FILE="$REVIEW_DIR/parameters.json"
    fi
    if [[ -z "${PARAMETERS_FILE:-}" ]]; then
      PARAMETERS_FILE="$REVIEW_DIR/parameters.json"
      printf '[]\n' > "$PARAMETERS_FILE"
    fi
    aws cloudformation create-change-set --stack-name "$STACK_NAME" --change-set-name "$change_name" \
      --change-set-type "$stack_type" --template-body "file://$ROOT/samples/infra/site.yaml" \
      --role-arn "$CFN_ROLE_ARN" --parameters "file://$PARAMETERS_FILE" > "$REVIEW_DIR/created.json"
    change_id="$(python3 -c 'import json,sys;print(json.load(open(sys.argv[1]))["Id"])' "$REVIEW_DIR/created.json")"
    if ! aws cloudformation wait change-set-create-complete --change-set-name "$change_id"; then
      aws cloudformation describe-change-set --change-set-name "$change_id" > "$REVIEW_DIR/changes.json"
      python3 - "$REVIEW_DIR/changes.json" <<'PY'
import json,sys
v=json.load(open(sys.argv[1])); reason=v.get('StatusReason','')
if v.get('Status')!='FAILED' or not any(x in reason for x in ["didn't contain changes",'No updates are to be performed']):
    raise SystemExit('Change set failed: '+reason)
PY
    else
      aws cloudformation describe-change-set --change-set-name "$change_id" > "$REVIEW_DIR/changes.json"
    fi
    export stack_type
    python3 - "$ROOT" <<'PY'
import hashlib,json,os,pathlib,sys
root=pathlib.Path(sys.argv[1]); out=pathlib.Path(os.environ['REVIEW_DIR']); changes=json.loads((out/'changes.json').read_text())
has_changes=changes.get('Status')=='CREATE_COMPLETE'
record=dict(account=os.environ['EXPECTED_ACCOUNT_ID'],region=os.environ['AWS_REGION'],stack=os.environ['STACK_NAME'],revision=os.environ['SOURCE_REVISION'],type=os.environ['stack_type'],changeSet=changes['ChangeSetId'],hasChanges=has_changes,templateSha256=hashlib.sha256((root/'samples/infra/site.yaml').read_bytes()).hexdigest())
record['files']={str(p.relative_to(root/'_site')):hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted((root/'_site').rglob('*')) if p.is_file()}
(out/'review.json').write_text(json.dumps(record,indent=2)+'\n')
summary=['# Deployment review', '', 'Commit: '+record['revision'], 'Target: '+record['account']+' / '+record['region']+' / '+record['stack'], 'Change set: '+record['changeSet'], '','```json',json.dumps(changes.get('Changes',[]),indent=2),'```','', 'Infrastructure changes: '+str(has_changes)]
(out/'summary.md').write_text('\n'.join(summary)+'\n')
print('\n'.join(summary))
PY
    ;;
  execute|publish)
    python3 - "$ROOT" <<'PY'
import hashlib,json,os,pathlib,sys
root=pathlib.Path(sys.argv[1]);v=json.loads((pathlib.Path(os.environ['REVIEW_DIR'])/'review.json').read_text())
for key,env in [('account','EXPECTED_ACCOUNT_ID'),('region','AWS_REGION'),('stack','STACK_NAME'),('revision','SOURCE_REVISION')]:
    if v[key]!=os.environ[env]:raise SystemExit('Review mismatch: '+key)
if v['templateSha256']!=hashlib.sha256((root/'samples/infra/site.yaml').read_bytes()).hexdigest():raise SystemExit('Template changed since review')
actual={str(p.relative_to(root/'_site')):hashlib.sha256(p.read_bytes()).hexdigest() for p in (root/'_site').rglob('*') if p.is_file()}
if actual!=v['files']:raise SystemExit('Published files changed since review')
PY
    if [[ "$command_name" == execute ]]; then
      has_changes="$(python3 -c 'import json,sys; print(str(json.load(open(sys.argv[1]))["hasChanges"]).lower())' "$REVIEW_DIR/review.json")"
      if [[ "$has_changes" == true ]]; then
        change_id="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["changeSet"])' "$REVIEW_DIR/review.json")"
        aws cloudformation execute-change-set --change-set-name "$change_id"
        stack_type="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["type"])' "$REVIEW_DIR/review.json")"
        if [[ "$stack_type" == CREATE ]]; then waiter=stack-create-complete; else waiter=stack-update-complete; fi
        if ! aws cloudformation wait "$waiter" --stack-name "$STACK_NAME"; then
          aws cloudformation describe-stack-events --stack-name "$STACK_NAME" >&2; exit 1
        fi
      else
        echo 'No infrastructure changes; publishing the reviewed site is still allowed.'
      fi
    else
      aws cloudformation describe-stacks --stack-name "$STACK_NAME" > "$REVIEW_DIR/after.json"
      output() { python3 -c 'import json,sys;v=json.load(open(sys.argv[1]))["Stacks"][0];assert v["StackStatus"] in ["CREATE_COMPLETE","UPDATE_COMPLETE"];print(next(x["OutputValue"] for x in v["Outputs"] if x["OutputKey"]==sys.argv[2]))' "$REVIEW_DIR/after.json" "$1"; }
      bucket="$(output BucketName)"; distribution="$(output DistributionId)"; url="$(output SiteUrl)"
      aws s3 sync "$ROOT/_site/" "s3://$bucket/" --delete --no-follow-symlinks --cache-control 'public,max-age=300' --only-show-errors
      invalidation="$(aws cloudfront create-invalidation --distribution-id "$distribution" --paths '/*' --query Invalidation.Id --output text)"
      aws cloudfront wait invalidation-completed --distribution-id "$distribution" --id "$invalidation"
      bash "$ROOT/samples/scripts/smoke.sh" "$url"
    fi
    ;;
  *) echo 'Usage: bash samples/scripts/deploy.sh preview|execute|publish' >&2; exit 2 ;;
esac

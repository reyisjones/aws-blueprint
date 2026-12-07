#!/usr/bin/env python3
"""Exercise deployment decisions with a fake AWS CLI. Never contacts AWS."""
import json,os,pathlib,shutil,subprocess,tempfile
ROOT=pathlib.Path(__file__).resolve().parent.parent
FAKE='''#!/usr/bin/env python3
import json,os,sys
from pathlib import Path
a=sys.argv[1:]; scenario=os.environ['FAKE_SCENARIO']
with open(os.environ['FAKE_LOG'],'a') as f:f.write(json.dumps(a)+'\\n')
if a[:2]==['sts','get-caller-identity']:
 print('444455556666' if scenario=='wrong-account' else '111122223333');sys.exit()
if a[:2]==['cloudformation','describe-stacks']:
 if scenario=='create':print('Stack does not exist',file=sys.stderr);sys.exit(254)
 print(json.dumps({'Stacks':[{'StackStatus':'UPDATE_COMPLETE','Parameters':[{'ParameterKey':'DomainName','ParameterValue':'course.example.com'}],'Outputs':[{'OutputKey':'BucketName','OutputValue':'blueprint-dev-sitebucket-example'},{'OutputKey':'DistributionId','OutputValue':'EXAMPLEDIST'},{'OutputKey':'SiteUrl','OutputValue':'https://example.com'}]}]}));sys.exit()
if a[:2]==['cloudformation','validate-template']:print('{}');sys.exit()
if a[:2]==['cloudformation','create-change-set']:print(json.dumps({'Id':'arn:aws:cloudformation:us-east-1:111122223333:changeSet/blueprint-test/example'}));sys.exit()
if a[:3]==['cloudformation','wait','change-set-create-complete']:
 sys.exit(255 if scenario in ['noop','preview-failure'] else 0)
if a[:2]==['cloudformation','describe-change-set']:
 v={'ChangeSetId':'arn:aws:cloudformation:us-east-1:111122223333:changeSet/blueprint-test/example','Status':'CREATE_COMPLETE','Changes':[{'ResourceChange':{'Action':'Modify','LogicalResourceId':'SiteBucket'}}]}
 if scenario in ['noop','preview-failure']:v.update(Status='FAILED',StatusReason="The submitted information didn't contain changes." if scenario=='noop' else 'AccessDenied')
 print(json.dumps(v));sys.exit()
if a[:2]==['cloudformation','execute-change-set'] or a[:2]==['cloudformation','wait']:sys.exit(0)
print('Unexpected fake command: '+repr(a),file=sys.stderr);sys.exit(3)
'''
with tempfile.TemporaryDirectory(prefix='blueprint-deploy-check-') as tmp:
    work=pathlib.Path(tmp);(work/'samples/scripts').mkdir(parents=True);(work/'samples/infra').mkdir();(work/'tools').mkdir();(work/'bin').mkdir()
    shutil.copy2(ROOT/'samples/scripts/deploy.sh',work/'samples/scripts/deploy.sh');shutil.copy2(ROOT/'samples/infra/site.yaml',work/'samples/infra/site.yaml')
    (work/'tools/build_site.js').write_text("const fs=require('fs');fs.mkdirSync('_site',{recursive:true});fs.writeFileSync('_site/index.html','AWS Blueprint test artifact');")
    fake=work/'bin/aws';fake.write_text(FAKE);fake.chmod(0o755)
    env=dict(os.environ,PATH=str(work/'bin')+os.pathsep+os.environ['PATH'],AWS_REGION='us-east-1',EXPECTED_ACCOUNT_ID='111122223333',STACK_NAME='blueprint-dev',CFN_ROLE_ARN='arn:aws:iam::111122223333:role/example',SOURCE_REVISION='reviewed-commit',REVIEW_DIR=str(work/'review'),FAKE_LOG=str(work/'commands.jsonl'))
    def run(command,scenario,expected=0,**extra):
        e=dict(env,FAKE_SCENARIO=scenario,**extra)
        r=subprocess.run(['bash','samples/scripts/deploy.sh',command],cwd=work,env=e,capture_output=True,text=True)
        assert (r.returncode==0)==(expected==0),(command,scenario,r.returncode,r.stdout,r.stderr)
        return r
    def commands():return [json.loads(x) for x in (work/'commands.jsonl').read_text().splitlines()]
    run('preview','create');assert json.loads((work/'review/review.json').read_text())['type']=='CREATE'
    run('execute','create');assert any(a[:3]==['cloudformation','wait','stack-create-complete'] for a in commands())
    run('preview','update');assert json.loads((work/'review/parameters.json').read_text())[0]['UsePreviousValue'] is True
    run('execute','update');assert any(a[:3]==['cloudformation','wait','stack-update-complete'] for a in commands())
    calls=sum(a[:2]==['cloudformation','execute-change-set'] for a in commands())
    run('preview','noop');run('execute','noop');assert sum(a[:2]==['cloudformation','execute-change-set'] for a in commands())==calls
    run('preview','preview-failure',expected=1)
    run('preview','wrong-account',expected=1)
    run('preview','update');(work/'_site/index.html').write_text('changed after review');run('execute','update',expected=1)
    run('preview','update');run('execute','update',expected=1,SOURCE_REVISION='another-commit')
print('Deployment: CREATE/UPDATE waiters, no-op, real preview failure, wrong account, tampered artifact and revision mismatch verified with a fake CLI. No AWS calls made.')

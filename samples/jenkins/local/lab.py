#!/usr/bin/env python3
"""Prepare/bootstrap/test the localhost Docker lab without printing credentials."""
from pathlib import Path
import base64
import hashlib
import json
import os
import secrets
import subprocess
import sys
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

ROOT=Path(__file__).resolve().parents[3]
LOCAL=ROOT/'.jenkins-lab'
SECRETS=LOCAL/'secrets'
BASE='http://127.0.0.1:8081'
JOB='aws-blueprint-course'

def docker(*args):
    return subprocess.run(['docker',*args],check=True,capture_output=True).stdout

def prepare():
    LOCAL.mkdir(exist_ok=True);LOCAL.chmod(0o700)
    SECRETS.mkdir(exist_ok=True);SECRETS.chmod(0o700)
    for name,value in [('admin-password',secrets.token_urlsafe(30)),('agent-secret','pending-bootstrap')]:
        p=SECRETS/name
        if not p.exists():p.write_text(value+'\n')
        # Docker bind secrets must be readable by container UID 1000. Host parent is 0700.
        p.chmod(0o644)
    print('Prepared private local credential directory; values withheld.',flush=True)

def bootstrap():
    for attempt in range(90):
        try:
            for name in ['api-token','agent-secret']:
                value=docker('exec','aws-blueprint-jenkins','cat','/var/jenkins_home/local-lab/'+name)
                p=SECRETS/name;p.write_bytes(value);p.chmod(0o644 if name=='agent-secret' else 0o600)
            print('Controller bootstrapped; API and agent credentials saved locally.',flush=True)
            return
        except subprocess.CalledProcessError:
            if attempt%15==0:print('Waiting for controller initialization...',flush=True)
            time.sleep(2)
    raise RuntimeError('Controller did not bootstrap. Inspect Docker logs for initialization errors.')

def request(path,method='GET',data=None,authenticated=True):
    headers={}
    if authenticated:
        token=(SECRETS/'api-token').read_text().strip()
        headers['Authorization']='Basic '+base64.b64encode(('blueprint-admin:'+token).encode()).decode()
    req=Request(BASE+path,data=data,method=method,headers=headers)
    with urlopen(req,timeout=30) as response:
        body=response.read()
        return response.status,dict(response.headers),body

def api(path):return json.loads(request(path)[2])

def test():
    try:
        request('/api/json',authenticated=False)
        raise AssertionError('Anonymous API access should be denied.')
    except HTTPError as error:
        assert error.code in [401,403],error.code
    for attempt in range(90):
        nodes=api('/computer/api/json?tree=computer[displayName,offline,numExecutors]')['computer']
        agent=next((n for n in nodes if n['displayName']=='linux-node'),None)
        if agent and not agent['offline']:break
        if attempt%15==0:print('Waiting for linux-node agent...',flush=True)
        time.sleep(2)
    else:raise RuntimeError('Build agent did not connect.')
    assert all(n['numExecutors']==0 for n in nodes if n['displayName']!='linux-node')
    _,headers,_=request('/job/'+JOB+'/build',method='POST',data=b'')
    queue=urlsplit(headers['Location']).path
    print('Build queued on isolated linux-node agent.',flush=True)
    for _ in range(120):
        item=api(queue+'api/json')
        if item.get('cancelled'):raise RuntimeError('Queue item cancelled.')
        if item.get('executable'):break
        time.sleep(1)
    else:raise RuntimeError('Build did not start.')
    number=item['executable']['number']
    path='/job/'+JOB+'/'+str(number)+'/'
    print('Running build #'+str(number)+' from the repository Jenkinsfile.',flush=True)
    for attempt in range(450):
        build=api(path+'api/json')
        if not build['building']:break
        if attempt%15==0:print('Pipeline still running...',flush=True)
        time.sleep(2)
    else:raise RuntimeError('Build exceeded verification deadline.')
    reports=LOCAL/'reports';reports.mkdir(exist_ok=True)
    console=request(path+'consoleText')[2].decode()
    (reports/('build-'+str(number)+'.log')).write_text(console)
    print('Build #'+str(number)+' result: '+str(build['result']),flush=True)
    if build['result']!='SUCCESS':
        print(console[-10000:])
        raise AssertionError('Sample Jenkinsfile failed; console saved locally.')
    stages=api(path+'wfapi/describe')['stages']
    assert stages and all(s['status']=='SUCCESS' for s in stages),stages
    expected=['Checkout','Build','Checks','Content','Pipelines and security','Archive']
    for stage in expected:assert '[Pipeline] { ('+stage+')' in console,stage+' missing from console'
    assert '[Pipeline] deleteDir' in console,'post cleanup did not run'
    artifacts=build['artifacts']
    assert len(artifacts)>=118, 'Published course artifacts missing'
    names={a['relativePath'] for a in artifacts}
    for name in ['_site/index.html','_site/lessons/jenkinsfile.js','_site/lessons-es/jenkinsfile.js']:
        assert name in names,'Missing archived file: '+name
    matches=0
    for name in ['_site/index.html','_site/js/course.js','_site/lessons/jenkinsfile.js','_site/lessons-es/jenkinsfile.js']:
        archived=request(path+'artifact/'+name)[2]
        assert hashlib.sha256(archived).digest()==hashlib.sha256((ROOT/name).read_bytes()).digest(),name+' archive differs from local validated build'
        matches+=1
    docker('exec','aws-blueprint-jenkins-agent','test','!','-e','/home/jenkins/agent/workspace/'+JOB)
    plugins=api('/pluginManager/api/json?tree=plugins[shortName,version,active]')['plugins']
    version=request('/api/json')[1].get('X-Jenkins')
    evidence=dict(build=number,url=BASE+path,result=build['result'],duration_ms=build['duration'],artifacts=len(artifacts),archive_matches=matches,workspace_removed=True,anonymous_api_denied=True,controller_executors=0,agent='linux-node',jenkins_version=version,stages=stages,plugins=plugins)
    (reports/('build-'+str(number)+'.json')).write_text(json.dumps(evidence,indent=2)+'\n')
    print('Verified all stages, '+str(len(artifacts))+' archived files, representative archive hashes and workspace cleanup.',flush=True)
    print('Jenkins '+str(version)+'; local evidence: '+str(reports),flush=True)

if __name__=='__main__':
    commands={'prepare':prepare,'bootstrap':bootstrap,'test':test}
    if len(sys.argv)!=2 or sys.argv[1] not in commands:
        raise SystemExit('Usage: python3 samples/jenkins/local/lab.py prepare|bootstrap|test')
    commands[sys.argv[1]]()

"""Render authored bilingual content into the inherited scene/steps lesson contract."""
from pathlib import Path
import json
from lesson_content import LESSONS
ROOT=Path(__file__).resolve().parent.parent
MODULES=[('foundations','01','AWS Foundations','Fundamentos de AWS',['aws-hierarchy','regions','aws-api']),('architecture','02','Architecture','Arquitectura',['read-diagram','static-website','iam','monitoring']),('iac','03','Infrastructure as Code','Infraestructura como código',['why-iac','cloudformation-basics','cloudformation-dependencies','change-sets','cdk','terraform','choosing-a-tool']),('pipelines','04','Pipelines','Pipelines',['yaml-basics','pipeline-run','jobs-needs','three-layers','oidc']),('platforms','05','Any CI/CD Platform','Cualquier plataforma CI/CD',['github-actions','aws-codepipeline','gitlab-ci','three-dialects']),('jenkins','06','Jenkins','Jenkins',['jenkins-fundamentals','jenkinsfile','jenkins-controls','jenkins-aws','jenkins-operations']),('debug','07','Visualize & Debug','Visualizar y depurar',['three-pictures','read-graph','yaml-bugs','debug-logs']),('systems','08','Whole Systems','Sistemas completos',['eks-gitops','sam','environments','site-deployment'])]
def js(obj):return json.dumps(obj,ensure_ascii=False,indent=2)
byid={l['id']:l for l in LESSONS}
# Captions and focus are authored separately from code, which stays unchanged.
CAPTIONS = {'Identity check':'Comprueba la identidad','Configured region':'Región configurada','Stack events':'Eventos del stack','Local publishing build':'Genera el sitio local','Permission statement fragment':'Fragmento de permiso','Resource declaration':'Declaración de recurso','Output fragment':'Fragmento de salida','Bucket policy property':'Propiedad de la política','Origin property':'Propiedad del origen','Review a change set':'Revisa los cambios','Optional CDK sample':'Ejemplo CDK opcional','Optional HCL sample':'Ejemplo HCL opcional','Review then apply':'Revisa y aplica','Map':'Mapa','List':'Lista','Script block':'Bloque de script','Local validation':'Validación local','GitHub dependency fragment':'Dependencia de GitHub','Shared deployment interface':'Interfaz compartida de despliegue','Expected production subject':'Sujeto de producción esperado','Job permissions':'Permisos del job','Blocking manual job fragment':'Job manual bloqueante','Inspect stack events':'Consulta eventos del stack','Render a local overlay':'Genera un ajuste local'}
FOCUS = {
 'aws-hierarchy': [[2],[2],[0,1],[1],[3,4],[5],[2],[2,3,4]],
 'regions': [[1],[2,3],[2,3],[1,4],[1],[5]],
 'aws-api': [[0,1,2],[3],[4],[4,5],[5],[4]],
 'static-website': [[4],[0,2,4],[2,3,4],[1,2,5],[2],[4],[2,4],[0,1,2,3,4,5]]
}
KEYS = {
 'aws-hierarchy': ('An account and region identify the deployment target; tags describe it.', 'Cuenta y región identifican el destino; las etiquetas lo describen.'),
 'regions': ('A zone is inside a region. Resilience needs deliberate design.', 'Una zona está dentro de una región. La resiliencia requiere diseño.'),
 'aws-api': ('CloudFormation coordinates service APIs; it does not replace IAM.', 'CloudFormation coordina APIs; no sustituye IAM.'),
 'static-website': ('The site is public through CloudFront while its S3 origin stays private.', 'El sitio es público por CloudFront y su origen S3 permanece privado.'),
 'read-diagram': ('Read responsibility, direction and boundary before following an arrow.', 'Lee responsabilidad, dirección y límite antes de seguir una flecha.'),
 'iam': ('Trust lets a caller assume a role; permissions limit what the session can do.', 'La confianza permite asumir un rol; los permisos limitan la sesión.'),
 'monitoring': ('Health signals and API audit records solve different questions.', 'Las señales de salud y la auditoría de API responden preguntas distintas.'),
 'why-iac': ('Reviewable infrastructure descriptions make change repeatable.', 'Las descripciones revisables hacen repetibles los cambios.'),
 'cloudformation-basics': ('A template describes resources; a stack manages one deployed instance.', 'La plantilla describe recursos; el stack administra una instancia.'),
 'cloudformation-dependencies': ('References carry values and also establish dependencies.', 'Las referencias llevan valores y establecen dependencias.'),
 'change-sets': ('Review replacement risk, then execute the exact reviewed change set.', 'Revisa el riesgo de reemplazo y ejecuta el conjunto exacto.'),
 'cdk': ('CDK code becomes CloudFormation before AWS resources are provisioned.', 'El código CDK se convierte en CloudFormation antes de aprovisionar.'),
 'terraform': ('Protect state and apply the plan that was actually reviewed.', 'Protege el estado y aplica el plan que se revisó.'),
 'choosing-a-tool': ('Choose the operating model your team can maintain.', 'Elige el modelo de operación que el equipo pueda mantener.'),
 'yaml-basics': ('Valid YAML is only the first check; platform meaning comes next.', 'YAML válido es la primera comprobación; luego viene el significado.'),
 'pipeline-run': ('A successful deployment still needs a live smoke test.', 'Un despliegue correcto aún necesita una prueba en vivo.'),
 'jobs-needs': ('Dependencies order work; artifacts move files.', 'Las dependencias ordenan trabajo; los artefactos trasladan archivos.'),
 'three-layers': ('Keep orchestration, deployment operations and resource declarations distinct.', 'Distingue orquestación, operaciones y declaración de recursos.'),
 'oidc': ('Temporary identity still needs tightly constrained trust and permissions.', 'La identidad temporal aún necesita confianza y permisos restringidos.'),
 'github-actions': ('Job ordering, artifact transfer and approval are separate controls.', 'Orden de jobs, artefactos y aprobación son controles separados.'),
 'aws-codepipeline': ('Stage order and runOrder determine when actions can start.', 'Las etapas y runOrder determinan cuándo pueden iniciar las acciones.'),
 'gitlab-ci': ('Use an explicitly blocking manual job for a required approval.', 'Usa un job manual explícitamente bloqueante para aprobar.'),
 'three-dialects': ('Translate the intent and verify platform-specific behavior.', 'Traduce la intención y verifica el comportamiento de cada plataforma.'),
 'three-pictures': ('Structure, scheduling and architecture need different pictures.', 'Estructura, planificación y arquitectura necesitan dibujos distintos.'),
 'read-graph': ('Find the first failure before investigating downstream skips.', 'Busca el primer fallo antes de investigar omisiones posteriores.'),
 'yaml-bugs': ('Use the line number and graph together to test your correction.', 'Usa línea y grafo juntos para comprobar la corrección.'),
 'debug-logs': ('Correlate the same commit, account, region and time across logs.', 'Relaciona el mismo commit, cuenta, región y hora en los registros.'),
 'eks-gitops': ('Provisioning the cluster and reconciling applications are different lifecycles.', 'Aprovisionar el clúster y reconciliar aplicaciones son ciclos distintos.'),
 'sam': ('Serverless removes server management, not permissions or operations.', 'Serverless elimina administración de servidores, no permisos ni operación.'),
 'environments': ('Promote a reviewed release through separately scoped accounts.', 'Promueve una versión revisada entre cuentas con alcances separados.'),
 'site-deployment': ('This pipeline is implemented; live acceptance waits for the owner-run setup.', 'El pipeline está implementado; su aceptación en vivo espera la preparación del propietario.')
}

KEYS.update({
 'jenkins-fundamentals': ('The controller schedules; isolated agents execute the work.', 'El controlador planifica; los agentes aislados ejecutan el trabajo.'),
 'jenkinsfile': ('Version the pipeline, fail on failed checks and archive only built output.', 'Versiona el pipeline, detente ante fallos y archiva solo la salida generada.'),
 'jenkins-controls': ('Parallel checks must join before a gated deployment.', 'Las comprobaciones paralelas deben terminar antes del despliegue aprobado.'),
 'jenkins-aws': ('Use temporary workload identity on a trusted agent with scoped permissions.', 'Usa identidad temporal en un agente confiable con permisos limitados.'),
 'jenkins-operations': ('A maintained controller needs isolated agents and tested recovery.', 'Un controlador necesita agentes aislados y recuperación probada.')
})
FOCUS.update({
 'jenkins-fundamentals': [[0,1],[1,2],[0,1],[2,3],[3,4],[5,1],[1,3],[2,3,4]],
 'jenkinsfile': [[0],[0,1],[0],[1],[2,4],[3],[4,5],[0,1,2,3,4,5]],
 'jenkins-controls': [[0,1,2],[1,2],[1,2,3],[3,4],[3],[3,4],[5],[1,2,3,4]],
 'jenkins-aws': [[0],[0,1,2],[1,2],[2],[1,4,5],[3,4],[4,5],[0,1,2,3,4,5]],
 'jenkins-operations': [[0,1],[0,1],[2,0],[0,3],[3,4],[5],[5,1],[5]]
})
CAPTIONS.update(dict(zip(
 ['Agent selection fragment','Declarative skeleton','Checkout stage','Build stage','Test stage','Archive stage','Post-run cleanup','Parallel checks fragment','Branch condition fragment','Approval stage fragment','Inspect agent identity','Publishing command fragment','Delivery command fragment','Optional local controller','Stop the optional lab'],
 ['Fragmento de selección del agente','Estructura declarativa','Etapa de checkout','Etapa de build','Etapa de pruebas','Etapa de archivo','Limpieza posterior','Fragmento de comprobaciones paralelas','Fragmento de condición de rama','Fragmento de aprobación','Consulta la identidad del agente','Fragmento de publicación','Fragmento de entrega','Controlador local opcional','Detén el laboratorio opcional'])))

for L in LESSONS:
    id=L['id']; nodes=[]; labels={}; icons=['building','layers','card','globe','storage','sheet']
    for i,n in enumerate(L['nodes']):
        en,es=n.split('|'); nid='n'+str(i)
        custom={'Private S3':'s3','S3':'s3','Bucket':'s3','CloudFront':'cloudfront','CloudFormation':'cloudformation','Account':'account','Region':'region','IAM':'iam','Role':'iam','EKS':'eks','CodeBuild':'codebuild','CodePipeline':'codepipeline','Route 53':'dns','Function':'lambda','Browser':'app','Console':'portal','AWS CLI':'terminal','Service API':'hub','IAM check':'shield','OAC':'shield','ACM':'key','Tags':'sheet','Metrics':'chart','Logs':'logs','CloudTrail':'logs','Role':'iam','Organization':'building','Controller':'server','Agent':'server','Trusted agent':'server','Agents':'server','Git repository':'git','Queue':'pipeline','Workspace':'sheet','Plugins':'layers','Checkout':'git','Build':'terminal','Test':'check','Lint':'check','Archive':'storage','Failure':'logs','Cleanup':'layers','Approve':'shield','Deploy':'terminal','IAM role':'iam','STS session':'key','Built artifact':'sheet','Updates':'layers','Backup':'storage','Restore test':'check','Local lab':'terminal'}
        # Two rows of three nodes. Scenes differ by their relationships and labels.
        x,y = (70+(i%3)*295,135+(i//3)*225)
        if id=='static-website': x,y=[(35,240),(35,65),(365,240),(690,415),(690,240),(365,65)][i]
        nodes.append(dict(id=nid,x=x,y=y,w=230,h=76,label=en,icon=custom.get(en,icons[i]),tone=['gray','teal','blue','purple','blue','orange'][i]))
        if id=='jenkins-controls':
            nodes[-1].update(x=[20,210,210,400,590,780][i],y=[240,80,400,240,240,240][i],w=160)
        if id=='jenkinsfile':
            nodes[-1].update(x=[20,210,400,590,400,780][i],y=[100,100,100,100,350,350][i],w=160)
        labels[nid]=[es]
    pairs=L['edges'] if L['edges'] is not None else [(i,i+1) for i in range(5)]
    edges=[dict(id='e'+str(i),from_='n'+str(a),to='n'+str(b)) for i,(a,b) in enumerate(pairs)]
    edge_text={}
    for e in edges:
        e['from']=e.pop('from_')
        if L['edges'] is None and L['mode']!='pipeline':
            e['label']='next concept';e['dashed']=True;edge_text[e['id']]='siguiente concepto'
    if id=='static-website':
        for e,labels_pair in zip(edges,[('DNS query','consulta DNS'),('HTTPS','HTTPS'),('signed fetch','lectura firmada'),('signs requests','firma solicitudes'),('certificate','certificado')]):
            e['label']=labels_pair[0];edge_text[e['id']]=labels_pair[1]

    steps=[]; overlays=[]
    for i,s in enumerate(L['steps']):
        focus_ids=['n'+str(k) for k in FOCUS.get(id,[[min(j,5)] for j in range(len(L['steps']))])[i]]; focus=focus_ids[0]; status={}
        if L['mode']=='pipeline':status={n['id']:('ok' if j<i or i==len(L['steps'])-1 else ('wait' if 'Approv' in n['label'] or n['label']=='Manual' else 'run') if j==i else 'wait') for j,n in enumerate(nodes)}
        if L['id']=='change-sets':status={focus:['add','change','del','replace','same','wait'][min(i,5)]}
        flows=[dict(edge=e['id'],kind='deploy' if L['mode']=='pipeline' else 'request') for e in edges if e['to']==focus]
        if L['mode']!='pipeline' and id!='static-website' and not id.startswith('jenkins'): flows=[]
        if id=='static-website': flows=[dict(edge=e,kind='error' if i==6 else 'request') for e in [[],['e1','e2'],['e2'],['e0'],[],[],['e2'],[]][i]]
        if id=='jenkins-controls':
            states=[['run','wait','wait','wait','wait','wait'],['ok','run','run','wait','wait','wait'],['ok','ok','ok','wait','wait','wait'],['ok','ok','ok','wait','wait','wait'],['ok','ok','ok','wait','wait','wait'],['ok','ok','ok','wait','wait','wait'],['ok','ok','ok','ok','ok','run'],['ok','fail','ok','skip','skip','ok']]
            status={n['id']:states[i][k] for k,n in enumerate(nodes)}
            flow_ids=[[],['e0','e1'],['e2','e3'],[],[],[],['e5'],[]][i]
            flows=[dict(edge=e,kind='deploy') for e in flow_ids]
        if id=='jenkinsfile':
            states=[['run','wait','wait','wait','wait','wait'],['ok','wait','wait','wait','wait','wait'],['run','wait','wait','wait','wait','wait'],['ok','run','wait','wait','wait','wait'],['ok','ok','fail','skip','fail','wait'],['ok','ok','ok','run','skip','wait'],['ok','ok','fail','skip','fail','run'],['ok','ok','ok','ok','skip','ok']]
            status={n['id']:states[i][k] for k,n in enumerate(nodes)}
            flow_ids=[[],[],[],['e0'],['e3'],['e2'],['e5'],[]][i]
            flows=[dict(edge=e,kind='error' if i in [4,6] else 'deploy') for e in flow_ids]
        st=dict(short=s['en'],tag='problem' if i==0 else 'recap' if i==len(L['steps'])-1 else 'code' if s['code'] else 'concept',title=s['en'],show=[n['id'] for n in nodes],focus=focus_ids,flows=flows,status=status,body=[s['body']])
        ov=dict(short=s['es'],title=s['es'],body=[s['cuerpo']])
        if i==len(L['steps'])-1:
            st['key']=KEYS[id][0];ov['key']=KEYS[id][1]
            st['body'].append('Read the <a href="'+L['sources'][0]+'" target="_blank" rel="noopener noreferrer">official reference</a>. Verified December '+('8' if id.startswith('jenkins') else '7')+', 2026.')
            ov['body'].append('Lee la <a href="'+L['sources'][0]+'" target="_blank" rel="noopener noreferrer">referencia oficial</a>. Verificada el '+('8' if id.startswith('jenkins') else '7')+' de diciembre de 2026.')
        if i==len(L['steps'])-1 and id.startswith('jenkins'):
            exercise={'jenkins-fundamentals':'jenkins-agent','jenkinsfile':'jenkins-cleanup','jenkins-controls':'jenkins-parallel','jenkins-aws':'jenkins-identity','jenkins-operations':'jenkins-agent'}[id]
            st['body'].append('Continue with <a href="#/practice/'+exercise+'">Jenkins Practice</a>, the <a href="#/cheatsheets/jenkins">cheatsheet</a> or the <a href="https://github.com/reyisjones/aws-blueprint/blob/main/samples/jenkins/README.md" target="_blank" rel="noopener noreferrer">optional local lab</a>.')
            ov['body'].append('Continúa con <a href="#/practice/'+exercise+'">Práctica Jenkins</a>, la <a href="#/cheatsheets/jenkins">hoja de referencia</a> o el <a href="https://github.com/reyisjones/aws-blueprint/blob/main/samples/jenkins/README.md" target="_blank" rel="noopener noreferrer">laboratorio local opcional</a>.')
        if s['code']:
            lang,title,code=s['code'];st['code']=dict(lang=lang,title=title,text=code);ov['code']=CAPTIONS.get(title,title)
        steps.append(st);overlays.append(ov)
    learn=[dict(text=L['steps'][i]['en'],step=i+1) for i in [1,3,len(steps)-1]]
    lesson=dict(id=id,title=L['title'],subtitle=L['steps'][0]['body'],minutes=len(steps),level='Advanced' if id=='eks-gitops' else 'Beginner',learn=learn,legend=[dict(kind='deploy' if L['mode']=='pipeline' else 'request',label='job dependencies' if L['mode']=='pipeline' else 'relationships' if L['edges'] is not None else 'reading sequence')],scene=dict(w=960,h=600,groups=[],nodes=nodes,edges=edges),steps=steps)
    overlay=dict(t=L['es'],s=L['steps'][0]['cuerpo'],learn=[L['steps'][i]['es'] for i in [1,3,len(steps)-1]],legend=['dependencias de jobs' if L['mode']=='pipeline' else 'relaciones' if L['edges'] is not None else 'secuencia de lectura'],nodes=labels,edges=edge_text,steps=overlays)
    (ROOT/'lessons'/f'{id}.js').write_text('/* English source. Generated from tools/lesson_content.py. */\nAWSL.registerLesson('+js(lesson)+');\n')
    (ROOT/'lessons-es'/f'{id}.js').write_text('/* Spanish text only. Code is inherited unchanged. */\nAWSL.registerLessonEs('+json.dumps(id)+', '+js(overlay)+');\n')
modules=[]
for id,n,title,es,ids in MODULES:
    ls=[dict(id=i,title=byid[i]['title']) for i in ids if i in byid]
    if ls: modules.append(dict(id=id,n=n,title=title,color='var(--accent)',lessons=ls))
p=ROOT/'js/course.js';s=p.read_text();a=s.index('AWSL.modules =');b=s.index('\n\nAWSL.lessons',a);s=s[:a]+'AWSL.modules = '+js(modules)+';'+s[b:];p.write_text(s)
p=ROOT/'js/i18n-es.js';s=p.read_text();marker='\n/* Generated course titles */';s=s.split(marker)[0]+marker+'\nAWSL.es.modules = '+js({n:es for _,n,_,es,_ in MODULES})+';\nAWSL.es.titles = '+js({L['id']:L['es'] for L in LESSONS})+';\n';p.write_text(s)
p=ROOT/'index.html';s=p.read_text();import re
s=re.sub(r'  <script src="lessons(?:-es)?/[^\"]+"></script>\n','',s)
tags=''.join('  <script src="'+folder+'/'+L['id']+'.js"></script>\n' for folder in ['lessons','lessons-es'] for L in LESSONS)
s=s.replace('  <script src="js/app.js">',tags+'  <script src="js/app.js">');p.write_text(s)
# A traceable claim/source index, kept out of the publishing allowlist.
records=[dict(lesson=L['id'],verified='2026-12-08' if L['id'].startswith('jenkins') else '2026-12-07',sources=L['sources']) for L in LESSONS]
(ROOT/'docs/sources.json').write_text(js(records)+'\n')
print('Generated',len(LESSONS),'English lessons and Spanish overlays.')

"""Generate Jenkins decision exercises without pretending to execute Groovy."""
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parent.parent
EN=[]; ES={}
def exercise(id,title,titulo,task,tarea,hint,pista,lesson,focus,code,choices):
    EN.append(dict(id=id,type='decision',platform='jenkins',level='Intermediate',title=title,task=task,hint=hint,lesson=lesson,focus=focus,start=code,goals=[dict(label='Choose a fix that addresses the cause.')],choices=[dict(label=a,feedback=c,correct=ok,code=fix) for a,b,c,d,ok,fix in choices]))
    ES[id]=dict(title=titulo,task=tarea,hint=pista,goals=['Elige una corrección que resuelva la causa.'],choices=[dict(label=b,feedback=d) for a,b,c,d,ok,fix in choices])

exercise('jenkins-agent','Find the missing agent','Encuentra el agente que falta',
 'The build stays queued: no online agent has the requested label. Choose the fix that keeps builds off the controller.',
 'El build permanece en cola: ningún agente conectado tiene la etiqueta solicitada. Elige una solución que mantenga los builds fuera del controlador.',
 'Compare the requested label with the labels and connection state of your configured agents.',
 'Compara la etiqueta solicitada con las etiquetas y el estado de conexión de tus agentes.',
 'jenkins-fundamentals',['n2','n3'],"agent { label 'linux-node' }\n// Queue: no nodes with label linux-node are online",[
 ('Add executors to the controller.','Añade ejecutores al controlador.','The label is still unmatched and builds would share the controller filesystem.','La etiqueta sigue sin coincidir y los builds compartirían el sistema de archivos del controlador.',False,''),
 ('Connect a separate, correctly labelled agent with the required tools.','Conecta un agente separado con la etiqueta y herramientas necesarias.','An online linux-node agent with free executor capacity can accept the queued work.','Un agente linux-node conectado con un ejecutor disponible puede aceptar el trabajo.',True,"agent { label 'linux-node' }\n// Configure a separate online agent labelled linux-node; install required tools."),
 ('Increase the pipeline timeout.','Aumenta el tiempo de espera.','Waiting longer does not create a matching agent.','Esperar más no crea un agente compatible.',False,'')])

exercise('jenkins-parallel','Join checks before release','Espera las comprobaciones antes de publicar',
 'Deploy is inside the same parallel block as Test. A release can start before tests finish. Where should it go?',
 'Deploy está en el mismo bloque parallel que Test. La publicación puede empezar antes de terminar las pruebas. ¿Dónde debe ir?',
 'Sibling stages inside parallel can overlap; a stage after the parallel parent waits for it.',
 'Las etapas hermanas dentro de parallel pueden coincidir; una etapa posterior al bloque espera a que termine.',
 'jenkins-controls',['n1','n2','n3','n4'],"stage('Checks') {\n  parallel {\n    stage('Test') { steps { sh 'node tools/check_content.js' } }\n    stage('Deploy') { steps { echo 'publish' } }\n  }\n}",[
 ('Rename Deploy to Release.','Renombra Deploy a Release.','Stage names do not change parallel scheduling.','Los nombres no cambian la ejecución paralela.',False,''),
 ('Add a sleep before deployment.','Añade una pausa antes de desplegar.','A delay is not a dependency; tests can take longer or fail.','Una pausa no es una dependencia; las pruebas pueden tardar más o fallar.',False,''),
 ('Move Deploy after Checks and require approval.','Coloca Deploy después de Checks y exige aprobación.','The parallel stage joins before the gated release stage starts.','La etapa paralela termina antes de iniciar la publicación con aprobación.',True,"stage('Checks') {\n  parallel {\n    stage('Lint') { steps { sh 'node tools/check_security.js' } }\n    stage('Test') { steps { sh 'node tools/check_content.js' } }\n  }\n}\nstage('Deploy') {\n  input { message 'Publish the reviewed artifact?' }\n  steps { echo 'Approved release' }\n}")])

exercise('jenkins-cleanup','Clean after a failed test','Limpia tras una prueba fallida',
 'The test fails, so the later Cleanup stage is skipped and workspace files remain. Choose the correct completion handler.',
 'La prueba falla y se omite la etapa Cleanup posterior; quedan archivos. Elige el manejo correcto al finalizar.',
 'A normal stage follows success scheduling. A post condition can cover failure too.',
 'Una etapa normal depende del éxito anterior. Una condición post puede cubrir también el fallo.',
 'jenkinsfile',['n2','n4','n5'],"stage('Test') { steps { sh 'exit 1' } }\nstage('Cleanup') { steps { deleteDir() } }",[
 ('Put deleteDir in post always.','Coloca deleteDir en post always.','With an allocated workspace, always cleans up after success, failure or abort. Archive diagnostics first.','Con un espacio de trabajo asignado, always limpia tras éxito, fallo o cancelación. Archiva primero los diagnósticos.',True,"post {\n  always { deleteDir() }\n}"),
 ('Add || true to the failing test.','Añade || true a la prueba.','That masks a required test failure and can allow an invalid release.','Eso oculta el fallo obligatorio y puede permitir una publicación inválida.',False,''),
 ('Use post success for cleanup.','Usa post success para limpiar.','success does not cover the failed test in this scenario.','success no cubre la prueba fallida de este caso.',False,'')])

exercise('jenkins-identity','Give the AWS agent an identity','Da identidad al agente AWS',
 'An EC2 agent cannot find AWS credentials. The team proposes copying GitHub Actions OIDC settings into Jenkins. Choose the supported setup for this lab.',
 'Un agente EC2 no encuentra credenciales AWS. El equipo propone copiar la configuración OIDC de GitHub Actions a Jenkins. Elige la preparación admitida por este laboratorio.',
 'The caller is an EC2 workload. It does not automatically receive a GitHub identity token.',
 'El solicitante es una carga EC2. No recibe automáticamente un token de GitHub.',
 'jenkins-aws',['n0','n1','n2'],"aws sts get-caller-identity --profile blueprint-deploy\n# Unable to locate credentials",[
 ('Commit AWS access keys in Jenkinsfile.','Guarda claves AWS en Jenkinsfile.','Repository history would expose long-lived credentials.','El historial del repositorio expondría credenciales permanentes.',False,''),
 ('Use an EC2 instance profile and an authorized role profile.','Usa un perfil de instancia EC2 y un perfil de rol autorizado.','The CLI can obtain temporary source credentials from instance metadata and assume the authorized role. Limit access to trusted builds.','La CLI obtiene credenciales temporales de metadatos y asume el rol autorizado. Limita el acceso a builds confiables.',True,"# AWS CLI config on the trusted EC2 agent; replace the example ARN.\n[profile blueprint-deploy]\nrole_arn = arn:aws:iam::111122223333:role/BlueprintDeploy\ncredential_source = Ec2InstanceMetadata\nregion = us-east-1"),
 ('Add GitHub id-token: write to Jenkinsfile.','Añade id-token: write de GitHub a Jenkinsfile.','That is GitHub workflow syntax; it cannot issue a Jenkins token.','Esa sintaxis es de GitHub; no emite un token para Jenkins.',False,'')])

marker='\n/* Generated Jenkins decision exercises */'
for name,content in [('js/practice-exercises.js','AWSL.practice.push(...'+json.dumps(EN,ensure_ascii=False,indent=2)+');\n'),('js/practice-es.js','Object.assign(AWSL.es.practice, '+json.dumps(ES,ensure_ascii=False,indent=2)+');\n')]:
    p=ROOT/name;p.write_text(p.read_text().split(marker)[0]+marker+'\n'+content)
print('Generated',len(EN),'bilingual Jenkins decision exercises.')

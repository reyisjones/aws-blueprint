# Optional Jenkins lab / Laboratorio Jenkins opcional

The course, diagrams and Practice work without Jenkins. This lab runs a separate controller on your computer and builds the course without AWS credentials or deployment. It needs Docker, internet for images/plugins, local disk and memory. The commands below are for macOS/Linux shells. Review Docker licensing for your organization separately.

El curso, los diagramas y Práctica funcionan sin Jenkins. Este laboratorio ejecuta un controlador separado en tu equipo y genera el curso sin credenciales AWS ni despliegue. Necesita Docker, internet para imágenes/complementos, disco y memoria. Los comandos son para shells macOS/Linux. Revisa por separado la licencia Docker de tu organización.

## Automated local setup / Preparación local automatizada

The tested Docker Compose setup creates an authenticated controller on localhost and a separate `linux-node` container with Git, Node 24, Python 3 and Java. It creates the SCM-backed course job automatically, gives the controller zero executors and does not mount your repository, Docker socket or AWS credentials into either container. Run from the repository root:

La preparación probada con Docker Compose crea un controlador autenticado local y un contenedor `linux-node` separado con Git, Node 24, Python 3 y Java. Crea el job SCM automáticamente, deja cero ejecutores en el controlador y no monta el repositorio, socket Docker ni credenciales AWS. Ejecuta desde la raíz del repositorio:

```sh
python3 samples/jenkins/local/lab.py prepare
docker compose -f samples/jenkins/local/compose.yaml build
docker compose -f samples/jenkins/local/compose.yaml up -d controller
python3 samples/jenkins/local/lab.py bootstrap
docker compose -f samples/jenkins/local/compose.yaml up -d agent
python3 samples/jenkins/local/lab.py test
```

Open <http://localhost:8081/job/aws-blueprint-course/>. Username: `blueprint-admin`. The generated password is in `.jenkins-lab/secrets/admin-password`; keep it local. The verification API token, agent secret and build evidence are also inside ignored `.jenkins-lab/`. Its directory is owner-only; the two Docker-mounted secret files are container-readable. The helper never prints credential values. This lab reserves container names `aws-blueprint-jenkins` and `aws-blueprint-jenkins-agent` and port 8081; stop a manual lab using that name before using Compose.

Abre <http://localhost:8081/job/aws-blueprint-course/>. Usuario: `blueprint-admin`. La contraseña generada está en `.jenkins-lab/secrets/admin-password`; mantenla local. El token API, secreto del agente y evidencia también están en `.jenkins-lab/`, excluido de Git. Solo el propietario accede al directorio; los dos archivos montados son legibles dentro de los contenedores. La herramienta no imprime secretos. Este laboratorio reserva los nombres `aws-blueprint-jenkins` y `aws-blueprint-jenkins-agent` y el puerto 8081; detén primero cualquier laboratorio manual con ese nombre.

`lab.py test` starts a real build from the GitHub SCM Jenkinsfile, waits for completion, checks every reported stage, archived files and representative file hashes, and verifies workspace deletion. It also verifies anonymous API denial and the controller executor count. Evidence is saved under `.jenkins-lab/reports/`. Base image tags and unpinned plugin releases can advance; the validation report records the tested runtime and plugin inventory. This configuration is for a local learning lab.

`lab.py test` inicia un build real desde el Jenkinsfile en GitHub, espera, comprueba etapas, archivos archivados y hashes representativos y verifica la limpieza. También comprueba la denegación de API anónima y los ejecutores del controlador. Guarda evidencia en `.jenkins-lab/reports/`. Las etiquetas de imágenes y versiones de complementos pueden avanzar; el informe registra el entorno probado. Esta configuración es para aprendizaje local.

```sh
# Stop both containers, retain jobs and archives / Detén y conserva datos:
docker compose -f samples/jenkins/local/compose.yaml stop
# Resume / Continuar:
docker compose -f samples/jenkins/local/compose.yaml start
# Remove containers/network, retain named volumes / Eliminar conservando volúmenes:
docker compose -f samples/jenkins/local/compose.yaml down
```

See [the live validation report](../../../docs/jenkins-validation.md). Do not run `down --volumes` unless you intend to permanently discard the lab's jobs, archives and agent data. Keep `.jenkins-lab/secrets/` while retaining the controller volume.

Consulta [el informe de validación real](../../../docs/jenkins-validation.md). No ejecutes `down --volumes` salvo que quieras borrar permanentemente los jobs, archivos y datos del agente. Conserva `.jenkins-lab/secrets/` mientras mantengas el volumen del controlador.

## Manual controller setup / Preparación manual del controlador

```sh
docker volume create aws-blueprint-jenkins
docker run -d --name aws-blueprint-jenkins \
  -p 127.0.0.1:8081:8080 \
  -v aws-blueprint-jenkins:/var/jenkins_home \
  jenkins/jenkins:lts-jdk21
```

Open <http://localhost:8081>. Retrieve the one-time setup password locally using the command below; do not post it or the agent secret in issues or logs. Complete the wizard, install the suggested plugins (including Pipeline and Git), and create an administrator. The LTS image tag changes over time; record the image digest and installed plugin versions for reproducibility.

Abre <http://localhost:8081>. Obtén localmente la contraseña inicial con el comando siguiente; no publiques esta contraseña ni el secreto del agente. Completa el asistente, instala los complementos sugeridos (incluidos Pipeline y Git) y crea un administrador. La etiqueta LTS cambia; registra el digest y las versiones para reproducir el entorno.

```sh
docker exec aws-blueprint-jenkins cat /var/jenkins_home/secrets/initialAdminPassword
```

## Connect an agent / Conectar un agente

1. Under **Manage Jenkins → Nodes**, set the built-in node executor count to **0**. Add a permanent agent with label `linux-node`, one executor and an empty dedicated remote working directory. Choose **Launch agent by connecting it to the controller** and WebSocket transport so no inbound agent TCP port needs publishing.
2. On the separate agent environment, install a Java version supported by your Jenkins release, Git, Node 24 and Python 3. A second local process is sufficient for a disposable lab, but it shares host access; use a separate container/VM and account for stronger isolation. Never use a production machine or grant this lab AWS permissions.
3. Follow the agent's Jenkins-generated launch instructions for your OS. Use `http://localhost:8081/` when running on the same host. A container agent needs a reachable host address instead; configure its advertised controller URL accordingly. Keep the agent secret local. Confirm that the node is online and has the `linux-node` label.

1. En **Manage Jenkins → Nodes**, configura **0** ejecutores en el nodo integrado. Añade un agente permanente con etiqueta `linux-node`, un ejecutor y un directorio remoto dedicado vacío. Elige **Launch agent by connecting it to the controller** y transporte WebSocket para no publicar otro puerto TCP.
2. Instala en el agente una versión Java compatible con tu Jenkins, Git, Node 24 y Python 3. Otro proceso local basta para un laboratorio desechable, pero comparte acceso al equipo; un contenedor/VM y cuenta separados aíslan mejor. No uses un equipo de producción ni permisos AWS.
3. Sigue las instrucciones de conexión que genera Jenkins para tu sistema. Usa `http://localhost:8081/` si se ejecuta en el mismo equipo. Un agente en contenedor necesita una dirección accesible del host; ajusta la URL anunciada del controlador. Mantén local el secreto. Comprueba que el agente esté conectado y tenga la etiqueta `linux-node`.

## Run / Ejecutar

Create a **Pipeline** job, select **Pipeline script from SCM → Git**, repository `https://github.com/reyisjones/aws-blueprint.git`, branch `*/main`, script path `samples/jenkins/Jenkinsfile`. The public repository needs no GitHub token. Click **Build Now**. Verify Checkout, Build, parallel Checks and Archive, then inspect the archived `_site` files. The workspace is removed in `post { always { ... } }`; archived files remain subject to retention.

Crea un job **Pipeline**, selecciona **Pipeline script from SCM → Git**, repositorio `https://github.com/reyisjones/aws-blueprint.git`, rama `*/main` y ruta `samples/jenkins/Jenkinsfile`. El repositorio público no necesita token GitHub. Pulsa **Build Now**. Comprueba Checkout, Build, Checks paralelos y Archive; inspecciona `_site` archivado. La limpieza borra el espacio de trabajo; los archivos archivados siguen la retención.

The sample completed a real end-to-end run on Jenkins 2.580.3 on December 8, 2026; see the validation report above. Validate it on your own configured Jenkins before adapting it. The browser exercises assess decisions and do not parse or execute arbitrary Groovy. The Playground supports the listed YAML/JSON platforms only.

El ejemplo completó una ejecución real en Jenkins 2.580.3 el 8 de diciembre de 2026; consulta el informe anterior. Valídalo en tu propia instalación antes de adaptarlo. Los ejercicios evalúan decisiones y no ejecutan ni analizan Groovy arbitrario. Playground admite solo las plataformas YAML/JSON indicadas.

## Stop / Detener

```sh
docker stop aws-blueprint-jenkins
docker rm aws-blueprint-jenkins
# Optional, permanently deletes lab settings / Opcional, borra los ajustes:
# docker volume rm aws-blueprint-jenkins
```

Stop your agent process/container too. Preserve the volume if you want to resume; use `docker run` again with the same volume. Never treat this local lab as a hardened production server.

Detén también el proceso/contenedor del agente. Conserva el volumen para continuar; ejecuta de nuevo `docker run` con ese volumen. Este laboratorio local no equivale a un servidor de producción protegido.

References / Referencias: [Docker](https://www.jenkins.io/doc/book/installing/docker/), [agents](https://www.jenkins.io/doc/book/using/using-agents/), [Pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/), [controller isolation](https://www.jenkins.io/doc/book/security/controller-isolation/). Reviewed December 8, 2026 / Revisado el 8 de diciembre de 2026.

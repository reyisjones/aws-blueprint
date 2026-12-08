# Optional Jenkins lab / Laboratorio Jenkins opcional

The course, diagrams and Practice work without Jenkins. This lab runs a separate controller on your computer and builds the course without AWS credentials or deployment. It needs Docker, internet for images/plugins, local disk and memory. The commands below are for macOS/Linux shells. Review Docker licensing for your organization separately.

El curso, los diagramas y Práctica funcionan sin Jenkins. Este laboratorio ejecuta un controlador separado en tu equipo y genera el curso sin credenciales AWS ni despliegue. Necesita Docker, internet para imágenes/complementos, disco y memoria. Los comandos son para shells macOS/Linux. Revisa por separado la licencia Docker de tu organización.

## Start / Iniciar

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

This example is authored against the official syntax; it has not been executed on a live Jenkins installation as part of the website checks. Validate it on your configured Jenkins before adapting it. The browser exercises assess decisions and do not parse or execute arbitrary Groovy. The Playground supports the listed YAML/JSON platforms only.

El ejemplo sigue la sintaxis oficial; las comprobaciones web no lo ejecutan en una instalación Jenkins real. Valídalo en tu Jenkins antes de adaptarlo. Los ejercicios evalúan decisiones y no ejecutan ni analizan Groovy arbitrario. Playground admite solo las plataformas YAML/JSON indicadas.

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

# Local Jenkins validation — December 8, 2026

Result: **SUCCESS**, build **1**, duration **10.444 seconds**.

- Local build: <http://localhost:8081/job/aws-blueprint-course/1/>
- Jenkins: **2.580.3**, Java 21, Docker Desktop on Apple Silicon.
- Agent: separate container, `linux-node`, one executor, Node **24.23.0**, Python **3.13.5**, Git and POSIX shell.
- Controller: zero executors, login required, anonymous API denied, WebSocket agent transport, only host port `127.0.0.1:8081` published.
- Source: public GitHub repository, branch `main`, revision `8a797a05988f53d437d4ae0881099d09bcfd3810`.
- Script: `samples/jenkins/Jenkinsfile`, loaded using Pipeline from SCM; no sample changes were needed for the successful run.

| Stage | Result |
|---|---|
| Checkout | SUCCESS |
| Build | SUCCESS |
| Checks | SUCCESS |
| Content (parallel branch) | SUCCESS |
| Pipelines and security (parallel branch) | SUCCESS |
| Archive | SUCCESS |
| Declarative: Post Actions | SUCCESS |

The pipeline ran the content, Spanish overlay, pipeline fixture, contrast, security and fake-AWS deployment checks. It archived **118 files** under `_site/`. Archived HTML, course map, English Jenkins lesson and Spanish Jenkins lesson were downloaded through Jenkins and matched the local validated build by SHA-256. The agent workspace directory was absent after `post always` executed `deleteDir()`.

No AWS credentials or Docker socket were provided to Jenkins. No AWS deployment ran. This validates the successful build path and its cleanup, not every possible failure or a production Jenkins configuration.

## Evidence and reproducibility

The private, ignored `.jenkins-lab/reports/build-1.json` records stages, runtime, artifact count and the complete installed plugin/version inventory. `.jenkins-lab/reports/build-1.log` contains the Jenkins console output. Neither file is published by the website build.

Tested local Docker image IDs:

- Controller: `sha256:0249b6abf6754022ad9e93dd0ef1c37c5bcea9b5c100f813e6b48bf825921e40`
- Agent: `sha256:4290fca3e6da88920930c408cac02dcb6a30c3d6b8071a20a198823b9299a273`

Setup and verification: [bilingual lab guide](../samples/jenkins/README.md). The helper reads credentials from the private local directory and never includes them in its output. Rerun `python3 samples/jenkins/local/lab.py test` to create and verify another build. The local controller and agent are left running for review.

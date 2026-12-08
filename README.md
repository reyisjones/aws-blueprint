# AWS Blueprint

A free, interactive course that teaches AWS architecture, infrastructure as code and CI/CD through step-through diagrams. Plain HTML, CSS and JavaScript. No framework, bundler or installation needed to read the course.

Read the course at [reyisjones.github.io/aws-blueprint](https://reyisjones.github.io/aws-blueprint/).

## Run

Open `index.html` directly from disk. For local development, run:

```sh
python3 -m http.server 8080
```

Then visit [localhost:8080](http://localhost:8080). The site runs offline: fonts, scripts, diagrams and pipeline checks are local. Progress, preferences and drafts stay in the browser. The Legal page can delete them.

Use ←/→ to step, R to replay, Space to pause and Ctrl/Cmd K to search. The header switches English/Spanish and light/dark themes. On a phone, swipe the diagram or use fit-to-screen.

## Included

- Eight modules, 36 lessons and 230 steps, with English source and Spanish text-only overlays.
- Playground for GitHub Actions, AWS CodePipeline, CodeBuild buildspec and GitLab CI, with line-numbered diagnostics and run simulation. The inherited Azure DevOps adapter remains available internally.
- Fourteen exercises: ten editable pipeline graphs (GitHub, CodePipeline and GitLab) and four Jenkins troubleshooting scenarios with feedback and diagrams.
- Ten printable Cheatsheets with copyable, shared code.
- Equivalent CloudFormation, Terraform/OpenTofu and TypeScript AWS CDK private-site samples, CI examples, original concept icons, cost notes and teardown scripts.
- A protected GitHub Actions AWS deployment workflow and owner-run OIDC bootstrap instructions.

The implementation is ready for local use. AWS deployment has **not** run in your account. The capstone describes the implemented workflow and labels its first live run as pending. See [ROADMAP.md](ROADMAP.md) for evidence and remaining live checks.

## Jenkins module

Five bilingual lessons cover controller/agents/triggers, a first Jenkinsfile, parallel checks and approval, AWS workload roles and S3/CloudFront publishing, and operations with an optional local lab. Each lesson uses animated step-through diagrams. The Jenkins cheatsheet includes a complete build-only Jenkinsfile; Practice has four scenarios about missing agents, parallel release ordering, failure cleanup and temporary AWS identity.

Jenkins practice evaluates your choices and explains corrections; it does not execute or validate arbitrary Groovy. The Playground continues to support its listed YAML/JSON formats. Run Jenkins separately only if you want the optional lab: [setup in English and Spanish](samples/jenkins/README.md), [sample Jenkinsfile](samples/jenkins/Jenkinsfile). The live website remains on GitHub Pages. The sample passed a real Docker-based Jenkins run; see the [validation report](docs/jenkins-validation.md) for tested versions, stages, artifacts and cleanup evidence.

Jenkins lesson source is `tools/jenkins_content.py`, registered by `tools/lesson_content.py`. Generate lessons with `python3 tools/make_lessons.py`. Exercise source is `tools/make_jenkins_practice.py`; run it to update the shared practice data and Spanish overlay. Generate cheatsheets with `python3 tools/make_cheatsheets.py`.

## Build and checks

Node and Python are authoring tools, not website dependencies:

```sh
node tools/check_content.js
node tools/check_es.js
node tools/check_pipelines.js
node tools/check_contrast.js
node tools/check_security.js
python3 tools/check_deploy.py
node tools/build_site.js
```

The build writes `_site/` from an explicit public allowlist. It checks JavaScript syntax, local references, lesson wiring, CSP and sensitive patterns. Tools, samples, state, plans and repository metadata are not published. Do not edit `_site/`.

Optional checks:

```sh
python3 tools/check_links.py       # explicit network check for official sources
cfn-lint samples/infra/site.yaml samples/infra/bootstrap.yaml samples/codepipeline/pipeline.yaml
```

The browser suite, `node tools/check_browser.cjs`, needs a separately installed Playwright environment. You may set `PLAYWRIGHT_MODULE`, `BROWSER_EXECUTABLE` and `SCREENSHOT_DIR` when using an existing installation. It checks file/HTTP modes, all lesson routes, themes, languages, mobile overflow, simulation, exercises, keyboard focus, storage denial, reduced motion and escaped pasted labels. Jenkins scenarios additionally check wrong/correct answers, reset and persistence in both languages on desktop and mobile. No browser test dependency ships in the site.

## Add or edit a lesson

Authored content is in `tools/lesson_content.py`. The generator writes inspectable `lessons/<id>.js` and text-only `lessons-es/<id>.js` files using the inherited scene/steps contract. Edit the source content, add course ordering/focus/legend data in `tools/make_lessons.py` where needed, then run:

```sh
python3 tools/make_lessons.py
node tools/check_content.js
node tools/check_es.js
node tools/build_site.js
```

Each lesson needs 6–10 steps, a learning list, a key idea, one idea per step and real code where helpful. Verify claims/commands against official documentation before writing. Record source URLs and dates. Code and identifiers are never translated. Do not edit generated lesson files without updating their source.

For custom scenes, use `AWSL.registerLesson({ id, title, subtitle, minutes, level, learn, legend, scene, steps })`. Scenes contain groups, nodes and edges; steps control show/add/remove, focus, flows and status. Keep `js/app.js` last in `index.html`. The generator updates script tags and course titles automatically.

Practice lives in `js/practice-exercises.js` with its Spanish overlay in `js/practice-es.js`. Cheatsheets are authored through `tools/make_cheatsheets.py`. Regenerate Playground templates from sample files using `python3 tools/make_templates.py`.

## Deploy

GitHub Pages hosts the course at [reyisjones.github.io/aws-blueprint](https://reyisjones.github.io/aws-blueprint/). Every push to `main` runs `.github/workflows/pages.yml`, validates the course, builds the allowlisted `_site/` artifact and publishes it through the `github-pages` environment. Hosting uses GitHub Pages and does not require an AWS account. To republish the current revision, run the **Publish GitHub Pages** workflow manually.

### Optional AWS deployment

Follow [docs/aws-setup.md](docs/aws-setup.md) yourself for the exact one-time IAM/OIDC and GitHub environment setup. Do not send credentials. Configure reviewers and branch restrictions before enabling deployment. The workflow validates/builds, saves a change-set review, pauses for production approval, executes that exact ARN, syncs reviewed files to private S3, invalidates CloudFront and smoke-tests HTTPS.

[docs/deployment.md](docs/deployment.md) explains artifacts, no-op handling and recovery. [samples/README.md](samples/README.md) lists prerequisites, validation status, costs and cleanup for every sample. Infrastructure sample dependencies are separate from the install-free course.

## Sources and license

Adapted from [Azure Blueprint](https://github.com/reyisjones/azure-blueprint) at commit `d8af61becfc646199d7c35725f82d744c6e8d695`. Original code/content use [CC0 1.0](LICENSE). Fonts and vendored code retain their licenses in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

See [docs/sources.md](docs/sources.md) and `docs/sources.json` for official lesson references, and `docs/action-pins.json` for verified SHA-pinned action releases.

AWS Blueprint is an independent project. It is not affiliated with or endorsed by Amazon Web Services, GitHub, GitLab or HashiCorp. See [LEGAL.md](LEGAL.md), [SECURITY.md](SECURITY.md) and [CONTRIBUTING.md](CONTRIBUTING.md).

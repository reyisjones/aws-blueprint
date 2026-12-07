# AWS Blueprint — implementation plan

Date: December 7, 2026

Workspace: `/Users/reyisnieves/Dev/aws-blueprint`

Status: local implementation built and audited. Owner-run AWS bootstrap and live launch acceptance remain pending; see ROADMAP.md.

Execution update: on December 7, 2026 the owner explicitly authorized automatic continuation through every phase. That instruction supersedes the phase approval pauses described in this original plan.

## 1. Objective and delivery agreement

Build a free, static, interactive course that takes a beginner from understanding an AWS account to reading, writing and debugging a CI/CD pipeline that deploys infrastructure to AWS. Teach through step-through animated diagrams, using the Azure Blueprint engine.

This document is the first requested deliverable. Do not begin Phase 0 as part of this planning step. When implementation is authorized, finish one phase at a time, update `ROADMAP.md` with actual deliverables and validation evidence, show the result, and wait for the owner's approval before beginning the next phase. Do not mark planned work as complete.

The course itself requires no AWS account, installation or payment. Deploying optional samples is a separate activity with prerequisites, cost notes and teardown instructions.

## 2. Source review and baseline

The destination directory was empty when inspected. No local `AGENTS.md` was found in the workspace or its ancestor directories.

Source: [Azure Blueprint](https://github.com/reyisjones/azure-blueprint), reviewed at commit [`d8af61becfc646199d7c35725f82d744c6e8d695`](https://github.com/reyisjones/azure-blueprint/tree/d8af61becfc646199d7c35725f82d744c6e8d695). Pin the implementation import to this reviewed baseline, or record and review a newer commit before importing it.

Reviewed files:

- `README.md`, `ROADMAP.md`, and the CC0 license header.
- `js/course.js`, `js/diagram.js`, and `js/pipeline-graph.js`.
- `lessons/azure-hierarchy.js`, `lessons/pipeline-run.js`, and `lessons/what-if.js`.
- `tools/build_site.js` and `tools/check_es.js`.
- `design/system/tokens.css` and `design/system/DESIGN.md`.
- `.github/workflows/deploy.yml` and the repository file tree.

Findings that affect implementation:

- Lessons register scenes and steps in a browser global. Keep classic scripts and relative paths so `index.html` works from disk.
- The diagram engine already handles focus, traffic, job states, mobile label fitting and add/modify/delete markers. Replacement needs an explicit new marker and legend entry.
- The pipeline parser already normalizes GitHub Actions, Azure DevOps and GitLab CI into jobs, stages and issues. Extend this model rather than replacing layout or simulation.
- The existing parser treats a GitHub environment as an approval gate. Document this simulation shortcut: real approval depends on repository environment protection settings.
- `build_site.js` publishes an allowlist and checks syntax, references, lesson wiring, CSP and sensitive content. Its current lesson check expects every mapped lesson to have a loaded file. Keep the Phase 0 map empty and add entries with real lesson files.
- `check_es.js` currently skips absent lesson overlays. A zero-problem result alone does not prove full Spanish coverage. Strengthen the Phase 4 gate to require every English lesson's overlay and unchanged code.
- The source workflow currently deploys to GitHub Pages, despite the roadmap listing Azure deployment as planned. Reuse validation and workflow safety patterns; replace the hosting implementation for AWS.
- The source design validation references a separate DesignFactory checkout. Site use and build must remain independent of that checkout; provide a reproducible contrast check if it is unavailable.

## 3. Reuse, adapt, and write new

“Reuse unchanged” means preserve behavior and structure, with the required mechanical `AZL` → `AWSL` rename where applicable.

| Treatment | Scope |
| --- | --- |
| Reuse unchanged in behavior | Hash router, scene/step format, SVG drawing and layout, step controls, progress, search, theme controls, mobile panning, Playground editor, run simulator, Practice renderer and goal checker, Cheatsheets renderer, i18n overlay architecture, local fonts, vendored YAML parser, build/check tooling. |
| Adapt | All namespace references; localStorage keys; page metadata and wordmark; course map; English and Spanish interface content; legal page; tokens and design documentation; diagram statuses and icons; pipeline detection and diagnostics; sample/template generation; content checks; publishing workflow. |
| Write new | AWS lessons, original AWS concept icons, CloudFormation/Terraform/OpenTofu/CDK samples, deploy/teardown scripts, CodePipeline and buildspec adapters, broken examples, 10 AWS Practice exercises, AWS Cheatsheets, Spanish overlays, source-verification records, AWS setup/deployment documentation and capstone. |

Keep GitHub Actions and GitLab support intact. Retain the Azure DevOps adapter internally where it works without AWS-specific effort; remove Azure DevOps from the primary examples and course navigation. Do not silently change existing parser semantics while adding new dialects.

Before copying, inspect `js/app.js`, `js/playground.js`, `js/practice*.js`, `js/cheatsheets.js`, `js/i18n*.js`, `js/legal.js`, font licenses, third-party notices and template generators in full. Record imported paths and changes in the Phase 0 roadmap entry.

## 4. Non-negotiable constraints

- Plain HTML, CSS and JavaScript. No framework, bundler, package install or server required to use the site. Node/Python authoring checks and optional sample tools are separate from running the course.
- `window.AWSL` is the shared namespace. Use AWS-specific browser storage keys so progress cannot collide with the sibling project.
- English is authoritative. Spanish lives in text-only `lessons-es/` overlays. Preserve code, resource identifiers and commands across languages.
- Strict CSP, self-hosted fonts, no third-party runtime requests, no analytics and localStorage-only progress/drafts. Handle unavailable storage gracefully, including disk-open behavior.
- Keep the drafting-sheet identity and token architecture. Propose burnt amber/copper accents with ink/slate neutrals; finalize actual values only after contrast checks in both themes. Do not copy official AWS logos or architecture icons.
- Every lesson has 6–10 steps, a learning list, a key idea, short sentences and one idea per step. Use real code where helpful and keep it aligned with sample files.
- Verify AWS facts, CLI syntax, service availability and action versions against current official sources before authoring them. Record URLs and verification dates; recheck before launch.
- Include `LICENSE`, `LEGAL.md`, `SECURITY.md` and `THIRD_PARTY_NOTICES.md`; retain third-party license texts and font notices.
- Include: “AWS Blueprint is an independent project. It is not affiliated with or endorsed by Amazon Web Services, GitHub, GitLab or HashiCorp.”
- Never request cloud credentials or store long-lived access keys. The owner runs the one-time AWS setup.

## 5. Course map and recommendations

Preserve all 31 requested lessons and their seven-module order. Stable IDs below are proposed for implementation.

| Module | Lessons in course order |
| --- | --- |
| 01 AWS Foundations | `aws-hierarchy` — Where Things Live in AWS; `regions` — Regions & Availability Zones; `aws-api` — How the AWS API and CloudFormation Work. |
| 02 Architecture | `read-diagram` — Read an Architecture Diagram; `static-website` — Anatomy of a Static Website; `iam` — Identity: IAM Users, Roles & Policies; `monitoring` — Monitoring: CloudWatch & CloudTrail. |
| 03 Infrastructure as Code | `why-iac` — Why Infrastructure as Code; `cloudformation-basics` — CloudFormation Step by Step; `cloudformation-dependencies` — Dependencies & Outputs; `change-sets` — Preview Changes with Change Sets; `cdk` — AWS CDK: Code That Becomes CloudFormation; `terraform` — Terraform & OpenTofu: Plan, Apply, State; `choosing-a-tool` — Choosing a Tool. |
| 04 Pipelines | `yaml-basics` — YAML in 10 Minutes; `pipeline-run` — Watch a Pipeline Deploy; `jobs-needs` — Jobs, Needs & Stages; `three-layers` — The Three-Layer Pattern; `oidc` — Sign In to AWS with OIDC. |
| 05 Any CI/CD Platform | `github-actions` — GitHub Actions; `aws-codepipeline` — AWS CodePipeline, CodeBuild & CodeDeploy; `gitlab-ci` — GitLab CI; `three-dialects` — One Pipeline, Three Dialects. |
| 06 Visualize & Debug | `three-pictures` — Three Kinds of Pictures; `read-graph` — Read a Pipeline Graph; `yaml-bugs` — Common YAML Bugs; `debug-logs` — Read the Logs. |
| 07 Whole Systems | `eks-gitops` — Containers on EKS: Helm, Kustomize & GitOps with Argo CD; `sam` — Serverless with AWS SAM; `environments` — Dev, Test & Prod with Multiple Accounts; `site-deployment` — How This Site Is Deployed. |

Recommended refinements within that scope:

1. Add a short account-safety and cost orientation to Module 01: root-account protection, human sign-in, billing awareness and cleanup. Keep it inside existing lessons to preserve the count.
2. Avoid translating Azure's hierarchy or API model literally into AWS. Verify global versus regional scope, optional Organizations/OU membership, tags, service APIs and CloudFormation's role independently.
3. Keep static-site delivery as the recurring workload across CloudFormation, Terraform/OpenTofu and CDK. It gives learners one architecture to compare instead of three unrelated examples.
4. Separate CodePipeline orchestration, CodeBuild build phases and CodeDeploy's purpose in the platform lesson. Do not force CodeDeploy into the static S3 deployment just to include the service.
5. Keep EKS/GitOps as an advanced overview with prerequisites. Offer local reading/synthesis paths and label any cloud execution with current costs; do not make an EKS deployment required to complete the course.
6. Draft the capstone outline in Phase 3, but keep it unavailable until it can describe the actual Phase 5 pipeline. Translate the final capstone in Phase 5. This resolves the phase dependency without presenting an imagined deployment as completed work.

Two prompt facts were verified during planning: CDKTF was deprecated on December 10, 2025 and should appear only as an avoid note ([HashiCorp](https://developer.hashicorp.com/terraform/cdktf)); CodeCommit returned to full general availability on November 24, 2025 ([AWS announcement](https://aws.amazon.com/blogs/devops/aws-codecommit-returns-to-general-availability/)). Do not generalize either statement to AWS CDK or rely on outdated CodeCommit closure guidance.

## 6. Target structure

```text
index.html
css/{fonts.css,styles.css}
design/system/{tokens.css,DESIGN.md,manifest.json,...}
fonts/
js/{app,course,diagram,icons,pipeline-graph,playground,...}.js
js/vendor/
lessons/                         English scenes and steps
lessons-es/                      Spanish text overlays
samples/
  README.md                     Prerequisites, costs and validation status
  infra/site.yaml
  infra/terraform/               Terraform/OpenTofu equivalent
  infra/cdk/                     TypeScript AWS CDK equivalent
  scripts/{deploy.sh,teardown.sh}
  github-workflows/aws-infra.yml
  buildspec.yml
  codepipeline/                 Deployable definition and parser fixture
  .gitlab-ci.yml
  playground/                   Valid and deliberately broken fixtures
tools/{build_site.js,check_es.js,make_templates.py,link_es.py,...}
docs/{sources.md,aws-setup.md,deployment.md}
.github/workflows/              Validation first; AWS publishing in Phase 5
licenses/
PLAN.md
ROADMAP.md
README.md
LICENSE
LEGAL.md
SECURITY.md
THIRD_PARTY_NOTICES.md
```

The website remains install-free even though the optional CDK sample needs its own TypeScript dependencies. Keep sample dependencies outside the course runtime. Keep plans, sources, tools, state files, credentials and infrastructure working files out of `_site/`.

## 7. Phased implementation and acceptance

### Phase 0 — Foundation

Deliver:

- Initialize the local repository if needed; record the source commit. Remote creation/publication is a separate owner decision.
- Import the engine, tools, vendored parser, fonts and license texts. Rename `AZL` to `AWSL`, including tools, overlays and generated files.
- Adapt the title, metadata, original wordmark, legal content, storage keys and design tokens.
- Keep an empty course map and valid empty lesson directories. Preserve Playground, Practice and Cheatsheets engines with honest empty states until AWS content arrives; remove inherited Azure examples from the visible product.
- Make home, router, search, theme, language switch and Legal work. Guard any inherited assumptions that at least one lesson exists.
- Create `ROADMAP.md`, initial run/contribution guidance and source-import notes.

Acceptance: disk-open and localhost shell work with no console errors; direct hash navigation and unknown routes behave sensibly; search handles zero lessons; both themes and languages work; storage reset works; no third-party requests; `node tools/build_site.js` passes. Run the adapted Spanish checker on the shell. Check contrast for final token pairs and keyboard focus.

### Phase 1 — First lessons

Deliver original concept icons plus the three Module 01 lessons and `static-website`. Register only these four lessons in the runtime map; retain the full curriculum in planning documentation. Fact-check account/region scope and the S3, CloudFront, OAC, ACM and Route 53 relationships before writing.

Acceptance: four lessons, each with 6–10 valid steps, learning goals and a key idea; all step/replay/pause controls and diagrams work on desktop and phone in light/dark themes. Build passes and source records exist. English fallback is explicit until full Spanish overlays arrive in Phase 4.

### Phase 2 — Signature tools and samples

Deliver:

- CodePipeline adapters for stages, actions, `runOrder` and manual approval; buildspec phase parsing alongside GitHub Actions and GitLab CI.
- Define supported input forms: raw pipeline YAML/JSON and the relevant CloudFormation resource properties. Handle CloudFormation tags without executing them. Diagnose unresolved dynamic structure rather than inventing a graph.
- Normalize AWS inputs to existing jobs/stages/needs/gates. Preserve equal-order parallel actions and stage boundaries; represent buildspec lifecycle rules separately where a plain dependency chain is insufficient.
- Keep simulator failure injection, approval/rejection, downstream skips and cycle behavior. Label simulation limits for conditions, service-side behavior and dynamic definitions.
- Create all requested infrastructure equivalents, deployment scripts, CodePipeline/buildspec/GitHub/GitLab files and broken examples. Regenerate Playground templates from those source files.
- Give every sample prerequisites, current cost notes, teardown, expected outputs and a validation record. Include optional domain setup without making a domain purchase mandatory.

Acceptance: every supported valid fixture draws its expected graph; every broken fixture identifies its intended error and a correct 1-based line; existing dialect behavior is preserved. Check graph edges, parallelism, gates, simulator failures and YAML/JSON line reporting with targeted fixtures. Validate CloudFormation, Terraform/OpenTofu and CDK using their appropriate tools. Distinguish offline validation from an actual AWS deploy/teardown; do not label unexecuted samples cloud-tested.

### Phase 3 — Remaining English lessons

Deliver the remaining lessons in Modules 02–07 in course order, skipping the already completed static-site lesson. Reuse add/modify/remove marker behavior and add replacement semantics for change sets. Cover Ref/GetAtt/DependsOn/exports; CloudFormation, CDK, SAM, Terraform/OpenTofu, Pulumi and Crossplane comparisons; pipeline failures, IAM/OIDC and debugging.

Acceptance: 30 complete, fact-checked English lessons plus the documented capstone outline; 6–10 steps each; no invalid scene references or broken sample links. Check representative phone layouts and every lesson's step progression. The full 31-lesson acceptance waits for Phase 5's real capstone. Record this explicit exception in `ROADMAP.md`.

### Phase 4 — Practice, Cheatsheets and Spanish

Deliver:

- Exactly 10 fix-the-graph exercises, proposed split: four GitHub Actions, three CodePipeline and three GitLab CI. Cover dependencies, parallel order, stage boundaries, approval and syntax errors.
- Nine requested reference topics: YAML, CloudFormation, AWS CLI, change-set symbols, Terraform commands, CDK commands, IAM policy anatomy, OIDC sign-in and debugging.
- Complete Spanish UI, lesson, Practice, Cheatsheet and Playground text overlays for all available content.
- Strengthen `check_es.js` to fail missing overlays and code mutations, while preserving its existing shape/placeholder checks.

Acceptance: every exercise starts unsolved and its solution meets all goals; hint/reset/save behavior works; code and identifiers remain unchanged across languages; every currently published lesson has an overlay; `node tools/check_es.js` reports `problems: 0`. Print/copy and long Spanish labels work on phone and desktop. The capstone overlay is completed with its English source in Phase 5.

### Phase 5 — AWS deployment and real capstone

Deliver:

- A concrete AWS setup guide for the owner: account/region choices, IAM OIDC provider, role trust conditions, least-privilege deployment/service roles, repository/environment settings and optional domain/certificate/DNS steps. Verify all policy actions and conditions against official documentation.
- A SHA-pinned GitHub Actions workflow: validate/build → lint template → create and publish a change-set review → manual approval → execute that exact change set → wait for completion → sync `_site/` to private S3 → invalidate CloudFront → smoke test.
- Bind approval to the reviewed commit, artifact and change-set identity. Serialize deployments and handle no-op updates, failures, rollback reporting and stale previews. Never rebuild different content after approval.
- Deploy `samples/infra/site.yaml` after the owner completes bootstrap. Use OIDC with short-lived credentials; no stored keys. Separate pipeline identity permissions from CloudFormation's execution permissions.
- Write the capstone and Spanish overlay from the actual workflow and observed behavior.

Acceptance: an observed successful run, approval pause, no-op path, failure path and live smoke test; private origin and configured security headers verified; secret scan clean; no long-lived keys; 31 completed English lessons and 31 Spanish overlays; build and Spanish checks pass. If bootstrap or execution is unavailable, report the exact blocker and keep deployment/capstone completion pending.

### Phase 6 — Audit and launch

Deliver secret scan, CSP and deployed security-header checks, keyboard/accessibility/reduced-motion review, contrast checks in both themes, internal/external link checks, mobile review and final factual re-verification. Check SVG motion as well as CSS animation. Verify no third-party runtime traffic and local-only persistence.

Acceptance: meaningful findings fixed or explicitly documented; tested source/build/live versions identified; README includes run, add-a-lesson and deployment instructions; legal/notices complete; `ROADMAP.md` records actual completion and future ideas. Show the launch result and evidence to the owner.

## 8. Validation and evidence policy

For each phase, record commands/results, source commit, visible behavior reviewed, remaining limitations and preview instructions in `ROADMAP.md`. Run checks appropriate to changed behavior rather than adding redundant tests for static copy edits.

`docs/sources.md` will map lesson/sample claims to official documentation URLs, verification dates and relevant versions. Verify facts before authoring, not only during the final audit. Record full action commit SHAs and their official releases; do not assume inherited pins remain appropriate.

Use progressive validation: syntax and local checks first; synthesis/lint/plan checks where available; cloud deployment only with the intended account setup and authorized execution. Never report an offline plan as a successful cloud deployment. Reading the course must remain possible without performing any deployment.

## 9. Open questions and defaults

No answer is required to finish this plan. These decisions can be resolved when their phase needs them:

| Decision | Proposed default / timing |
| --- | --- |
| GitHub repository and visibility | Use `reyisjones/aws-blueprint` if confirmed; build locally first. Confirm before remote creation/publication. |
| Visual identity | Copper/amber drafting-sheet accents, existing local typefaces; finalize through Phase 0 contrast review. |
| AWS account and region | Dedicated learning account; choose and verify a region before deployment. No credentials requested. |
| Domain | Start with the CloudFront hostname; keep custom domain optional. Confirm ownership and desired hostname before DNS changes. |
| Cost budget | No AWS deployment required for course completion. Agree an execution budget before cloud validation, especially EKS. |
| Contact and licensing | Retain CC0 for original project content and all upstream third-party notices. Confirm whether `info@techtaris.net` remains the security/legal contact before publishing. |
| Approval availability | Check repository visibility/plan support for the intended manual approval controls before finalizing Phase 5; never silently omit the gate. |
| Phase dependency adjustment | Use 30 complete lessons at Phase 3, then finish and translate the real capstone in Phase 5. |

## 10. Remaining external acceptance

Implementation was authorized through all phases and is present in this workspace. Follow docs/aws-setup.md for owner-run bootstrap, observe the first protected AWS deployment and record live checks in ROADMAP.md. No credentials are requested and no live deployment is claimed.

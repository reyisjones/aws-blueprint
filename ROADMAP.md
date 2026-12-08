# AWS Blueprint roadmap

Updated December 7, 2026. The owner authorized automatic continuation through all phases. The local implementation is built and audited; AWS account setup, deployment and live launch acceptance remain owner-dependent. No cloud resources were created during this build.

| Phase | Scope | Status |
| --- | --- | --- |
| 0 | Reused foundation and AWS identity | Complete locally |
| 1 | First four lessons and original AWS concept icons | Complete locally |
| 2 | AWS graph adapters, simulator and samples | Implemented; graph and offline infrastructure checks pass |
| 3 | Full English curriculum | 31 authored lessons / 190 steps; capstone labels live run pending |
| 4 | Practice, Cheatsheets and Spanish | Complete locally: 10 exercises, 9 sheets, 31 overlays; problems: 0 |
| 5 | OIDC bootstrap, AWS workflow, deployment scripts and capstone | Implementation prepared; owner bootstrap and observed AWS run pending |
| 6 | Security, accessibility, links, mobile and documentation | Local audit passed; deployed headers, cloud smoke and launch pending |

## Phase 0 — foundation built

Imported css/, js/, fonts/, licenses/, design/system/, tools/, index.html and license/contribution material from Azure Blueprint commit `d8af61becfc646199d7c35725f82d744c6e8d695`. Preserved the router, scene/step engine, search, browser progress, theme, Playground/Practice/Cheatsheet renderers and text overlay format. Renamed AZL to AWSL and storage to awsl.*. Added copper/amber tokens, original block mark, AWS legal/privacy material and empty-content guards. Initialized a local Git repository on main; no remote was created or published.

The foundation checkpoint passed build, translation and token contrast checks and a disk-open shell smoke check with no console errors, offsite requests or 375px overflow. No Azure lesson content was imported.

## Phase 1 — first lessons built

AWS Foundations (three lessons) and Anatomy of a Static Website are present in English and Spanish. All have 6–10 steps, goals and a key idea. Original glyphs cover account, region, S3, CloudFront, IAM, CloudFormation, Lambda, EKS, CodeBuild, CodePipeline and DNS. Icons are course drawings, not official AWS marks.

The final browser pass checked the first lessons and the whole curriculum in both themes and languages at 1440px and 375px. It found and prompted fixes for long next-lesson labels and step captions. The static-site drawing has explicit request/configuration relationships and step-specific focus.

## Phase 2 — signature tools and samples built

Extended the inherited parser for raw CodePipeline YAML/JSON, API pipeline wrappers, standalone CloudFormation resources and AWS::CodePipeline::Pipeline resources in templates. Actions are scoped by stage/name, equal runOrder values remain parallel, larger groups wait for the preceding group, stage boundaries are preserved and Approval actions become gates. Common CloudFormation intrinsic tags are parsed as data, never evaluated.

Buildspec phases retain order and finally cleanup nodes run even after a phase command failure. Retry/continue, dynamic includes and full service lifecycle behavior are explicitly outside the simulator. Existing GitHub/GitLab/Azure DevOps parsing and the run simulator were retained. Added guarded input/graph sizes and safe identifier maps.

Samples include the same private-site architecture in CloudFormation, Terraform/OpenTofu and TypeScript CDK; shared deploy/smoke/teardown scripts; GitHub, CodeBuild, native CodePipeline and GitLab configurations; cost/cleanup guidance; four valid Playground templates and six deliberately broken templates. All six intended bug locations are checked against exact source lines. HCL and CDK dependencies are isolated to optional samples; the website has no install step.

Offline checks: CloudFormation lint passes for the site, bootstrap, native pipeline and synthesized CDK template. CDK compiles and synthesizes. OpenTofu fmt/validate passes with the signed AWS provider. No real AWS plan/apply, deployment or teardown was performed. The minimal native pipeline documents its empty-change-set limitation; the main shared-script/GitHub workflow implements no-op publishing.

## Phase 3 — English curriculum built

All 31 requested lesson files are registered in the seven-module map, totaling 190 steps. Concept-reading paths are labelled separately from real request paths and job dependencies. The change-set lesson uses add/modify/remove/replace states with a distinct replacement glyph. It explains that replacement is an AWS field and the glyph is a course symbol.

Claims and commands have official reference links and verification dates; docs/sources.json maps each lesson to its sources. CDKTF appears only as an avoid note. CodeCommit's November 2025 return is recorded. The capstone describes the implemented workflow and explicitly states that its first live AWS run is not yet observed. Update it after actual deployment evidence exists.

## Phase 4 — Practice, reference and Spanish built

Ten exercises: four GitHub Actions, three CodePipeline and three GitLab CI. Every starter fails at least one goal and every solution meets all goals. Browser checks also entered each solution and observed its solved state. Hints, reset, target graphs and local drafts use the reused engine.

Nine bilingual Cheatsheets cover YAML, CloudFormation, AWS CLI, change-set symbols, Terraform/OpenTofu, CDK, IAM, OIDC and debugging. Print/copy behavior is preserved. All 31 lesson overlays and interface/Practice/reference text are present. check_es.js now fails missing overlays and changed code, as well as structural/placeholder mismatches. Final result: 243 checked interface keys, 31/31 lessons, problems: 0.

## Phase 5 — deployment prepared; live acceptance pending

.github/workflows/deploy.yml validates, creates a reviewed change set, uploads one build/review artifact, waits for a protected production environment, verifies commit/target/template/file hashes, executes the exact ARN, waits for completion, syncs only _site/, invalidates CloudFront and smoke-tests HTTPS. Actions are verified official releases pinned to full SHAs; checkout persists no credentials. Deployment is opt-in through AWS_DEPLOY_ENABLED.

Owner-run setup is concrete in docs/aws-setup.md and samples/infra/bootstrap.yaml. Preview, production and CloudFormation roles are separate. No long-lived keys. Initial generated-resource scopes and post-deployment invalidation tightening are documented. Optional domain/certificate/DNS settings require deliberate owner inputs and scoped DNS permissions.

Mocked CLI tests passed CREATE/UPDATE waiter selection, real preview failure rejection, no-op handling, wrong-account rejection, artifact digest rejection, source-revision mismatch and parameter preservation. These are not cloud deployment evidence.

Remaining: owner completes AWS/GitHub setup, confirms protected reviewer support, observes the first run, tightens generated resource scopes, records actual live URL/run URL, tests no-op/failure/rollback behavior, validates private-origin access and observes teardown in the learning account. Do not mark this phase fully accepted until those checks are observed.

## Phase 6 — local audit passed; cloud launch pending

- Content: 31 unique mapped lessons, 190 steps, valid icons/scenes/step references, goals and keys.
- Spanish: 243 keys, 31/31 overlays, problems: 0; code remains shared.
- Pipeline fixtures: four valid samples, six diagnosed broken samples with exact line locations, 10 correct exercise solutions, parallel action and finally behavior checked.
- Contrast: zero failing declared text/control token pairs in both themes.
- Source security scan: no detected secret patterns, remote runtime assets, inline scripts or unverified action pins. The build also scans every published file and excludes tools/state/plans/working docs.
- Browser: 681 route checks. Both languages and themes at desktop/phone widths; every English step; simulator approval/failure; all exercise solutions; all reference pages; focus trap/return; reduced-motion SVG traffic; storage denial; pasted HTML-looking labels; disk and local HTTP modes. No page/console errors or offsite requests observed.
- Official source/documentation links: 72 checked, zero failures; machine-readable results in docs/link-check.json.
- README includes run, authoring and deployment instructions; legal/security/notices and third-party license texts are retained.

See docs/audit.md for versions, scope and limits. Live response headers, real deployment smoke, cloud rollback/cost behavior and launch remain pending the owner-run setup. The project is ready for local review, not represented as an already launched AWS service.

## What could come next

After live acceptance: immutable content promotion, richer hand-positioned scenes for advanced systems, deeper platform schema coverage, matrix/reusable-workflow expansion, explicit source-line selection from graph nodes, more CodeBuild failure policies, and CI/browser automation for optional IaC sample changes.


## Jenkins expansion — December 8, 2026

Added module 06 with five bilingual lessons and 40 steps, including explicit controller/agent, fork/join, failure cleanup, AWS role and recovery diagrams. Existing debug and systems modules are now numbered 07 and 08; lesson route IDs are unchanged. Course totals: 8 modules, 36 lessons, 230 steps, 14 exercises and 10 cheatsheets.

Added four Jenkins decision exercises with Spanish feedback, reset and persisted completion; a copyable build-only Jenkinsfile; and an optional local lab guide in English and Spanish. Arbitrary Groovy parsing/execution is outside the browser tools. A live Jenkins controller was not started; the sample must be validated on the learner's configured Jenkins installation.

Validation passed: content and diagram references, Spanish overlays and interface keys, existing pipeline fixtures plus Jenkins exercise data, contrast, security, deployment fake-CLI checks and allowlisted publishing build. Browser acceptance passed 808 route checks across desktop/mobile, both languages/themes, all lesson steps in the primary view, existing graph exercises, Jenkins wrong/correct feedback/reset/persistence, cheatsheets, accessibility interactions, reduced motion, storage denial and file/HTTP modes. Final Jenkins lesson and Spanish mobile exercise screenshots were inspected; a detected mobile exercise overflow was fixed.

Publication uses the existing GitHub Pages workflow on pushes to main. AWS resources and the optional Jenkins lab are not provisioned by publishing the course.


## Docker Jenkins validation — December 8, 2026

Completed the optional lab on Jenkins 2.580.3 with an authenticated localhost controller and separate Docker agent. Build 1 of source revision 8a797a05988f53d437d4ae0881099d09bcfd3810 passed every stage, archived 118 files and removed the agent workspace. Added reproducible Compose setup, a private-credential bootstrap/test helper and docs/jenkins-validation.md. Course lessons now link the report and show the Compose setup. Secrets, runtime state and raw local logs remain excluded from Git and the publishing allowlist.

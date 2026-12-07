# Local audit — December 7, 2026

## Result and scope

The local project builds successfully and its functional acceptance checks pass. This is not an attestation of a live AWS deployment. No cloud credentials were requested and no AWS resources were provisioned. The remaining owner-run checks are listed in ROADMAP.md.

## Recorded checks

| Check | Result |
| --- | --- |
| `node tools/check_content.js` | 31 lessons, 190 steps; references, scene IDs, icons and goals valid |
| `node tools/check_es.js` | 243 interface keys; 31/31 overlays; problems: 0 |
| `node tools/check_pipelines.js` | 4 valid templates, 6 intended errors at exact lines, 10 starter/solution goal checks; parallelism/finally/JSON/CloudFormation-wrapper fixtures pass |
| `node tools/check_contrast.js` | Zero failing token pairs; light and dark text ≥4.5:1, declared control boundaries ≥3:1 |
| `node tools/check_security.js` | No matched secret patterns, remote runtime assets, inline scripts or unverified action pins |
| `python3 tools/check_deploy.py` | Fake CLI: create/update waiters, no-op, real preview failure, wrong account, tampering, revision mismatch and parameter preservation pass |
| `node tools/build_site.js` | 108 public files; 31 lessons; all syntax/reference/CSP/sensitive-content checks pass |
| `cfn-lint` 1.61.0 | Site, IAM bootstrap, native pipeline and synthesized CDK template pass |
| CDK library 2.278.0 / CLI 2.1149.0 | TypeScript compiles and CloudFormation synthesizes; optional domain conditions inspected |
| OpenTofu 1.13.11 / AWS provider 6.75.0 | Official binary checksum verified; provider signature verified; fmt and validate pass |
| `node tools/check_browser.cjs` | 681 route checks; file/HTTP, both themes/languages, 1440px/375px, all steps, simulator approval/failure, all exercises/reference pages, focus, reduced motion, storage denial and label escaping pass |
| `python3 tools/check_links.py` | 72 official/source/documentation links; zero failures |

Browser checks used headless Chromium from the installed local test environment, outside the filesystem sandbox so the browser and local HTTP server could start. OpenTofu provider validation also required execution outside that sandbox. No application runtime dependency was added. The optional CDK installation was compiled in a temporary directory. Large provider caches were removed from the working tree after validation; lock files remain.

The CloudFormation distribution's W1030 certificate-ARN warning is narrowly suppressed because the linter cannot narrow the optional empty value through HasDomain. The non-empty parameter is constrained to a us-east-1 ACM certificate ARN and the Rules section requires domain/certificate pairing. All other template checks remain active.

## Material limits and remaining acceptance

The parser is a teaching subset, not the platforms' full validator. Conditions are simulated as true. GitHub environment declarations are shown as gates but actual approval depends on configured reviewers. Buildspec service lifecycle, retry/continue and dynamic definitions are simplified and labelled. The native CodePipeline sample intentionally documents its empty-change-set limitation.

Secret scanning is pattern-based and is supplemented by the publishing allowlist; it is not proof against every possible credential format. Token contrast checks do not replace a complete assistive-technology audit. Browser checks used Chromium; Safari/Firefox and screen-reader testing can be added.

The AWS workflow is implemented and opt-in. The owner must still configure the AWS account, scoped IAM/OIDC roles, repository variables and required reviewers, then observe a real protected deployment. Only that run can verify actual role permissions, resource availability, propagation, deployed security headers, private origin, real no-op/failure/rollback behavior, cloud costs and teardown. The capstone and roadmap explicitly retain that pending status.

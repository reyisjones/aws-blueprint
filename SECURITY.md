# Security policy

Report vulnerabilities privately to **info@techtaris.net**, with “Security” in the subject. Include affected pages, reproduction steps and browser details. Do not include credentials.

## Scope

AWS Blueprint is a static course. Useful reports include script injection through pasted YAML, URLs or search, unintentional requests off the device, and unsafe examples or deployment permissions.

## Protections

- A strict CSP blocks third-party scripts, fonts and connections. All code and fonts are self-hosted. No analytics, inline scripts, forms or plugins.
- User-supplied labels are escaped or set as text. The vendored YAML parser builds data; it does not execute pipeline commands.
- Browser storage is limited to `awsl.*` keys. The Legal page removes saved data.
- The publishing build uses an explicit public-file allowlist and rejects missing files, syntax errors, inline scripts, missing CSP, secret patterns and home-directory paths.
- Optional deployments must use short-lived credentials and least-privilege roles. No cloud credentials are needed to read the course.

## Hosting requirements

Send the CSP from `index.html` as an HTTP header, adding `frame-ancestors 'none'`. Also set `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, HTTPS and appropriate HSTS. A meta CSP cannot enforce `frame-ancestors`; disk-open mode has no HTTP response headers. AWS hosting configuration and live checks arrive in Phase 5.

The parser and simulator are learning aids, not a complete CI/CD validator. Check the real platform's validation and logs before deploying.

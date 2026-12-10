# Portfolio availability operations

## Scope and authorization

The owner authorized daily health checks at 05:00 America/Chicago and changes
needed to keep the portfolio live. Record every remediation here and report it
to the owner in the scheduled chat result. This authorization is for this
portfolio, its connected repository, and its existing Vercel project.

## Deployment

- Public site: https://www.bmolitor.dev; https://bmolitor.dev redirects here.
- Repository: bmolitor-dev/portfolio-site, production branch `main`.
- Local checkout: `G:/dev/portfolio-site`.
- Vercel team: `team_7WOOMZTRCBHljwsEJVJMIqh9` (`gutsthehawks-projects`).
- Vercel project: `prj_EOr3TASe7wTYFAxHqg1gpkgEngV0` (`portfolio-site`).
- Plan: Hobby. Preserve free-tier operation.
- Frontend root: `frontend`; Next.js static export, `npm run build`.
- Public content: `frontend/data/projects.json`; images: `frontend/public/images`.
- No AWS service, database, or `API_BASE_URL` is required.
- The retained Spring Boot backend documents the original implementation.

## Daily checks

1. Follow the apex redirect and verify the homepage returns 200 and contains
   Brandon Molitor and the project links.
2. Verify `/projects` and both slugs from `frontend/data/projects.json` return
   200 with their expected content; verify referenced local images load.
3. Verify a nonexistent project returns 404. Record status and latency.
4. Inspect the Vercel production deployment and domain assignment. Check recent
   failed deployments or available error logs if there is evidence of a problem.
5. Retry failures with a second request method. Python urllib received 403 during
   initial verification while curl succeeded; distinguish client filtering from
   an actual visitor outage before changing settings. Do not disable protection
   just to make a monitor pass.

## Repair procedure

Diagnose from public responses, Vercel status/build logs, Git changes, and DNS/TLS
evidence. Preserve unrelated local work, verify the current remote branch, and
read applicable repository and Vercel skill instructions. Make the smallest
effective repair. The owner permits necessary fixes, commits, deployments,
redeployments, and rollbacks to a verified healthy static release without a new
approval question. Do not roll back to the retired AWS-dependent implementation.
Keep the existing Hobby plan; do not buy services or modify unrelated projects.
Protect secrets and data. A tool approval or missing authentication can still
block an action; report the exact blocker and continue unaffected diagnostics.

For source changes, run lint, the production build, and checks relevant to the
failure. Publish only the intended changes to the verified repository and
confirm Vercel READY, production domains, and public responses after release.

## Change records

Append a dated entry for every remediation with:

- Timestamp in America/Chicago and observed failure/evidence.
- Cause, or clearly labeled uncertainty.
- Exact code or configuration changes, commit SHA, and deployment ID/URL.
- Verification results and any remaining limitation or follow-up.

Do not include credentials or private message content. Include this record in
the repair commit when possible; deployment outcomes can be recorded afterward.
Report the problem, change, and verified outcome in the scheduled chat result.

### 2026-12-10 — Static hosting baseline

- Migrated both project records from local development PostgreSQL to repository
  JSON and removed runtime API dependencies.
- Production commit: `7863a0b1b2fa9637ee31b70f0733f0cec0fb8cd9`.
- Production deployment: `dpl_EzQF7XcGdsDeUoEFgVG4AW93mRcx` (READY).
- Lint and production build passed with an unavailable backend URL.
- Homepage, project list, both detail pages, and both screenshots returned 200;
  nonexistent project returned 404. Responses were under one second on that run.
- No external uptime alert service or email routing has been configured.

## Scheduling limits

The daily Codex check runs in this chat using the local desktop environment.
The computer must be on and the app running with project and service access.
One daily check can miss outages between runs; it is not continuous monitoring.

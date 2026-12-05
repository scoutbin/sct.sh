# AGENTS.md

sct.sh is the scoutbin shortlink service: a Cloudflare Worker that redirects `sct.sh/<tool>` to the tool's installer.

## Repo rules

- The scoutbin org is on GitHub's free plan. Do not rely on paid features.
- No database and no UI. Routes are the static allowlist in `src/index.ts`; anything else is a 404.
- Only add a tool once its repository has a generated `install.sh` and `install.ps1` on `main`.
- Make minimal changes.
- Confirm before any action with side effects, such as pushing, deploying or editing repo settings.
- Keep commit messages short and imperative. No ticket prefix, no AI or co-author trailers.
- Write tests table-driven, using `testcases` arrays with no duplicated structure.

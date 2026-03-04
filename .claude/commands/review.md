Review all changes on the current branch against develop.
Check for:
- Violations of CLAUDE.md conventions
- Missing error handling
- Missing input validation (Zod)
- Security issues (exposed data, unvalidated input, missing auth)
- Missing or weak tests
- Any `any` types
- Layer violations (route touching DB, service skipping repository)
- N+1 query problems
Output a thorough code review as a senior engineer reviewing a junior PR.
Be specific with file names and line numbers where possible.

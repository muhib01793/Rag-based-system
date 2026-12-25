# Contributing

## Before opening a change

- Keep changes within the named feature and preserve unrelated work.
- Add focused tests for new behavior and authorization boundaries.
- Update implementation-status documentation alongside code.
- Run `npm test`, `npm run build`, `npm run lint`, and Python tests when relevant.
- Never commit `.env`, provider credentials, uploaded documents, or generated dependency folders.

## Branches and reviews

Use `feature/<short-name>`, `fix/<short-name>`, or `docs/<short-name>` branches. Target `develop`; reserve `main` for reviewed stable releases. Pull requests should explain behavior, security/ownership implications, schema changes, and test evidence. Do not force-push shared branches.

## Code conventions

Keep controller, domain, and persistence responsibilities separate. Use typed request/response contracts, migrations for schema changes, and established formatting/linting. Do not describe planned behavior as shipped.

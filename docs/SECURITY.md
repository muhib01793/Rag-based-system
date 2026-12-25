# Security boundaries

## Implemented now

- The API shell restricts CORS to `WEB_ORIGIN` and exposes only a liveness endpoint.
- The AI chunk-preview route fails closed with 503 until `INTERNAL_SERVICE_TOKEN` is configured, then rejects missing or mismatched `X-Internal-Service-Token` values.
- The web shell does not call internal AI service routes.
- `.env` files are ignored by Git; `.env.example` contains placeholders.

The current services do not yet implement user authentication, database authorization, upload handling, or AI provider calls. Do not treat this milestone as production-secure.

## Required before user data is accepted

- Hash passwords with an adaptive password hash and use short-lived access credentials plus rotated, revocable refresh sessions.
- Authenticate every private API request and enforce ownership in the service/database query—not from request-supplied user IDs.
- Keep the AI service on a private network and require authenticated service-to-service requests in every environment.
- Validate file size, detected content, extension, MIME, and parser limits; generate storage keys server-side; keep buckets private.
- Bound upload, request, parsing, chunk, retrieval, and generation resource use.
- Sanitize errors and logs; never log passwords, tokens, full document content, or provider secrets.
- Use TLS, secret manager injection, dependency scanning, rate limiting, backup/restore drills, and audited migration procedures.
- Test unauthorized, cross-tenant, expired-session, and revoked-session paths.

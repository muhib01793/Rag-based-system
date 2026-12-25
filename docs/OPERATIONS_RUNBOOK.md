# Operations runbook

## Current service checks

- API liveness: `GET http://localhost:4000/api/v1/health`.
- AI service liveness: `GET http://localhost:8000/health`.
- Internal chunk preview: requires a configured `INTERNAL_SERVICE_TOKEN`; returns 503 when unset and 401 for a missing or invalid token.
- Data services: `docker compose ps`; PostgreSQL and Redis have container health checks.

## Troubleshooting

- **Web says API unavailable:** verify API port, `NEXT_PUBLIC_API_BASE_URL`, `WEB_ORIGIN`, and browser CORS console output.
- **AI preview returns 503:** configure `INTERNAL_SERVICE_TOKEN` in the AI service environment, then restart it.
- **Database migration did not run:** the initialization SQL executes only on an empty data volume. For disposable local development only, stop services and explicitly decide whether to remove that named volume before recreating it; never remove a production volume to rerun initialization.
- **Docker commands fail:** start Docker Desktop and wait for the daemon before using Compose.

## Not yet operationalized

There is no ingestion queue, retry worker, model provider, production logging/metrics, backup automation, or incident recovery procedure yet. Queue recovery and database restore steps must be added alongside those features before production.

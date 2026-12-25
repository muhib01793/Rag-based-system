# Testing strategy

## Current checks

- NestJS API: Jest + Supertest health endpoint integration test.
- Web: Vitest + React Testing Library service-status failure test.
- Python AI service: pytest health, chunk overlap, and fail-closed internal token tests.
- Compose: `docker compose --env-file .env.example config --quiet` validates Compose syntax without starting containers.

Run `npm test`, `npm run build`, `npm run lint`, and from `services/ai-service`, `pytest` after installing `requirements-dev.txt`.

## Required tests as features arrive

- **Authentication:** registration validation, password hashing, refresh rotation/reuse, revocation, and rate limits.
- **Authorization:** cross-user document, collection, conversation, message, chunk, and citation access.
- **Documents:** malformed files, extension/MIME mismatch, oversize limits, safe storage keys, deletion, and retry behavior.
- **Ingestion:** parser fixtures, page metadata, deterministic chunks, idempotency, transient retries, and permanent failures.
- **RAG:** user-filtered retrieval, threshold behavior, citation provenance, insufficient evidence, and provider error handling.
- **SSE:** event order, sanitized errors, cancellation, disconnect cleanup, and persisted final state.
- **End-to-end:** register, upload, process, ask, inspect citations, isolate user data, and delete.

Mock external providers in tests. Tests must verify behavior and ownership boundaries rather than implementation details.

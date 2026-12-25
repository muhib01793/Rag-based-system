# Roadmap

## Complete: Phase 1 foundation

- Monorepo service boundaries and initial folder structure.
- Architecture, data-model, security, and API contract documentation.
- Initial PostgreSQL/pgvector migration.
- Runnable web/API/AI service shells and focused starter tests.
- Local PostgreSQL/Redis Compose definition.

## In progress: Phase 2 infrastructure and database integration

- Verify Compose against a running Docker daemon.
- Add Prisma-backed persistence and managed migration workflows.
- Add object-storage abstraction, Redis connectivity, and service health checks.

## Planned

1. Authentication, user profiles, secure sessions, and ownership authorization.
2. PDF/TXT upload and private object storage.
3. Asynchronous idempotent ingestion and failure/retry visibility.
4. Embeddings, tenant-filtered vector retrieval, citations, and insufficient-evidence behavior.
5. Conversation persistence and SSE streaming.
6. Dashboard, document library, chat workspace, account settings, and accessibility review.
7. Security, end-to-end testing, production deployment, and operations runbook.

Milestones above are not complete unless code, tests, and documentation establish the behavior.

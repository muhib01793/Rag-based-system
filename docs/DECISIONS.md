# Architecture decisions

## ADR-001: Monorepo with explicit service boundaries

**Status:** Accepted.
**Decision:** Keep web, NestJS API, Python AI service, and database migrations in one repository while preserving independent runtime boundaries.
**Reason:** Shared delivery and local development are easier to coordinate without coupling AI runtime dependencies to Node.

## ADR-002: API is the only browser-facing service

**Status:** Accepted.
**Decision:** The browser talks to NestJS; internal AI endpoints remain private.
**Reason:** Centralizes identity, authorization, input validation, and audit behavior.

## ADR-003: PostgreSQL with pgvector

**Status:** Accepted.
**Decision:** Store relational records and 1536-dimensional embeddings in PostgreSQL with pgvector.
**Reason:** Keeps tenant metadata and vector retrieval close together for the initial product scale. Changing vector dimensions requires migration and re-embedding.

## ADR-004: Asynchronous document ingestion

**Status:** Accepted for target design; implementation pending.
**Decision:** Use Redis/BullMQ for retryable ingestion work, while originals live in object storage.
**Reason:** Parsing and embedding must not block upload requests; Redis is not the source of truth for files or document metadata.

## ADR-005: Explicit not-yet-implemented status

**Status:** Accepted.
**Decision:** Documentation and UI distinguish planned features from working behavior.
**Reason:** Avoid implying that authentication, retrieval, citations, or production safeguards exist before they are verified.

# Database design

The initial PostgreSQL migration is [`database/migrations/001_initial_schema.sql`](../database/migrations/001_initial_schema.sql). It enables `vector` and `citext`; the initial embedding column uses 1536 dimensions to match the configured `text-embedding-3-small` default. Changing embedding dimensionality requires a deliberate migration and re-embedding strategy.

```mermaid
erDiagram
  USERS ||--o{ REFRESH_SESSIONS : has
  USERS ||--o{ COLLECTIONS : owns
  USERS ||--o{ DOCUMENTS : owns
  COLLECTIONS o|--o{ DOCUMENTS : groups
  DOCUMENTS ||--o{ DOCUMENT_CHUNKS : contains
  USERS ||--o{ CONVERSATIONS : owns
  CONVERSATIONS ||--o{ MESSAGES : contains
  DOCUMENTS ||--o{ INGESTION_JOBS : processes
  USERS ||--o{ AUDIT_LOGS : generates
  USERS ||--o{ USAGE_RECORDS : accrues
```

## Modeling decisions

- UUID keys prevent sequential identifiers from being exposed as resource references.
- `citext` enforces case-insensitive email uniqueness.
- Refresh credentials are represented by a token hash and family to support rotation/revocation; plaintext tokens must never be persisted.
- Documents use opaque unique storage keys and SHA-256 checksums. User-scoped checksum indexing can support duplicate detection without treating a filename as identity.
- Chunks redundantly carry `user_id` to make tenant filtering explicit; write paths must ensure it matches the parent document owner.
- The HNSW cosine index supports approximate nearest-neighbor retrieval. Retrieval still must filter by owner and enforce a result limit.
- `ingestion_jobs.idempotency_key` makes repeated queue submissions addressable without duplicate work.
- Audit and usage records retain structured metadata as JSONB. Avoid storing secrets or full document text in these records.
- `deleted_at` supports soft deletion for user-facing content; relational child rows cascade with hard parent deletion where specified.

Production migrations must be versioned and applied as controlled deployment steps. The mounted init script is only convenient for a new local database volume.

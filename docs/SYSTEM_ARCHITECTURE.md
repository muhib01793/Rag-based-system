# System architecture

## Current and target boundary

The repository is a monorepo. The runnable shells are Next.js (`apps/web`), NestJS (`apps/api`), and FastAPI (`services/ai-service`). PostgreSQL/pgvector and Redis are composed for local development. Database, queue, authentication, and AI integration are not wired into the shells yet.

```mermaid
flowchart LR
  Browser -->|HTTPS / REST / SSE| Web[Next.js web]
  Web -->|Public API only| API[NestJS API]
  API -->|Authenticated private HTTP| AI[FastAPI AI service]
  API --> DB[(PostgreSQL + pgvector)]
  API --> Queue[Redis + BullMQ]
  Queue --> Worker[Ingestion worker]
  Worker --> AI
  Worker --> Store[(S3-compatible object storage)]
  AI --> DB
  AI --> LLM[Configured embedding / LLM providers]
```

## Responsibilities

- **Web:** rendering and user interaction; never owns authorization decisions or calls internal AI routes.
- **NestJS API:** public REST/SSE boundary, authentication, validation, ownership checks, persistence coordination, audit and usage events.
- **FastAPI:** parsing/chunking, embedding provider abstraction, retrieval, prompt assembly, and grounded generation.
- **PostgreSQL/pgvector:** relational metadata and vector chunks with explicit user/document relationships.
- **Redis/BullMQ:** bounded, retryable asynchronous ingestion jobs; Redis is not durable document storage.
- **Object storage:** original uploaded bytes, private by default and addressed by opaque keys.

## Document lifecycle (target)

```mermaid
sequenceDiagram
  actor User
  participant API as NestJS API
  participant Store as Object storage
  participant Queue as BullMQ
  participant AI as FastAPI
  participant DB as PostgreSQL/pgvector
  User->>API: Upload authenticated PDF/TXT
  API->>API: Validate extension, MIME, size, ownership
  API->>Store: Store original under generated key
  API->>DB: Save metadata and queued job
  API->>Queue: Enqueue idempotent ingestion
  Queue->>AI: Extract, normalize, chunk, embed
  AI->>DB: Persist chunks and vectors
  AI->>DB: Mark document complete or failed
```

## Deployment boundaries

Local Compose currently defines PostgreSQL/pgvector and Redis. Container definitions exist for web, API, and AI service, but a full multi-container deployment and production hardening are pending. Use TLS, private service networking, managed secrets, durable backups, and private object storage before production.

# AI Knowledge Assistant

An enterprise-oriented RAG platform in its Phase 1 architecture and runnable-foundation milestone. The repository currently contains a responsive web shell, an API health endpoint, a protected Python chunk-preview endpoint, and the initial PostgreSQL/pgvector schema. Authentication, durable ingestion, embeddings, retrieval, chat, and production deployment are planned work—not implemented features.

## What exists today

- Next.js and React web shell with a live API health indicator.
- NestJS API with `GET /api/v1/health`.
- FastAPI service with `/health` and an internal, token-protected chunk preview.
- Initial PostgreSQL schema and Docker Compose definitions for PostgreSQL/pgvector and Redis.
- Architecture, data model, API contract, security boundaries, and delivery roadmap in [`docs/`](docs/).
- Focused API and web tests plus Python unit/API tests.

## Architecture

```mermaid
flowchart LR
  U[Browser] --> W[Next.js web]
  W -->|Public REST API| A[NestJS API]
  A -. planned internal calls .-> P[FastAPI AI service]
  A -. planned persistence .-> D[(PostgreSQL + pgvector)]
  A -. planned jobs/cache .-> R[(Redis / BullMQ)]
```

The browser must never call internal AI endpoints directly. The API owns identity, authorization, and user-facing resource access. Read [`docs/SYSTEM_ARCHITECTURE.md`](docs/SYSTEM_ARCHITECTURE.md) for boundaries and planned flows.

## Screenshots

No screenshots have been captured for this initial architecture preview.

## Requirements

- Node.js 22.22.2 or newer and npm.
- Python 3.12 for the AI service.
- Docker Desktop only if starting the local data services.

## Local development

1. Copy `.env.example` to `.env` and set `POSTGRES_PASSWORD` and a long random `INTERNAL_SERVICE_TOKEN`.
2. Install JavaScript dependencies: `npm install`.
3. Start the API and web shell: `npm run dev`.
4. In another terminal, create a Python environment, install `services/ai-service/requirements-dev.txt`, change directory to `services/ai-service`, and run `uvicorn app.main:app --reload --port 8000 --env-file ../../.env`.
5. Open `http://localhost:3000`. The indicator checks `http://localhost:4000/api/v1/health`.

The AI service is internal infrastructure; do not expose its internal endpoint publicly. The chunk preview is not a document ingestion or RAG implementation.

## Local data services

With Docker Desktop running, copy `.env.example` to `.env`, change the placeholder passwords, then run `docker compose up -d postgres redis`. The initial SQL migration is mounted into PostgreSQL's first-initialization directory; it runs only when the database volume is first created. Apply future migrations explicitly.

## Checks

- `npm test` — API and web tests.
- `npm run build` — API and web production builds.
- From `services/ai-service`: `pytest` (install `requirements-dev.txt` first).

Install Python dependencies in a virtual environment before running its tests. Docker Compose services have not been verified if Docker Desktop is unavailable. The Next.js config and NestJS bootstrap load the root `.env` when present; `API_PORT` configures the API. Next.js reads its web port from the process-level `PORT` variable (it cannot be set in `.env`); it defaults to 3000. Python's Uvicorn command explicitly loads the root `.env`.

## Environment variables

See [`.env.example`](.env.example). Do not commit `.env` or production credentials. Model/provider keys are intentionally empty. No LLM integration is active in this milestone.

## Documentation

- [Project overview](docs/PROJECT_OVERVIEW.md)
- [Requirements and acceptance criteria](docs/SOFTWARE_REQUIREMENTS_SPECIFICATION.md)
- [System architecture](docs/SYSTEM_ARCHITECTURE.md)
- [Database design](docs/DATABASE_DESIGN.md)
- [API contracts](docs/API_DOCUMENTATION.md)
- [Security boundaries](docs/SECURITY.md)
- [RAG pipeline](docs/RAG_PIPELINE.md)
- [Testing strategy](docs/TESTING_STRATEGY.md)
- [Deployment guide](docs/DEPLOYMENT_GUIDE.md)
- [User guide](docs/USER_GUIDE.md)
- [Operations runbook](docs/OPERATIONS_RUNBOOK.md)
- [Contributing](docs/CONTRIBUTING.md)
- [Changelog](docs/CHANGELOG.md)
- [Architecture decisions](docs/DECISIONS.md)
- [Roadmap and status](docs/ROADMAP.md)
- [Development guide](docs/DEVELOPMENT_GUIDE.md)

## Delivery status

Phase 1 is represented by the architecture and contract documents, repository structure, and initial schema. The web/API/AI health and chunk-preview foundation is runnable locally. This is not yet a complete AI knowledge assistant and must not be deployed as a production service.

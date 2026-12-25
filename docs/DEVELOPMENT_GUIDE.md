# Development guide

## Prerequisites

- Node.js 22 and npm
- Python 3.12
- Docker Desktop for PostgreSQL/pgvector and Redis

## Setup

1. Copy `.env.example` to `.env`; replace local secret placeholders.
2. Run `npm install`.
3. Run `npm run dev` to start the web app and API.
4. For the AI service, create and activate a virtual environment in `services/ai-service`, install `requirements-dev.txt`, then run `uvicorn app.main:app --reload --port 8000 --env-file ../../.env`.
5. Run `docker compose up -d postgres redis` if Docker is available.

## Commands

- `npm test`
- `npm run build`
- `npm run lint`
- `pytest` from `services/ai-service` after installing `requirements-dev.txt`
- `docker compose up -d postgres redis`

## Conventions

- Keep business logic out of controllers and UI presentation components.
- Add migrations for schema changes; do not edit an already-applied production migration.
- All user-resource queries must be scoped by authenticated ownership.
- Tests should cover introduced behavior and authorization boundaries.
- Update status documentation when functionality changes; do not mark planned flows complete prematurely.

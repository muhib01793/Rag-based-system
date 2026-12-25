# Deployment guide

## Local data services

1. Install Docker Desktop and start its daemon.
2. Copy `.env.example` to `.env`; replace the password and internal token with random local values.
3. Run `docker compose up -d postgres redis`.
4. Check `docker compose ps` and wait for both health checks.

The initial PostgreSQL SQL file runs only for an empty database volume. Do not use the development initialization mount as a production migration mechanism.

## Application processes

Install Node dependencies with `npm install`. Start web/API shells with `npm run dev`. Configure and run the Python virtual environment per the README. Container Dockerfiles are provided for individual services, but Compose does not yet orchestrate the application containers and they are not production-ready.

## Production status

Production deployment is not supported by this milestone. Before deployment, implement identity/authorization, durable ingestion, provider integration, production migration tooling, private object storage, secret-manager integration, TLS, observability, backups, resource limits, and security testing. Never expose the internal AI endpoint publicly.

# API contracts

The API is rooted at `/api/v1`. NestJS enables DTO validation globally; future public endpoints must be authenticated unless explicitly marked public.

## Implemented

| Method | Path | Purpose | Auth |
|---|---|---|---|
| GET | `/api/v1/health` | Liveness response `{ "status": "ok", "service": "api" }` | No |

The FastAPI service also exposes `/health` and the internal `POST /internal/v1/chunks/preview`. The preview request contains `text`, `chunk_size` (100–10000 words), and `chunk_overlap` (smaller than size); the route returns 503 until `INTERNAL_SERVICE_TOKEN` is configured and 401 for a missing or invalid token. This is an internal development endpoint, not a document processing API.

## Planned public endpoint groups

| Group | Planned operations |
|---|---|
| `/auth` | register, login, refresh, logout, request/reset password |
| `/users` | current profile, update profile, password change |
| `/documents` | upload, list/filter, details, retry, delete |
| `/collections` | create, list, rename, assign documents, delete |
| `/conversations` | create, list/search, rename, delete |
| `/chat/stream` | authenticated SSE chat request |
| `/usage` | user-scoped usage summary |

These are contracts to implement, not endpoints currently available.

## Target SSE event shape

`POST /api/v1/chat/stream` is planned to emit `event: delta` with a text fragment, `event: citation` with a retrieved chunk/document/page reference, `event: error` with a sanitized error, and `event: done` on completion. The server must stop work on client disconnect and must not emit fabricated citations. The exact JSON DTOs will be versioned with the implementation.

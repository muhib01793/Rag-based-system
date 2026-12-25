# User guide

## Current preview

The current web page is an architecture preview, not an authenticated user workspace. It displays the API health result and explains the product's design principles.

1. Start the NestJS API with `npm run dev:api` or the whole web/API pair with `npm run dev`.
2. Open `http://localhost:3000`.
3. The service indicator reports whether `GET /api/v1/health` responds. An unavailable indicator means the API is stopped, unreachable, or blocked by browser CORS.

The current preview does not support accounts, uploads, conversations, AI answers, or citations. Do not upload sensitive files to this foundation.

## Future user workflows

Registration, document upload, processing status, conversations, and source citations will be documented here after they exist and have been verified.

# RAG pipeline

## Current implementation

The AI service currently exposes health and an internal chunk-preview endpoint only. `chunk_text` collapses whitespace and splits on whitespace-delimited words with a configurable overlap. It does not parse files, preserve page numbers, create embeddings, retrieve vectors, or call an LLM. The preview route requires `INTERNAL_SERVICE_TOKEN`.

## Target ingestion flow

1. Validate uploaded file bytes, detected type, extension, size, and parser limits.
2. Save originals under server-generated private object-storage keys.
3. Enqueue an idempotent ingestion job; return without waiting for parsing.
4. Extract PDF/TXT text and page metadata; normalize text.
5. Chunk within configured limits, retaining source document and page metadata.
6. Generate vectors with the configured embedding provider/dimensions.
7. Persist chunks and vectors transactionally; update processing status.
8. Retry transient errors and surface sanitized terminal failures.

## Target query flow

1. Authenticate the user and verify conversation ownership in NestJS.
2. Embed the query using the matching embedding model.
3. Search a bounded candidate set with a mandatory user ownership filter.
4. Apply relevance threshold and construct context from selected passages only.
5. If no qualifying evidence remains, return: “I couldn't find sufficient information in your uploaded documents to answer this question.”
6. Stream the grounded answer and citations tied to actual retrieved chunk IDs.
7. Persist messages and citation metadata; stop work when the client disconnects.

## Guardrails

- Never retrieve across users, even if a document ID is provided by a client.
- Never send entire files to a model when selected chunks suffice.
- Do not fabricate citations or imply model knowledge came from uploaded sources.
- Embedding dimensions and model version must match for stored vectors and query vectors.
- Provider keys must be injected server-side and must not appear in logs or web bundles.

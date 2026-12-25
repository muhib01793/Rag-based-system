# Software requirements specification

## Purpose and current boundary

This specification captures the intended product requirements. It is not a claim that every requirement has shipped. Current code implements the initial service shells and architecture artifacts only.

## Functional requirements

- **FR-01 Identity:** users can register, log in, rotate refresh credentials, log out, and manage their profile.
- **FR-02 Authorization:** every user-owned document, collection, conversation, and message is scoped to the authenticated user.
- **FR-03 Documents:** users can upload supported PDF/TXT files, inspect processing status, search, organize, preview, retry failures, and delete.
- **FR-04 Ingestion:** accepted documents are stored outside the database, processed asynchronously, and converted into idempotent chunks and embeddings.
- **FR-05 Retrieval:** a question retrieves a bounded, relevant set of the current user's chunks only.
- **FR-06 Answers:** answers stream, persist, cite retrieved source chunks, and return the specified insufficient-evidence response when grounding fails.
- **FR-07 Operations:** service, queue, usage, and audit events are observable without exposing credentials or unnecessary document content.

## Non-functional requirements

- **Security:** validate input at service boundaries; hash passwords; protect sessions; isolate tenant data; validate uploads; minimize secret exposure.
- **Reliability:** ingestion is retryable and idempotent; interrupted streams do not corrupt persisted history.
- **Performance:** large ingestion work does not block upload requests; vector retrieval has a configurable limit.
- **Accessibility:** keyboard-operable controls, semantic landmarks, useful status announcements, and responsive layouts.
- **Maintainability:** explicit service boundaries, migrations, typed contracts, tests, and operational documentation.

## Core use case: ask about uploaded material

1. An authenticated user sends a question to a conversation they own.
2. The API verifies conversation ownership and forwards the query to the internal AI service.
3. Retrieval filters chunks by authenticated user and applies a configured result limit and threshold.
4. The model receives only selected context and the question.
5. The API streams answer events and actual source references, then persists the final message.
6. If no qualifying evidence exists, the system returns: “I couldn't find sufficient information in your uploaded documents to answer this question.”

## Acceptance criteria (target)

- Cross-user access to a document or conversation is denied, including indirect identifiers.
- Reprocessing the same source does not duplicate chunks.
- A citation resolves to a stored chunk belonging to a document the user owns.
- No-evidence answers contain no fabricated citations.
- Core flows have automated authorization, ingestion, retrieval, and stream tests.

The above are target acceptance criteria and are not yet satisfied by the current starter implementation.

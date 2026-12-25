# Project overview

## Product vision

AI Knowledge Assistant is intended to help teams find answers in their own documents, with answers grounded in retrievable source passages and clear citations.

## Scope

The long-term product scope includes secure accounts, document management, asynchronous extraction and embedding, isolated retrieval, cited conversational answers, and operational controls. The current delivery is Phase 1: architecture, contracts, a starter schema, and runnable service shells.

## Primary personas

- **Knowledge worker:** uploads trusted material and asks questions across it.
- **Workspace administrator:** manages access, retention, and usage.
- **Platform operator:** monitors ingestion and service health without seeing unnecessary user content.

## Product principles

1. Enforce ownership in the backend for every user-scoped resource.
2. Retrieve bounded, relevant passages rather than whole documents.
3. Cite only chunks actually retrieved for an answer.
4. Say when evidence is insufficient instead of inventing a source.
5. Keep provider credentials and internal service credentials out of the browser.

## Current status

The web shell, API health endpoint, internal Python health and chunk-preview routes, initial SQL schema, and local data-service composition are present. Authentication, files, background processing, embeddings, retrieval, chat, and account settings remain future work; see [ROADMAP.md](ROADMAP.md).

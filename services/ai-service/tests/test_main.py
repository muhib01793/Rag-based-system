from fastapi.testclient import TestClient
from pytest import MonkeyPatch

from app.main import app, chunk_text

client = TestClient(app)


def test_health_reports_ai_service() -> None:
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "ai-service"}


def test_chunking_normalizes_whitespace_and_applies_overlap() -> None:
    chunks = chunk_text(
        "one  two three four five six",
        chunk_size=4,
        chunk_overlap=1,
    )

    assert chunks == ["one two three four", "four five six"]


def test_chunk_endpoint_requires_configured_internal_token(
    monkeypatch: MonkeyPatch,
) -> None:
    monkeypatch.delenv("INTERNAL_SERVICE_TOKEN", raising=False)

    response = client.post(
        "/internal/v1/chunks/preview",
        json={"text": "words", "chunk_size": 100, "chunk_overlap": 10},
    )

    assert response.status_code == 503


def test_chunk_endpoint_rejects_overlap_at_least_chunk_size(
    monkeypatch: MonkeyPatch,
) -> None:
    monkeypatch.setenv("INTERNAL_SERVICE_TOKEN", "test-token")
    response = client.post(
        "/internal/v1/chunks/preview",
        json={"text": "words", "chunk_size": 100, "chunk_overlap": 100},
        headers={"X-Internal-Service-Token": "test-token"},
    )

    assert response.status_code == 422


def test_chunk_endpoint_returns_chunks_for_authenticated_request(
    monkeypatch: MonkeyPatch,
) -> None:
    monkeypatch.setenv("INTERNAL_SERVICE_TOKEN", "test-token")
    response = client.post(
        "/internal/v1/chunks/preview",
        json={"text": "one two three", "chunk_size": 100, "chunk_overlap": 10},
        headers={"X-Internal-Service-Token": "test-token"},
    )

    assert response.status_code == 200
    assert response.json() == {"chunks": ["one two three"]}

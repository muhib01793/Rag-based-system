import hmac
import os

from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(
    title="AI Knowledge Assistant — AI Service",
    version="0.1.0",
    description="Internal AI service foundation. Ingestion and RAG endpoints are not enabled yet.",
)


class ChunkRequest(BaseModel):
    text: str = Field(min_length=1, max_length=2_000_000)
    chunk_size: int = Field(default=900, ge=100, le=10_000)
    chunk_overlap: int = Field(default=120, ge=0, le=9_999)


class ChunkResponse(BaseModel):
    chunks: list[str]


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "ai-service"}


@app.post("/internal/v1/chunks/preview", response_model=ChunkResponse)
def preview_chunks(
    request: ChunkRequest,
    x_internal_service_token: str | None = Header(default=None),
) -> ChunkResponse:
    expected_token = os.getenv("INTERNAL_SERVICE_TOKEN")
    if not expected_token:
        raise HTTPException(
            status_code=503,
            detail="Internal service authentication is not configured",
        )
    if not hmac.compare_digest(x_internal_service_token or "", expected_token):
        raise HTTPException(status_code=401, detail="Invalid internal service token")
    if request.chunk_overlap >= request.chunk_size:
        raise HTTPException(
            status_code=422,
            detail="chunk_overlap must be smaller than chunk_size",
        )

    chunks = chunk_text(
        request.text,
        chunk_size=request.chunk_size,
        chunk_overlap=request.chunk_overlap,
    )
    return ChunkResponse(chunks=chunks)


def chunk_text(text: str, *, chunk_size: int, chunk_overlap: int) -> list[str]:
    normalized = " ".join(text.split())
    if not normalized:
        return []

    words = normalized.split(" ")
    step = chunk_size - chunk_overlap
    chunks: list[str] = []
    for start in range(0, len(words), step):
        chunk = " ".join(words[start : start + chunk_size])
        if chunk:
            chunks.append(chunk)
        if start + chunk_size >= len(words):
            break
    return chunks

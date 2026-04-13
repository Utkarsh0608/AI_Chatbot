import os
from typing import Any, Literal

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

load_dotenv()


class HistoryItem(BaseModel):
    type: Literal["question", "answer"] = Field(...)
    content: str = Field(..., min_length=1)


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1)
    history: list[HistoryItem] = Field(default_factory=list)
    model: str | None = None
    fallback_model: str | None = None


class ChatResponse(BaseModel):
    text: str
    model: str
    switched: bool = False


def _get_api_key() -> str:
    api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="Server is missing GEMINI_API_KEY (or GOOGLE_API_KEY) environment variable.",
        )
    return api_key


def _to_gemini_contents(history: list[HistoryItem], message: str) -> list[dict[str, Any]]:
    contents: list[dict[str, Any]] = []
    for item in history[-10:]:
        role = "user" if item.type == "question" else "model"
        contents.append({"role": role, "parts": [{"text": item.content}]})
    contents.append({"role": "user", "parts": [{"text": message}]})
    return contents


async def _generate_content(
    *,
    client: httpx.AsyncClient,
    api_key: str,
    model: str,
    contents: list[dict[str, Any]],
) -> tuple[int, dict[str, Any]]:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    resp = await client.post(url, params={"key": api_key}, json={"contents": contents})
    try:
        data = resp.json()
    except Exception:
        data = {"raw": resp.text}
    return resp.status_code, data


def _extract_text(data: dict[str, Any]) -> str | None:
    candidates = data.get("candidates")
    if not isinstance(candidates, list) or not candidates:
        return None
    content = candidates[0].get("content")
    if not isinstance(content, dict):
        return None
    parts = content.get("parts")
    if not isinstance(parts, list) or not parts:
        return None
    text = parts[0].get("text")
    return text if isinstance(text, str) and text.strip() else None


def _extract_error_message(data: dict[str, Any]) -> str | None:
    if not isinstance(data.get("error"), dict):
        return None
    message = data["error"].get("message")
    return message if isinstance(message, str) and message.strip() else None


def _is_model_not_found(status_code: int, data: dict[str, Any]) -> bool:
    if status_code == 404:
        return True
    message = ""
    if isinstance(data.get("error"), dict):
        message = str(data["error"].get("message") or "")
    return status_code in (400, 404) and (
        "not found" in message.lower()
        or "unsupported" in message.lower()
        or "does not exist" in message.lower()
        or "is not supported" in message.lower()
    )


app = FastAPI(title="Chatbot Backend", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/chat", response_model=ChatResponse)
async def chat(req: ChatRequest) -> ChatResponse:
    api_key = _get_api_key()
    model = req.model or "gemini-3-flash-preview"
    fallback_model = req.fallback_model or "gemini-3.1-pro-preview"
    contents = _to_gemini_contents(req.history, req.message)

    async with httpx.AsyncClient(timeout=60) as client:
        status, data = await _generate_content(
            client=client,
            api_key=api_key,
            model=model,
            contents=contents,
        )
        text = _extract_text(data)
        if status == 200 and text:
            return ChatResponse(text=text, model=model, switched=False)

        if _is_model_not_found(status, data) and fallback_model != model:
            fallback_status, fallback_data = await _generate_content(
                client=client,
                api_key=api_key,
                model=fallback_model,
                contents=contents,
            )
            fallback_text = _extract_text(fallback_data)
            if fallback_status == 200 and fallback_text:
                return ChatResponse(
                    text=fallback_text,
                    model=fallback_model,
                    switched=True,
                )
            raise HTTPException(
                status_code=502,
                detail={
                    "message": _extract_error_message(fallback_data) or "Fallback model failed.",
                    "primary": {"status": status, "response": data},
                    "fallback": {"status": fallback_status, "response": fallback_data},
                },
            )

        raise HTTPException(
            status_code=502,
            detail={
                "message": _extract_error_message(data) or "Gemini request failed.",
                "status": status,
                "response": data,
            },
        )

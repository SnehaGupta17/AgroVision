import logging
import os
import hashlib
import time
from google import genai
from google.genai import types
from google.genai.errors import APIError

logger = logging.getLogger(__name__)


class AIService:
    """
    Centralized service for handling all Gemini API interactions.
    Provides exception logging, unified configuration, and clear error wrapping.
    """
    _instance = None
    _current_key_idx = 0
    _cache = {}  # key: sha256 hash of prompt, value: (response_text, timestamp)
    _cache_ttl = 1800  # 30 minutes cache validity

    def __new__(cls, *args, **kwargs):
        if not cls._instance:
            cls._instance = super(AIService, cls).__new__(cls, *args, **kwargs)
            cls._instance._init_service()
        return cls._instance

    def _init_service(self) -> None:
        """
        Initializes key configuration and lazy clients dictionary.
        """
        self.api_keys = []
        for key_name in ["GEMINI_API_KEY1", "GEMINI_API_KEY2", "GEMINI_API_KEY3"]:
            val = os.getenv(key_name)
            if val and val.strip():
                self.api_keys.append((key_name, val.strip()))

        # Fallback to standard GEMINI_API_KEY if none of the above are set
        if not self.api_keys:
            val = os.getenv("GEMINI_API_KEY")
            if val and val.strip():
                self.api_keys.append(("GEMINI_API_KEY", val.strip()))

        if not self.api_keys:
            logger.error("No valid Gemini API keys found in the environment variables.")
            raise ValueError("No valid Gemini API keys found in the environment variables.")

        # Lazy dictionary for clients: only initialize client when key is actively used
        self.clients = {}
        self.model = os.getenv("LLM_MODEL", "gemini-2.5-flash")

    def get_client(self, idx: int):
        if idx not in self.clients:
            key_name, key_val = self.api_keys[idx]
            self.clients[idx] = genai.Client(api_key=key_val)
        return self.clients[idx]

    def generate(self, prompt: str) -> str:
        """
        Generates content for the given prompt using the Gemini API, with automatic API key rotation on quota exhaustion.

        Args:
            prompt (str): The prompt message text to send to the model.

        Returns:
            str: The generated text response.

        Raises:
            ValueError: If the prompt is empty or invalid.
            RuntimeError: If all API keys fail or a non-quota error is encountered.
        """
        if not prompt or not isinstance(prompt, str) or not prompt.strip():
            logger.error("Attempted to generate content with an empty or invalid prompt.")
            raise ValueError("Prompt must be a non-empty string.")

        # Check Cache
        prompt_hash = hashlib.sha256(prompt.strip().encode("utf-8")).hexdigest()
        now = time.time()
        if prompt_hash in self._cache:
            cached_text, timestamp = self._cache[prompt_hash]
            if now - timestamp < self._cache_ttl:
                logger.info("Serving response from local AI generation cache (Hit).")
                return cached_text
            else:
                del self._cache[prompt_hash]

        num_keys = len(self.api_keys)
        tried_indices = set()

        for _ in range(num_keys):
            idx = AIService._current_key_idx
            if idx in tried_indices:
                # Move to next index if already tried during this call
                AIService._current_key_idx = (idx + 1) % num_keys
                continue

            tried_indices.add(idx)
            key_name, _ = self.api_keys[idx]

            try:
                logger.info(
                    "Sending generation request to Gemini model '%s' (prompt size: %d characters) using active key %s (Index: %d)",
                    self.model,
                    len(prompt),
                    key_name,
                    idx
                )
                
                client = self.get_client(idx)
                response = client.models.generate_content(
                    model=self.model,
                    contents=prompt.strip()
                )

                if not response or not response.text:
                    logger.error("Gemini API returned an empty or null response text using key %s.", key_name)
                    raise RuntimeError("Empty response received from the AI model.")

                logger.info(
                    "Successfully received response from Gemini API using key %s (response size: %d characters)",
                    key_name,
                    len(response.text)
                )

                # Cache successful response
                self._cache[prompt_hash] = (response.text, time.time())
                return response.text

            except APIError as e:
                err_str = str(e).lower()
                is_quota = (
                    "resource_exhausted" in err_str
                    or "quota exceeded" in err_str
                    or "rate limit" in err_str
                    or "429" in err_str
                    or "503" in err_str
                    or "unavailable" in err_str
                    or "high demand" in err_str
                    or "temporary" in err_str
                )
                if is_quota:
                    logger.warning(
                        "Gemini API quota or transient error for key %s. Error: %s. Attempting key rotation...",
                        key_name,
                        e
                    )
                    # Rotate index immediately
                    AIService._current_key_idx = (idx + 1) % num_keys
                    continue
                
                logger.error("Gemini API Error occurred during content generation using key %s: %s", key_name, e, exc_info=True)
                raise RuntimeError(f"Gemini API request failed: {e.message or str(e)}") from e

            except Exception as e:
                err_str = str(e).lower()
                is_quota = (
                    "resource_exhausted" in err_str
                    or "quota exceeded" in err_str
                    or "rate limit" in err_str
                    or "429" in err_str
                    or "503" in err_str
                    or "unavailable" in err_str
                    or "high demand" in err_str
                    or "temporary" in err_str
                )
                if is_quota:
                    logger.warning(
                        "Gemini API unexpected quota or transient error for key %s. Error: %s. Attempting key rotation...",
                        key_name,
                        e
                    )
                    # Rotate index immediately
                    AIService._current_key_idx = (idx + 1) % num_keys
                    continue

                logger.error("Unexpected error during AI content generation using key %s: %s", key_name, e, exc_info=True)
                raise RuntimeError(f"AI content generation failed due to an unexpected error: {str(e)}") from e

        # If all keys failed because of quota exhaustion
        logger.error("All Gemini API keys have exhausted their quota.")
        raise RuntimeError("All Gemini API keys have exhausted their quota.")

    def generate_with_image(self, prompt: str, image_bytes: bytes, mime_type: str) -> str:
        """
        Generates content from a text prompt plus one image using Gemini vision.
        """
        if not prompt or not isinstance(prompt, str) or not prompt.strip():
            logger.error("Attempted to generate image content with an empty prompt.")
            raise ValueError("Prompt must be a non-empty string.")

        if not image_bytes:
            logger.error("Attempted to generate image content without image bytes.")
            raise ValueError("Image bytes are required.")

        num_keys = len(self.api_keys)
        tried_indices = set()

        for _ in range(num_keys):
            idx = AIService._current_key_idx
            if idx in tried_indices:
                AIService._current_key_idx = (idx + 1) % num_keys
                continue

            tried_indices.add(idx)
            key_name, _ = self.api_keys[idx]

            try:
                logger.info(
                    "Sending image generation request to Gemini model '%s' using active key %s (Index: %d)",
                    self.model,
                    key_name,
                    idx
                )

                client = self.get_client(idx)
                response = client.models.generate_content(
                    model=self.model,
                    contents=[
                        prompt.strip(),
                        types.Part.from_bytes(
                            data=image_bytes,
                            mime_type=mime_type
                        )
                    ]
                )

                if not response or not response.text:
                    raise RuntimeError("Empty response received from the AI model.")

                return response.text

            except APIError as e:
                err_str = str(e).lower()
                is_quota = (
                    "resource_exhausted" in err_str
                    or "quota exceeded" in err_str
                    or "rate limit" in err_str
                    or "429" in err_str
                    or "503" in err_str
                    or "unavailable" in err_str
                    or "high demand" in err_str
                    or "temporary" in err_str
                )
                if is_quota:
                    logger.warning(
                        "Gemini image request quota or transient error for key %s. Error: %s. Attempting key rotation...",
                        key_name,
                        e
                    )
                    AIService._current_key_idx = (idx + 1) % num_keys
                    continue

                logger.error("Gemini image request failed using key %s: %s", key_name, e, exc_info=True)
                raise RuntimeError(f"Gemini image request failed: {e.message or str(e)}") from e

            except Exception as e:
                err_str = str(e).lower()
                is_quota = (
                    "resource_exhausted" in err_str
                    or "quota exceeded" in err_str
                    or "rate limit" in err_str
                    or "429" in err_str
                    or "503" in err_str
                    or "unavailable" in err_str
                    or "high demand" in err_str
                    or "temporary" in err_str
                )
                if is_quota:
                    logger.warning(
                        "Gemini image request unexpected quota or transient error for key %s. Error: %s. Attempting key rotation...",
                        key_name,
                        e
                    )
                    AIService._current_key_idx = (idx + 1) % num_keys
                    continue

                logger.error("Unexpected image generation error using key %s: %s", key_name, e, exc_info=True)
                raise RuntimeError(f"AI image generation failed due to an unexpected error: {str(e)}") from e

        logger.error("All Gemini API keys have exhausted their quota.")
        raise RuntimeError("All Gemini API keys have exhausted their quota.")



import asyncio
from typing import Any, List, Dict, Optional, Union
from crewai.llms.base_llm import BaseLLM


class CentralizedAIServiceLLM(BaseLLM):
    """
    Custom CrewAI LLM wrapper that routes all generation requests through the centralized AIService.
    """
    llm_type: str = "centralized_ai_service"
    model: str = "gemini-2.5-flash"

    def call(
        self,
        messages: Union[str, List[Dict[str, Any]]],
        tools: Optional[List[Dict[str, Any]]] = None,
        callbacks: Optional[List[Any]] = None,
        available_functions: Optional[Dict[str, Any]] = None,
        from_task: Optional[Any] = None,
        from_agent: Optional[Any] = None,
        response_model: Optional[Any] = None,
    ) -> str:
        # Convert messages to a single string prompt
        if isinstance(messages, str):
            prompt = messages
        elif isinstance(messages, list):
            prompt_parts = []
            for msg in messages:
                role = msg.get("role", "user")
                content = msg.get("content", "")
                if content:
                    prompt_parts.append(f"{role.capitalize()}: {content}")
            prompt = "\n\n".join(prompt_parts)
        else:
            prompt = str(messages)
            
        # Invoke the centralized AIService
        ai_service = AIService()
        return ai_service.generate(prompt)

    async def acall(
        self,
        messages: Union[str, List[Dict[str, Any]]],
        tools: Optional[List[Dict[str, Any]]] = None,
        callbacks: Optional[List[Any]] = None,
        available_functions: Optional[Dict[str, Any]] = None,
        from_task: Optional[Any] = None,
        from_agent: Optional[Any] = None,
        response_model: Optional[Any] = None,
    ) -> str:
        # Route async calls to sync call in an executor thread to prevent blocking the event loop
        loop = asyncio.get_running_loop()
        return await loop.run_in_executor(
            None,
            lambda: self.call(
                messages=messages,
                tools=tools,
                callbacks=callbacks,
                available_functions=available_functions,
                from_task=from_task,
                from_agent=from_agent,
                response_model=response_model,
            )
        )

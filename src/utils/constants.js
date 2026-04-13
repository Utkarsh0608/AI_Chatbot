/**
 * Default Gemini model settings
 */
export const MODELS = {
  PRIMARY: "gemini-3-flash-preview",
  FALLBACK: "gemini-3.1-pro-preview",
};

/**
 * Chat configuration
 */
export const CHAT_CONFIG = {
  MAX_HISTORY_LENGTH: 10,
  SCROLL_BEHAVIOR: "smooth",
};

/**
 * Error messages
 */
export const ERROR_MESSAGES = {
  API_ERROR: "❌ API Error: ",
  ALL_MODELS_FAILED: "❌ All models failed. Error: ",
  FALLBACK_SUCCESS: "Successfully switched to fallback model.",
  GENERIC_ERROR:
    "❌ Sorry, I encountered an error. Please check your API key and connection.",
};

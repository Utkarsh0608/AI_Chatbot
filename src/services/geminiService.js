import axios from "axios";

const normalizeBaseUrl = (baseUrl) => {
  if (!baseUrl) return "";
  return baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
};

export const sendChatMessage = async ({
  message,
  history = [],
  model,
  fallbackModel,
}) => {
  const baseUrl = normalizeBaseUrl(import.meta.env.VITE_BACKEND_URL);
  const url = `${baseUrl}/api/chat`;

  const { data } = await axios.post(url, {
    message,
    history,
    model,
    fallback_model: fallbackModel,
  });

  return data;
};

import { useState, useCallback } from "react";
import { sendChatMessage } from "../services/geminiService";
import { MODELS, ERROR_MESSAGES } from "../utils/constants";
import { addMessageToHistory, clearChatHistory } from "../utils/chatHelpers";

export const useChat = () => {
  const [chatHistory, setChatHistory] = useState([]);
  const [question, setQuestion] = useState("");
  const [generatingAnswer, setGeneratingAnswer] = useState(false);
  const [error, setError] = useState("");
  const [currentModel, setCurrentModel] = useState(MODELS.PRIMARY);

  const generateAnswer = useCallback(
    async (question) => {
      if (!question.trim()) return;

      setGeneratingAnswer(true);
      setError("");

      const historyForRequest = addMessageToHistory(
        chatHistory,
        "question",
        question
      );
      setChatHistory(historyForRequest);

      try {
        const result = await sendChatMessage({
          message: question,
          history: chatHistory,
          model: currentModel,
          fallbackModel: MODELS.FALLBACK,
        });

        setChatHistory((prev) => addMessageToHistory(prev, "answer", result.text));
        if (result.model && result.model !== currentModel) {
          setCurrentModel(result.model);
        }
        if (result.switched) {
          setError(ERROR_MESSAGES.FALLBACK_SUCCESS);
        }
      } catch (err) {
        const errorMsg =
          err?.response?.data?.detail?.message || err?.message || "Unknown error";
        setError(ERROR_MESSAGES.API_ERROR + errorMsg);
        setChatHistory((prev) =>
          addMessageToHistory(prev, "answer", ERROR_MESSAGES.GENERIC_ERROR)
        );
      } finally {
        setGeneratingAnswer(false);
      }
    },
    [chatHistory, currentModel]
  );

  const handleClearChat = useCallback(() => {
    setChatHistory(clearChatHistory());
    setCurrentModel(MODELS.PRIMARY);
    setError("");
  }, []);

  return {
    chatHistory,
    question,
    setQuestion,
    generatingAnswer,
    error,
    currentModel,
    generateAnswer,
    clearChat: handleClearChat,
  };
};

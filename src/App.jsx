import { useRef, useEffect } from "react";
import "./App.css";
import { useChat } from "./hooks/useChat";
import { ChatHeader } from "./components/ChatHeader";
import { ErrorAlert } from "./components/ErrorAlert";
import { ChatContainer } from "./components/ChatContainer";
import { ChatInput } from "./components/ChatInput";
import { CHAT_CONFIG } from "./utils/constants";

function App() {
  const chatContainerRef = useRef(null);
  const {
    chatHistory,
    question,
    setQuestion,
    generatingAnswer,
    error,
    generateAnswer,
    clearChat,
  } = useChat();

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: CHAT_CONFIG.SCROLL_BEHAVIOR,
      });
    }
  }, [chatHistory, generatingAnswer]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    const currentQuestion = question;
    setQuestion("");
    generateAnswer(currentQuestion);
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col">
      <div className="max-w-4xl w-full mx-auto flex flex-col h-full p-3 md:p-6">
        {/* Header */}
        <ChatHeader
          chatHistoryLength={chatHistory.length}
          onClearChat={clearChat}
        />

        {/* Error Message */}
        <ErrorAlert error={error} />

        {/* Chat Container */}
        <ChatContainer
          ref={chatContainerRef}
          chatHistory={chatHistory}
          isGenerating={generatingAnswer}
        />

        {/* Input Form */}
        <ChatInput
          value={question}
          onChange={setQuestion}
          onSubmit={handleFormSubmit}
          isLoading={generatingAnswer}
        />

        {/* Footer */}
        <footer className="py-3 text-center text-xs text-gray-400">
          Powered by Gemini AI • React & Tailwind CSS
        </footer>
      </div>
    </div>
  );
}

export default App;

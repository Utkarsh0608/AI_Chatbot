import PropTypes from "prop-types";
import { forwardRef } from "react";
import ReactMarkdown from "react-markdown";

export const ChatContainer = forwardRef(
  ({ chatHistory, isGenerating }, ref) => {
    return (
      <div
        ref={ref}
        className="flex-1 overflow-y-auto mb-4 rounded-2xl bg-white/80 backdrop-blur-sm shadow-xl p-4 md:p-6 border border-white/20"
      >
        {chatHistory.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-6">
            {chatHistory.map((chat, index) => (
              <ChatMessage
                key={index}
                type={chat.type}
                content={chat.content}
              />
            ))}
            {isGenerating && <GeneratingIndicator />}
          </div>
        )}
      </div>
    );
  }
);

ChatContainer.displayName = "ChatContainer";

function ChatMessage({ type, content }) {
  return (
    <div
      className={`flex ${
        type === "question" ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[85%] md:max-w-[75%] px-4 py-3 rounded-2xl shadow-sm ${
          type === "question"
            ? "bg-blue-600 text-white rounded-tr-none"
            : "bg-gray-100 text-gray-800 rounded-tl-none border border-gray-200"
        }`}
      >
        {type === "question" ? (
          <p className="text-sm md:text-base">{content}</p>
        ) : (
          <ReactMarkdown className="prose prose-sm max-w-none text-gray-800">
            {content}
          </ReactMarkdown>
        )}
      </div>
    </div>
  );
}

ChatContainer.propTypes = {
  chatHistory: PropTypes.arrayOf(
    PropTypes.shape({
      type: PropTypes.string.isRequired,
      content: PropTypes.string.isRequired,
    })
  ).isRequired,
  isGenerating: PropTypes.bool.isRequired,
};

ChatMessage.propTypes = {
  type: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
};

function EmptyState() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 animate-bounce">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-gray-800">
          Welcome to Gemini AI
        </h3>
        <p className="text-gray-500 mt-2 max-w-sm">
          Start a conversation! Ask me about coding, science, history, or
          anything else.
        </p>
      </div>
    </div>
  );
}

function GeneratingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="max-w-[85%] md:max-w-[75%] px-4 py-3 rounded-2xl shadow-sm bg-gray-100 text-gray-800 rounded-tl-none border border-gray-200">
        <div className="flex gap-2">
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
        </div>
      </div>
    </div>
  );
}

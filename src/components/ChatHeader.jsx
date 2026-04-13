import PropTypes from "prop-types";

export function ChatHeader({ chatHistoryLength, onClearChat }) {
  return (
    <header className="flex justify-between items-center py-4 mb-2">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg">
          <span className="text-xl font-bold">AI</span>
        </div>
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
          Gemini Chat
        </h1>
      </div>
      {chatHistoryLength > 0 && (
        <button
          onClick={onClearChat}
          className="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
          Clear Chat
        </button>
      )}
    </header>
  );
}

ChatHeader.propTypes = {
  chatHistoryLength: PropTypes.number.isRequired,
  onClearChat: PropTypes.func.isRequired,
};

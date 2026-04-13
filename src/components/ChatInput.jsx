import PropTypes from "prop-types";

export function ChatInput({ value, onChange, onSubmit, isLoading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(e);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 md:gap-3">
      <input
        name="message"
        className="flex-1 px-4 md:px-6 py-3 rounded-full bg-white/90 border border-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-gray-800 placeholder-gray-400 transition-all"
        placeholder="Ask me anything..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={isLoading}
      ></input>
      <button
        type="submit"
        disabled={isLoading || !value.trim()}
        className="px-4 md:px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-medium hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 whitespace-nowrap"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5.951-1.429a1 1 0 00.725-.725l5.951 1.429a1 1 0 001.169-1.409l-7-14z" />
        </svg>
        <span className="hidden md:inline">Send</span>
      </button>
    </form>
  );
}

ChatInput.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
};

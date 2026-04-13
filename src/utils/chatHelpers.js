/**
 * Format chat history for display
 * @param {array} history - Raw chat history
 * @returns {array} Formatted chat history
 */
export const formatChatHistory = (history) => {
  return history
    .filter(item => item.type && item.content)
    .map((item, index) => ({
      ...item,
      id: index,
    }));
};

/**
 * Add message to chat history
 * @param {array} currentHistory - Current chat history
 * @param {string} type - Message type ('question' or 'answer')
 * @param {string} content - Message content
 * @returns {array} Updated history
 */
export const addMessageToHistory = (currentHistory, type, content) => {
  return [...currentHistory, { type, content }];
};

/**
 * Clear chat history
 * @returns {array} Empty array
 */
export const clearChatHistory = () => {
  return [];
};

/**
 * Check if API key is valid
 * @param {string} apiKey - API key to validate
 * @returns {boolean} True if valid
 */
export const isValidApiKey = (apiKey) => {
  return !!(apiKey && apiKey.trim().length > 0);
};

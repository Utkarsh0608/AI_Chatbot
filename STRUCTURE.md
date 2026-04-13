# 📁 Project Structure & Customization Guide

## Complete Project Architecture

```
chat-ai-main/
├── src/
│   ├── components/                    # Reusable UI components
│   │   ├── ChatHeader.jsx            # Header with branding & clear btn
│   │   ├── ChatContainer.jsx         # Main conversation display
│   │   ├── ChatInput.jsx             # Message input form
│   │   └── ErrorAlert.jsx            # Error notification display
│   │
│   ├── services/                      # External service integration
│   │   └── geminiService.js          # Google Gemini AI functions
│   │
│   ├── hooks/                         # Custom React hooks
│   │   └── useChat.js                # Main chat logic & state
│   │
│   ├── utils/                         # Shared utilities
│   │   ├── constants.js              # Models, config, error messages
│   │   └── chatHelpers.js            # Helper functions
│   │
│   ├── assets/                        # Static assets
│   ├── App.jsx                        # Root component (clean & simple)
│   ├── main.jsx                       # React entry point
│   ├── App.css                        # App specific styles
│   └── index.css                      # Global styles
│
├── public/                            # Static files
├── package.json                       # Dependencies & scripts
├── vite.config.js                     # Vite configuration
├── tailwind.config.js                 # Tailwind CSS config
├── postcss.config.js                  # PostCSS config
├── .env                               # Environment variables (git-ignored)
├── .env.example                       # Example env template
├── .gitignore                         # Git ignore rules
├── index.html                         # HTML entry point
├── README.md                          # Main documentation
├── GITHUB_PUSH_GUIDE.md              # GitHub setup instructions
└── STRUCTURE.md                       # This file
```

## 🏗️ Architecture Overview

### Modular Design Philosophy

The project follows a **feature-first modular architecture** where:
- **Components** handle UI rendering
- **Services** handle business logic (API calls, AI integration)
- **Hooks** manage state and side effects
- **Utils** provide helper functions and constants

This makes it easy to:
- ✅ Add new features without affecting existing code
- ✅ Test individual modules in isolation
- ✅ Reuse components and logic across the app
- ✅ Maintain and update specific features

## 🧩 Component Details

### ChatHeader.jsx
**Purpose**: Renders the application header

**Props**:
- `chatHistoryLength: number` - Length of chat to show/hide clear button
- `onClearChat: function` - Callback when user clicks clear

**Usage**:
```jsx
<ChatHeader 
  chatHistoryLength={chatHistory.length}
  onClearChat={handleClear}
/>
```

---

### ChatContainer.jsx
**Purpose**: Displays chat messages and loading state

**Props**:
- `chatHistory: array` - Array of message objects `{type, content}`
- `isGenerating: boolean` - Show loading indicator
- `ref: React.Ref` - For auto-scrolling

**Usage**:
```jsx
<ChatContainer
  ref={chatRef}
  chatHistory={messages}
  isGenerating={loading}
/>
```

---

### ChatInput.jsx
**Purpose**: Message input form with send button

**Props**:
- `value: string` - Current input text
- `onChange: function` - Update input value
- `onSubmit: function` - Handle form submission
- `isLoading: boolean` - Disable input while processing

**Usage**:
```jsx
<ChatInput
  value={message}
  onChange={setMessage}
  onSubmit={handleSubmit}
  isLoading={isLoading}
/>
```

---

### ErrorAlert.jsx
**Purpose**: Display error messages conditionally

**Props**:
- `error: string|null` - Error message to display

**Usage**:
```jsx
<ErrorAlert error={errorMessage} />
```

---

## 🔧 Services Overview

### geminiService.js
**Purpose**: All Gemini AI API integration

**Key Functions**:

1. `initializeGeminiAI(apiKey)`
   - Initializes Gemini AI client
   - Throws error if API key missing

2. `getModel(genAI, modelName)`
   - Gets a specific AI model
   - Returns model instance

3. `startChatSession(model, chatHistory)`
   - Creates a new chat session
   - Formats previous history

4. `sendChatMessage(chatSession, message)`
   - Sends user message to AI
   - Returns AI response text

5. `sendMessageWithFallback(genAI, primary, fallback, message)`
   - Tries primary model first
   - Falls back to secondary if primary fails
   - Useful for handling API limitations

---

## ⚙️ Hooks Overview

### useChat(apiKey)
**Purpose**: Central state management for all chat functionality

**Returns**:
```javascript
{
  chatHistory,      // Array of messages
  question,         // Current input value
  setQuestion,      // Update input
  generatingAnswer, // Loading state
  error,           // Error message
  currentModel,    // Active AI model
  generateAnswer,  // Send message function
  clearChat        // Clear history function
}
```

**Features**:
- Initializes AI on mount
- Manages chat sessions
- Handles errors and fallbacks
- Auto-initializes chat when needed

---

## 🛠️ Utilities Overview

### constants.js
**Contains**:
- `MODELS` - AI model names
- `CHAT_CONFIG` - Behavior settings
- `ERROR_MESSAGES` - User-facing error texts

**Quick Config Example**:
```javascript
// Change models
export const MODELS = {
  PRIMARY: "gemini-1.5-pro",
  FALLBACK: "gemini-1.5-flash",
};

// Adjust settings
export const CHAT_CONFIG = {
  MAX_HISTORY_LENGTH: 20,
  SCROLL_BEHAVIOR: "smooth",
};
```

---

### chatHelpers.js
**Utility Functions**:

1. `formatChatHistory(history)` - Prepare history for display
2. `addMessageToHistory(history, type, content)` - Add message safely
3. `clearChatHistory()` - Reset conversation
4. `isValidApiKey(apiKey)` - Validate API key format

---

## 🎨 Customization Examples

### Example 1: Add a New Feature Module

**Create `src/services/translationService.js`**:
```javascript
export const translateText = async (text, targetLanguage) => {
  // Your translation logic
  return translatedText;
};
```

**Use in component**:
```javascript
import { translateText } from '../services/translationService';

const translated = await translateText(message, 'es');
```

---

### Example 2: Create a New Component

**Create `src/components/ChatStats.jsx`**:
```jsx
export function ChatStats({ messageCount, sessionDuration }) {
  return (
    <div className="p-4 bg-blue-50 rounded-lg">
      <p>Messages: {messageCount}</p>
      <p>Duration: {sessionDuration}s</p>
    </div>
  );
}
```

**Use in App.jsx**:
```jsx
import { ChatStats } from './components/ChatStats';

// In return JSX:
<ChatStats 
  messageCount={chatHistory.length}
  sessionDuration={120}
/>
```

---

### Example 3: Custom Hook for Analytics

**Create `src/hooks/useAnalytics.js`**:
```javascript
export const useAnalytics = () => {
  const [stats, setStats] = useState({
    totalMessages: 0,
    totalTime: 0,
  });

  const trackMessage = useCallback(() => {
    setStats(prev => ({
      ...prev,
      totalMessages: prev.totalMessages + 1,
    }));
  }, []);

  return { stats, trackMessage };
};
```

---

### Example 4: Add Custom Styling

**Update `src/App.css`**:
```css
.custom-message-bubble {
  @apply px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 text-white;
}

.custom-input {
  @apply focus:ring-2 focus:ring-indigo-400 transition-all;
}
```

---

## 📊 Data Flow Diagram

```
User Input (ChatInput)
        ↓
useChat Hook (manages state)
        ↓
generateAnswer() function
        ↓
geminiService.js (sends to API)
        ↓
Google Gemini API
        ↓
Response → chatHistory (state update)
        ↓
ChatContainer (displays message)
```

---

## 🔄 Adding New AI Models

**Step 1**: Update `constants.js`
```javascript
export const MODELS = {
  PRIMARY: "new-model-name",
  FALLBACK: "fallback-model",
};
```

**Step 2**: The rest works automatically!

The `useChat` hook and `geminiService` are designed to work with any Gemini model.

---

## 🚀 Performance Tips

1. **Memoize Components**:
   ```jsx
   export const ChatMessage = React.memo(({ content }) => (
     <div>{content}</div>
   ));
   ```

2. **Use useCallback for handlers**:
   ```jsx
   const handleSubmit = useCallback((e) => {
     // handle submit
   }, [dependencies]);
   ```

3. **Lazy load heavy components**:
   ```jsx
   const HeavyComponent = React.lazy(() => import('./Heavy'));
   ```

---

## 🧪 Testing the Modular Structure

Each module can be tested independently:

```javascript
// Test geminiService.js
import { getModel } from '../services/geminiService';

describe('geminiService', () => {
  test('getModel returns valid model', () => {
    const model = getModel(genAI, 'gemini-1.5-flash');
    expect(model).toBeDefined();
  });
});
```

---

## 📚 Next Steps

1. ✅ Understand the modular structure
2. ✅ Add your features following the patterns
3. ✅ Push to GitHub: See `GITHUB_PUSH_GUIDE.md`
4. ✅ Share and collaborate!

Happy coding! 🎉

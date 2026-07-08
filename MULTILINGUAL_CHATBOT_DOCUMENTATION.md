# Multilingual AI Chatbot Implementation Documentation

## Overview
This document describes the implementation of the multilingual AI chatbot system in AgroVision, supporting English, Hindi, and Kannada languages with voice input capabilities.

---

## Architecture

### Frontend
- **Framework**: React 18+
- **Location**: `agrovision-frontend/src/pages/AIChatbot.jsx`
- **Routing**: `/ai-chatbot` (Protected Route)

### Backend
- **Framework**: Node.js + Express
- **Location**: `agrovision-backend/controllers/chat.controller.js`
- **Route**: `POST /api/chat`
- **AI Service**: Google Gemini 2.5 Flash/Pro

---

## Libraries & Dependencies

### Frontend Dependencies

#### Core Libraries
```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^7.9.6"
}
```

#### UI & Animation
```json
{
  "framer-motion": "^12.23.24",      // Smooth animations and transitions
  "lucide-react": "^0.555.0"         // Icon library (Mic, Send, Sparkles, etc.)
}
```

#### Markdown Rendering
```json
{
  "react-markdown": "^10.1.0",       // Renders AI responses with markdown formatting
  "remark-gfm": "^4.0.1"             // GitHub Flavored Markdown support (tables, strikethrough, etc.)
}
```

#### HTTP Client
```json
{
  "axios": "^1.13.2"                 // API requests to backend
}
```

#### Styling
```json
{
  "tailwindcss": "^3.4.18",          // Utility-first CSS framework
  "@tailwindcss/typography": "^0.5.19" // Beautiful typography for markdown
}
```

### Backend Dependencies

#### Core
```json
{
  "express": "^4.x.x",               // Web framework
  "dotenv": "^17.2.3",               // Environment variables
  "axios": "^1.x.x"                  // HTTP client for Gemini API
}
```

#### AI Service
- **Google Gemini API**
  - Model: `gemini-2.5-flash` (primary)
  - Model: `gemini-2.5-pro` (fallback)
  - Endpoint: `https://generativelanguage.googleapis.com/v1beta/models`

---

## Implementation Details

### 1. Multilingual System Design

#### Translation Approach
**No i18n library used** - Implemented lightweight translation objects for better control and smaller bundle size.

#### Translation Structure
```javascript
const TRANSLATIONS = {
  en: { /* English translations */ },
  hi: { /* Hindi translations */ },
  kn: { /* Kannada translations */ }
};
```

#### Translation Keys
```javascript
{
  title: "AI Farm Assistant",
  subtitle: "Ask me anything about farming...",
  placeholder: "Type your question here...",
  send: "Send",
  listening: "Listening...",
  tapToSpeak: "Tap to speak",
  suggestions: "Quick Questions:",
  selectLanguage: "Select Language",
  userLabel: "You",
  botLabel: "AI Assistant"
}
```

#### Language-Specific Fonts
```html
<!-- In index.html -->
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans+Kannada:wght@400;500;600;700&display=swap" rel="stylesheet">
```

```javascript
// Dynamic font assignment
fontFamily: language === 'kn' 
  ? 'Noto Sans Kannada, sans-serif' 
  : language === 'hi' 
  ? 'Noto Sans Devanagari, sans-serif' 
  : 'system-ui, -apple-system, sans-serif'
```

---

### 2. Voice Recognition Implementation

#### Browser API Used
**Web Speech API** - Native browser speech recognition (no external library)

#### Language Codes Mapping
```javascript
const LANGUAGE_CODES = {
  en: 'en-IN',  // English (India)
  hi: 'hi-IN',  // Hindi (India)
  kn: 'kn-IN'   // Kannada (India)
};
```

#### Implementation
```javascript
useEffect(() => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognitionRef.current = new SpeechRecognition();
  recognitionRef.current.continuous = false;
  recognitionRef.current.interimResults = false;

  recognitionRef.current.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    setInputMessage(transcript);
  };
}, []);

const handleVoiceInput = () => {
  recognitionRef.current.lang = LANGUAGE_CODES[language]; // Set language
  recognitionRef.current.start();
};
```

#### Features
- ✅ Language-specific recognition (en-IN, hi-IN, kn-IN)
- ✅ Visual feedback (microphone icon changes, pulse animation)
- ✅ Auto-stops after speech detection
- ✅ Error handling

---

### 3. Chat UI Components

#### Message Structure
```javascript
{
  type: 'user' | 'bot',
  content: string,
  timestamp: ISO8601 string
}
```

#### User Message Rendering
```jsx
<div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
  <p className="text-[15px] leading-[1.8]">{message.content}</p>
</div>
```

#### Bot Message Rendering (with Markdown)
```jsx
<div className="prose prose-sm dark:prose-invert">
  <ReactMarkdown remarkPlugins={[remarkGfm]}>
    {message.content}
  </ReactMarkdown>
</div>
```

#### Markdown Features Supported
- **Bold**: `**text**` → **text**
- **Italic**: `*text*` → *text*
- **Lists**: `* item` → • item
- **Numbered Lists**: `1. item`
- **Code**: `` `code` `` → `code`
- **Headings**: `## Heading`
- **Line Breaks**: Preserved

---

### 4. Scrolling Implementation

#### Custom Scrollbar Styling
```css
/* In index.css */
.chat-scrollbar::-webkit-scrollbar {
  width: 8px;
}

.chat-scrollbar::-webkit-scrollbar-thumb {
  @apply bg-emerald-500 rounded-full;
}

.chat-scrollbar::-webkit-scrollbar-track {
  @apply bg-slate-200 dark:bg-slate-700 rounded-full;
}
```

#### Scroll Container
```jsx
<div 
  className="chat-scrollbar h-[550px] overflow-y-scroll"
  style={{ scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch' }}
  onWheel={(e) => e.stopPropagation()}
>
  {/* Messages */}
</div>
```

#### Auto-scroll to Bottom
```javascript
const messagesEndRef = useRef(null);

useEffect(() => {
  messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
}, [messages]);
```

---

### 5. Backend API Implementation

#### Endpoint
```
POST /api/chat
Content-Type: application/json
```

#### Request Body
```json
{
  "message": "How do I identify tomato leaf blight?",
  "language": "en"
}
```

#### Response
```json
{
  "success": true,
  "reply": "Identifying tomato leaf blight...",
  "language": "en"
}
```

#### Controller Logic
```javascript
// controllers/chat.controller.js
exports.chat = async (req, res) => {
  const { message, language = 'en' } = req.body;
  
  const languageNames = {
    en: 'English',
    hi: 'Hindi',
    kn: 'Kannada'
  };

  const systemPrompt = `You are an expert agricultural assistant.
Respond in ${languageNames[language]} language.
Provide practical advice about:
- Crop cultivation and management
- Soil health and fertilizers
- Pest and disease control
- Government schemes and subsidies
- Weather and irrigation
- Modern farming techniques`;

  const aiResponse = await generateAIResponse(systemPrompt + message);
  res.json({ success: true, reply: aiResponse, language });
};
```

#### Gemini Service Integration
```javascript
// services/gemini.service.js
async function generateAIResponse(prompt, modelName = FLASH_MODEL, imageData = null, retryCount = 0, maxRetries = 3) {
  try {
    const response = await axios.post(
      `${BASE_URL}/${modelName}:generateContent?key=${GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 4096,
        }
      }
    );
    return response.data.candidates[0].content.parts[0].text;
  } catch (error) {
    if (error.response?.status === 503 && retryCount < maxRetries) {
      // Retry logic with exponential backoff
      const delay = Math.pow(2, retryCount) * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
      
      // Switch to Pro model on second retry
      const nextModel = retryCount === 1 ? PRO_MODEL : modelName;
      return generateAIResponse(prompt, nextModel, imageData, retryCount + 1, maxRetries);
    }
    throw error;
  }
}
```

---

### 6. Suggestion Chips

#### Language-Specific Suggestions
```javascript
const SUGGESTIONS = {
  en: [
    "What's the best fertilizer for wheat?",
    "How do I identify tomato leaf blight?",
    "Which government schemes can I apply for?",
    "What crops grow well in monsoon?"
  ],
  hi: [
    "गेहूं के लिए सबसे अच्छा उर्वरक क्या है?",
    // ... more Hindi questions
  ],
  kn: [
    "ಗೋಧಿಗೆ ಉತ್ತಮ ರಸಗೊಬ್ಬರ ಯಾವುದು?",
    // ... more Kannada questions
  ]
};
```

#### Rendering
```jsx
{SUGGESTIONS[language].map((suggestion, idx) => (
  <button
    key={idx}
    onClick={() => handleSuggestionClick(suggestion)}
    className="px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 
               text-emerald-700 dark:text-emerald-300 rounded-full"
  >
    {suggestion}
  </button>
))}
```

---

### 7. Dark Mode Support

#### Theme Context
Uses existing `ThemeContext` from the app.

#### Dark Mode Classes
```jsx
className="bg-white dark:bg-slate-800"
className="text-slate-800 dark:text-slate-100"
className="bg-gradient-to-br from-green-50 dark:from-slate-900"
```

#### Markdown Dark Mode
```jsx
className="prose prose-sm dark:prose-invert
  prose-headings:text-slate-800 dark:prose-headings:text-slate-100
  prose-p:text-slate-700 dark:prose-p:text-slate-200"
```

---

### 8. Error Handling

#### Frontend Error Messages (Multilingual)
```javascript
const errorMessage = {
  type: 'bot',
  content: language === 'en' 
    ? 'Sorry, I encountered an error. Please try again.' 
    : language === 'hi'
    ? 'क्षमा करें, मुझे एक त्रुटि का सामना करना पड़ा। कृपया पुन: प्रयास करें।'
    : 'ಕ್ಷಮಿಸಿ, ನಾನು ದೋಷವನ್ನು ಎದುರಿಸಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  timestamp: new Date().toISOString()
};
```

#### Backend Error Handling
```javascript
try {
  const aiResponse = await generateAIResponse(fullPrompt);
  res.json({ success: true, reply: aiResponse, language });
} catch (error) {
  console.error("Chat error:", error);
  res.status(500).json({ 
    success: false, 
    error: "Failed to generate response. Please try again." 
  });
}
```

#### Gemini API Retry Logic
- **3 retry attempts** with exponential backoff
- **Delays**: 1s → 2s → 4s
- **Model fallback**: Flash → Pro on 2nd retry
- **503 error handling**: Automatic retry for OVERLOADED errors

---

## Key Features

### ✅ Implemented Features

1. **Multilingual Support**
   - English, Hindi, Kannada UI translations
   - Language-specific fonts (Noto Sans)
   - AI responses in selected language

2. **Voice Input**
   - Web Speech API integration
   - Language-specific recognition
   - Visual feedback and animations

3. **Markdown Rendering**
   - Bold, italic, lists, code blocks
   - Typography optimization
   - Dark mode support

4. **Beautiful UI**
   - Custom scrollbar design
   - Smooth animations (Framer Motion)
   - Responsive design
   - Dark theme compatible

5. **Smart Features**
   - Suggestion chips
   - Auto-scroll to latest message
   - Loading indicators
   - Error handling

---

## Configuration

### Environment Variables

#### Frontend (`.env`)
```env
VITE_API_URL="http://localhost:3000/api"
```

#### Backend (`.env`)
```env
PORT=3000
GEMINI_API_KEY=your_gemini_api_key_here
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

---

## File Structure

```
agrovision-frontend/
├── src/
│   ├── pages/
│   │   ├── AIChatbot.jsx              # Main chatbot component
│   │   ├── KrishiProfessionals.jsx    # Expert directory
│   │   └── Policies.jsx               # Government schemes
│   ├── utils/
│   │   └── apiClient.js               # Axios instance with auth
│   ├── components/
│   │   └── Navbar.jsx                 # Navigation with chatbot link
│   └── index.css                      # Custom scrollbar styles
├── public/
│   └── data/
│       └── policies.json              # Policies data
└── index.html                         # Fonts loaded here

agrovision-backend/
├── controllers/
│   └── chat.controller.js             # Chat endpoint logic
├── routes/
│   └── chat.routes.js                 # Chat routes
├── services/
│   └── gemini.service.js              # Gemini API integration
└── index.js                           # Route registration
```

---

## Usage Examples

### Switching Languages
```javascript
// User clicks language button
setLanguage('hi'); // Changes all UI text and voice recognition to Hindi
```

### Sending a Message
```javascript
// User types and clicks send
const response = await apiClient.post('/chat', {
  message: "गेहूं के लिए सबसे अच्छा उर्वरक क्या है?",
  language: "hi"
});
// AI responds in Hindi with farming advice
```

### Voice Input
```javascript
// User clicks mic button
handleVoiceInput(); // Starts speech recognition
// User speaks in Kannada
// Transcript auto-fills input box
// User clicks send
```

---

## Performance Optimizations

1. **Lazy Loading**: Components load on demand
2. **Memoization**: React hooks prevent unnecessary re-renders
3. **Smooth Scrolling**: Hardware-accelerated scroll
4. **Font Preloading**: Google Fonts with `preconnect`
5. **Efficient State**: Minimal re-renders with proper state management

---

## Browser Compatibility

### Web Speech API Support
- ✅ Chrome/Edge (Chromium): Full support
- ✅ Safari: Full support
- ⚠️ Firefox: Limited support
- ❌ IE: Not supported

### Fallback
If Speech API unavailable, voice button shows alert: "Voice recognition is not supported in your browser"

---

## Future Enhancements

### Potential Improvements
1. **More Languages**: Tamil, Telugu, Marathi, Bengali
2. **Text-to-Speech**: AI responses read aloud
3. **Image Upload**: Ask questions about crop photos
4. **Chat History**: Save and retrieve past conversations
5. **Voice-only Mode**: Hands-free operation
6. **Offline Support**: PWA with service workers
7. **Export Chat**: Download conversation as PDF
8. **Smart Suggestions**: Context-aware follow-up questions

---

## Troubleshooting

### Common Issues

#### 1. Voice Input Not Working
- **Check**: Browser compatibility (use Chrome/Edge)
- **Check**: Microphone permissions granted
- **Check**: HTTPS (required for production)

#### 2. Scrolling Not Working
- **Fix**: Added `onWheel={(e) => e.stopPropagation()}`
- **Fix**: Set `overflow-y-scroll` (not `auto`)

#### 3. Markdown Not Rendering
- **Check**: `react-markdown` installed
- **Check**: `remark-gfm` installed
- **Check**: Prose classes applied

#### 4. AI Response in Wrong Language
- **Check**: Language state passed to API
- **Check**: Backend prompt uses correct language
- **Check**: Gemini API responding correctly

---

## API Testing

### Using cURL
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"What is crop rotation?","language":"en"}'
```

### Using PowerShell
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/chat" `
  -Method Post `
  -Body (@{message="test";language="en"} | ConvertTo-Json) `
  -ContentType "application/json"
```

---

## Security Considerations

1. **API Key Security**: Gemini API key stored in backend `.env` (never exposed to frontend)
2. **Authentication**: Routes protected with JWT middleware
3. **Input Validation**: Message content validated before processing
4. **Rate Limiting**: Recommended to add rate limiting in production
5. **CORS**: Configured to allow only specific origins

---

## Conclusion

The multilingual AI chatbot system provides a comprehensive solution for farmers to get agricultural advice in their native language. Built with modern web technologies and best practices, it offers an intuitive, accessible, and powerful interface for farming assistance.

**Key Strengths:**
- ✅ No external i18n library (lightweight)
- ✅ Native Web Speech API (no dependencies)
- ✅ Beautiful markdown rendering
- ✅ Dark mode support
- ✅ Robust error handling
- ✅ Scalable architecture

---

## Contact & Support

For issues or questions about the chatbot implementation, please refer to:
- Frontend code: `agrovision-frontend/src/pages/AIChatbot.jsx`
- Backend code: `agrovision-backend/controllers/chat.controller.js`
- Gemini service: `agrovision-backend/services/gemini.service.js`

---

**Last Updated**: December 5, 2025  
**Version**: 1.0.0  
**Author**: AgroVision Development Team

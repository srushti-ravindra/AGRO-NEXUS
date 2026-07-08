import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import { Mic, MicOff, Send, Sparkles, MessageCircle, Globe } from 'lucide-react';
import apiClient from '../utils/apiClient';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const TRANSLATIONS = {
  en: {
    title: "AI Farm Assistant",
    subtitle: "Ask me anything about farming, crops, diseases, or schemes",
    placeholder: "Type your question here...",
    send: "Send",
    listening: "Listening...",
    tapToSpeak: "Tap to speak",
    suggestions: "Quick Questions:",
    selectLanguage: "Select Language",
    userLabel: "You",
    botLabel: "AI Assistant"
  },
  hi: {
    title: "एआई कृषि सहायक",
    subtitle: "खेती, फसलों, बीमारियों या योजनाओं के बारे में कुछ भी पूछें",
    placeholder: "यहां अपना सवाल टाइप करें...",
    send: "भेजें",
    listening: "सुन रहा हूं...",
    tapToSpeak: "बोलने के लिए टैप करें",
    suggestions: "त्वरित प्रश्न:",
    selectLanguage: "भाषा चुनें",
    userLabel: "आप",
    botLabel: "एआई सहायक"
  },
  kn: {
    title: "ಎಐ ಕೃಷಿ ಸಹಾಯಕ",
    subtitle: "ಕೃಷಿ, ಬೆಳೆಗಳು, ರೋಗಗಳು ಅಥವಾ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಏನು ಬೇಕಾದರೂ ಕೇಳಿ",
    placeholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...",
    send: "ಕಳುಹಿಸಿ",
    listening: "ಕೇಳುತ್ತಿದೆ...",
    tapToSpeak: "ಮಾತನಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    suggestions: "ತ್ವರಿತ ಪ್ರಶ್ನೆಗಳು:",
    selectLanguage: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
    userLabel: "ನೀವು",
    botLabel: "ಎಐ ಸಹಾಯಕ"
  }
};

const SUGGESTIONS = {
  en: [
    "What's the best fertilizer for wheat?",
    "How do I identify tomato leaf blight?",
    "Which government schemes can I apply for?",
    "What crops grow well in monsoon?"
  ],
  hi: [
    "गेहूं के लिए सबसे अच्छा उर्वरक क्या है?",
    "टमाटर की पत्ती झुलसा की पहचान कैसे करें?",
    "मैं किन सरकारी योजनाओं के लिए आवेदन कर सकता हूं?",
    "मानसून में कौन सी फसलें अच्छी होती हैं?"
  ],
  kn: [
    "ಗೋಧಿಗೆ ಉತ್ತಮ ರಸಗೊಬ್ಬರ ಯಾವುದು?",
    "ಟೊಮೇಟೊ ಎಲೆ ಬ್ಲೈಟ್ ಅನ್ನು ಹೇಗೆ ಗುರುತಿಸುವುದು?",
    "ನಾನು ಯಾವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು?",
    "ಮಾನ್ಸೂನ್‌ನಲ್ಲಿ ಯಾವ ಬೆಳೆಗಳು ಚೆನ್ನಾಗಿ ಬೆಳೆಯುತ್ತವೆ?"
  ]
};

const LANGUAGE_CODES = {
  en: 'en-IN',
  hi: 'hi-IN',
  kn: 'kn-IN'
};

const AIChatbot = () => {
  const [language, setLanguage] = useState('en');
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputMessage(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Voice recognition is not supported in your browser');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.lang = LANGUAGE_CODES[language];
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      type: 'user',
      content: inputMessage,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await apiClient.post('/chat', {
        message: inputMessage,
        language: language
      });

      const botMessage = {
        type: 'bot',
        content: response.data.reply,
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        type: 'bot',
        content: language === 'en' 
          ? 'Sorry, I encountered an error. Please try again.' 
          : language === 'hi'
          ? 'क्षमा करें, मुझे एक त्रुटि का सामना करना पड़ा। कृपया पुन: प्रयास करें।'
          : 'ಕ್ಷಮಿಸಿ, ನಾನು ದೋಷವನ್ನು ಎದುರಿಸಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInputMessage(suggestion);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
              {t.title}
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-300">{t.subtitle}</p>
        </motion.div>

        {/* Language Selector */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <Globe className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          <div className="flex gap-2 bg-white dark:bg-slate-800 rounded-full p-1 shadow-md">
            {['en', 'hi', 'kn'].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  language === lang
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {lang === 'en' ? 'English' : lang === 'hi' ? 'हिंदी' : 'ಕನ್ನಡ'}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Chat Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl overflow-hidden"
          style={{ pointerEvents: 'auto' }}
        >
          {/* Messages Area */}
          <div 
            className="chat-scrollbar h-[550px] overflow-y-scroll overscroll-contain p-6 space-y-4 bg-gradient-to-b from-slate-50/50 to-white dark:from-slate-900/50 dark:to-slate-800"
            style={{ scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch' }}
            onWheel={(e) => e.stopPropagation()}
          >
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <MessageCircle className="w-16 h-16 text-slate-300 dark:text-slate-600 mb-4" />
                <p className="text-slate-500 dark:text-slate-400 text-lg">
                  {t.suggestions}
                </p>
                <div className="flex flex-wrap gap-2 mt-4 justify-center max-w-3xl">
                  {SUGGESTIONS[language].map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 rounded-full text-sm hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-6 py-5 shadow-md ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white'
                        : 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100'
                    }`}
                    style={{ 
                      fontFamily: language === 'kn' ? 'Noto Sans Kannada, sans-serif' : language === 'hi' ? 'Noto Sans Devanagari, sans-serif' : 'system-ui, -apple-system, sans-serif',
                      lineHeight: '1.75'
                    }}
                  >
                    <p className="text-xs font-bold mb-3 opacity-70 uppercase tracking-wide">
                      {message.type === 'user' ? t.userLabel : t.botLabel}
                    </p>
                    {message.type === 'user' ? (
                      <p className="text-[15px] leading-[1.8] font-normal">{message.content}</p>
                    ) : (
                      <div className="prose prose-sm dark:prose-invert max-w-none
                        prose-headings:font-bold prose-headings:text-slate-800 dark:prose-headings:text-slate-100 prose-headings:text-[16px] prose-headings:mb-2
                        prose-p:text-slate-700 dark:prose-p:text-slate-200 prose-p:leading-[1.8] prose-p:my-2 prose-p:text-[15px]
                        prose-strong:text-slate-900 dark:prose-strong:text-white prose-strong:font-bold prose-strong:text-[15px]
                        prose-ul:my-3 prose-ul:list-disc prose-ul:pl-6 prose-ul:space-y-2
                        prose-li:text-slate-700 dark:prose-li:text-slate-200 prose-li:my-1.5 prose-li:leading-[1.7] prose-li:text-[14px]
                        prose-ol:my-3 prose-ol:list-decimal prose-ol:pl-6 prose-ol:space-y-2
                        prose-code:text-emerald-600 dark:prose-code:text-emerald-400
                        prose-code:bg-slate-100 dark:prose-code:bg-slate-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-[14px] prose-code:font-mono
                        [&_*]:break-words">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {message.content}
                        </ReactMarkdown>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-slate-100 dark:bg-slate-700 rounded-2xl px-4 py-3">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </motion.div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
            <div className="flex gap-2">
              <button
                onClick={handleVoiceInput}
                className={`p-3 rounded-xl transition-all ${
                  isListening
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
                title={isListening ? t.listening : t.tapToSpeak}
              >
                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
              
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t.placeholder}
                className="flex-1 px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-slate-400 dark:placeholder-slate-500"
                disabled={isLoading}
              />
              
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AIChatbot;

import React, { useState, useRef, useEffect } from 'react';
import { 
  ChatBubbleLeftRightIcon,
  PaperAirplaneIcon,
  XMarkIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  quickReplies?: string[];
}

const ChatbotSupport: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialMessage: Message = {
    id: '1',
    text: 'Hi! 👋 I\'m your LocalProblems AI Assistant. How can I help you today?',
    sender: 'bot',
    timestamp: new Date(),
    quickReplies: [
      'How to report an issue?',
      'Check my issue status',
      'Explain points system',
      'Report emergency'
    ]
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([initialMessage]);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getBotResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();

    // Simple keyword-based responses
    if (lowerMessage.includes('report') || lowerMessage.includes('submit') || lowerMessage.includes('create')) {
      return {
        id: Date.now().toString(),
        text: 'To report an issue:\n\n1. Click "Report Issue" button\n2. Select category (Roads, Water, etc.)\n3. Add photos and location\n4. Describe the problem\n5. Submit!\n\nWant me to guide you through the process?',
        sender: 'bot',
        timestamp: new Date(),
        quickReplies: ['Yes, guide me', 'Show templates', 'I have a question']
      };
    }

    if (lowerMessage.includes('status') || lowerMessage.includes('track')) {
      return {
        id: Date.now().toString(),
        text: 'To check your issue status:\n\n1. Go to "My Reports"\n2. Click on any issue\n3. See status: Pending → In Progress → Resolved\n4. Get real-time updates!\n\nYou can also enable push notifications for instant updates.',
        sender: 'bot',
        timestamp: new Date(),
        quickReplies: ['Enable notifications', 'View my reports', 'Something else']
      };
    }

    if (lowerMessage.includes('point') || lowerMessage.includes('badge') || lowerMessage.includes('reward')) {
      return {
        id: Date.now().toString(),
        text: 'Earn points and badges! 🏆\n\n📝 Report issue: +10 points\n✅ Issue resolved: +50 points\n👍 Receive upvote: +5 points\n✔️ Verify resolution: +20 points\n📅 Daily login: +2 points\n\nUnlock badges as you contribute!',
        sender: 'bot',
        timestamp: new Date(),
        quickReplies: ['View leaderboard', 'My badges', 'How to rank up?']
      };
    }

    if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent') || lowerMessage.includes('critical')) {
      return {
        id: Date.now().toString(),
        text: '🚨 For EMERGENCY issues:\n\n1. Use the red "Emergency" button (bottom-right)\n2. Or mark priority as HIGH when reporting\n3. Emergency issues get immediate attention\n\n⚠️ For life-threatening situations, call 112 first!',
        sender: 'bot',
        timestamp: new Date(),
        quickReplies: ['Report emergency', 'What counts as emergency?', 'Got it']
      };
    }

    if (lowerMessage.includes('photo') || lowerMessage.includes('image') || lowerMessage.includes('camera')) {
      return {
        id: Date.now().toString(),
        text: 'Taking good photos helps! 📸\n\n✅ Clear, well-lit photos\n✅ Show full extent of issue\n✅ Include reference objects for size\n✅ Multiple angles if needed\n\nYou can also use our AR Camera for automatic location tagging!',
        sender: 'bot',
        timestamp: new Date(),
        quickReplies: ['Use AR camera', 'Photo tips', 'Continue']
      };
    }

    if (lowerMessage.includes('voice') || lowerMessage.includes('speak') || lowerMessage.includes('record')) {
      return {
        id: Date.now().toString(),
        text: 'Voice reporting is easy! 🎤\n\n1. Click microphone icon\n2. Speak your issue description\n3. Auto-converts to text\n4. Supports 10 Indian languages!\n\nFaster than typing and works in Hindi, Tamil, Telugu, and more!',
        sender: 'bot',
        timestamp: new Date(),
        quickReplies: ['Try voice input', 'Supported languages', 'Ask something else']
      };
    }

    if (lowerMessage.includes('offline') || lowerMessage.includes('internet') || lowerMessage.includes('connection')) {
      return {
        id: Date.now().toString(),
        text: 'Yes! Works offline! 📴\n\nYou can:\n✅ Report issues without internet\n✅ View cached issues\n✅ Add comments\n\nAll actions sync automatically when you\'re back online. Install as PWA for best offline experience!',
        sender: 'bot',
        timestamp: new Date(),
        quickReplies: ['How to install?', 'What is PWA?', 'Thanks!']
      };
    }

    if (lowerMessage.includes('install') || lowerMessage.includes('app') || lowerMessage.includes('download')) {
      return {
        id: Date.now().toString(),
        text: 'Install as app! 📱\n\n📱 Mobile: Tap menu → "Add to Home Screen"\n💻 Desktop: Look for install icon in address bar\n\nWorks like a native app:\n✅ Faster loading\n✅ Offline mode\n✅ Push notifications\n✅ No app store needed!',
        sender: 'bot',
        timestamp: new Date(),
        quickReplies: ['Show me how', 'Skip this', 'More features']
      };
    }

    if (lowerMessage.includes('language') || lowerMessage.includes('hindi') || lowerMessage.includes('tamil')) {
      return {
        id: Date.now().toString(),
        text: 'We support 10 Indian languages! 🇮🇳\n\n• English\n• हिंदी (Hindi)\n• தமிழ் (Tamil)\n• తెలుగు (Telugu)\n• ಕನ್ನಡ (Kannada)\n• മലയാളം (Malayalam)\n• मराठी (Marathi)\n• ગુજરાતી (Gujarati)\n• বাংলা (Bengali)\n• ਪੰਜਾਬੀ (Punjabi)\n\nChange in settings!',
        sender: 'bot',
        timestamp: new Date(),
        quickReplies: ['Change language', 'Voice input', 'Continue']
      };
    }

    if (lowerMessage.includes('thank') || lowerMessage.includes('thanks') || lowerMessage.includes('great')) {
      return {
        id: Date.now().toString(),
        text: 'You\'re welcome! 😊\n\nAnything else I can help with? I\'m here 24/7!',
        sender: 'bot',
        timestamp: new Date(),
        quickReplies: ['Report an issue', 'View features', 'No, thanks']
      };
    }

    // Default response
    return {
      id: Date.now().toString(),
      text: 'I can help you with:\n\n📝 Reporting issues\n📊 Tracking status\n🏆 Points & badges\n🚨 Emergency reports\n📱 App installation\n🎤 Voice input\n🌐 Language options\n\nWhat would you like to know more about?',
      sender: 'bot',
      timestamp: new Date(),
      quickReplies: ['Report issue', 'Track status', 'Points system', 'Emergency help']
    };
  };

  const handleSendMessage = (text: string = inputText) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse = getBotResponse(text);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-50 p-4 bg-gradient-to-r from-royal-600 to-sky-600 text-white rounded-full shadow-2xl hover:scale-110 transition-transform animate-bounce"
      >
        <ChatBubbleLeftRightIcon className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full animate-ping"></span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96 max-w-[calc(100vw-2rem)] bg-white dark:bg-slate-800 rounded-xl shadow-2xl flex flex-col max-h-[600px]">
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-royal-600 to-sky-600 text-white rounded-t-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <SparklesIcon className="w-6 h-6" />
            <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></span>
          </div>
          <div>
            <h3 className="font-semibold">AI Assistant</h3>
            <p className="text-xs text-blue-100">Always here to help</p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="p-1 hover:bg-white/20 rounded-lg transition-colors"
        >
          <XMarkIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id}>
            <div
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-xl p-3 ${
                  message.sender === 'user'
                    ? 'bg-royal-600 text-white'
                    : 'bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white'
                }`}
              >
                <p className="text-sm whitespace-pre-line">{message.text}</p>
                <span className="text-xs opacity-70 mt-1 block">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>

            {/* Quick Replies */}
            {message.sender === 'bot' && message.quickReplies && (
              <div className="flex flex-wrap gap-2 mt-2 ml-2">
                {message.quickReplies.map((reply, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickReply(reply)}
                    className="px-3 py-1.5 text-xs bg-white dark:bg-slate-700 border border-royal-300 dark:border-royal-700 text-royal-600 dark:text-royal-400 rounded-full hover:bg-royal-50 dark:hover:bg-royal-900/20 transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 dark:bg-slate-700 rounded-xl p-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-royal-500 focus:border-transparent"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim()}
            className="p-2 bg-royal-600 text-white rounded-lg hover:bg-royal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <PaperAirplaneIcon className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-500 mt-2 text-center">
          Powered by AI • Available 24/7
        </p>
      </div>
    </div>
  );
};

export default ChatbotSupport;

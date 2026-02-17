import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Send, Mic, Bot } from 'lucide-react';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: string;
}

const SarathiContent = () => {
  const navigate = useNavigate();
  const { language } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: language === 'en' 
        ? 'Namaste Ramesh! I am Sarathi, your digital advisor. How can I help you today?' 
        : 'नमस्ते रमेश! मैं सारथी हूँ, आपका डिजिटल सलाहकार। आज मैं आपकी कैसे मदद कर सकता हूँ?',
      sender: 'bot',
      timestamp: '10:30 AM',
    },
  ]);
  const [inputText, setInputText] = useState('');

  const quickReplies = language === 'en' 
    ? [
        'How much is my wheat worth?',
        'When can I take a loan?',
        'Show me mandi prices',
        'Check insurance status',
      ]
    : [
        'मेरे गेहूं की कीमत कितनी है?',
        'मैं कब लोन ले सकता हूं?',
        'मंडी की कीमतें दिखाएं',
        'बीमा की स्थिति जांचें',
      ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, userMessage]);
    setInputText('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: language === 'en'
          ? `Based on your current stock of 850 kg wheat at today's market rate, your grain is worth approximately ₹18,000. Would you like to check mandi prices or explore credit options?`
          : `आज के बाजार दर पर आपके 850 किग्रा गेहूं का मूल्य लगभग ₹18,000 है। क्या आप मंडी की कीमतें देखना चाहेंगे या क्रेडिट विकल्पों का पता लगाना चाहेंगे?`,
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#E5E5E5] flex flex-col">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-300 px-4 py-3 flex items-center justify-between">
        <OfflineStatus />
        <LanguageToggle />
      </div>

      {/* Header */}
      <div className="bg-[#1B4332] text-white px-4 py-4 flex items-center gap-3">
        <button onClick={() => navigate('/dashboard')} className="hover:bg-white/10 p-2 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="w-10 h-10 bg-[#0056B3] rounded-full flex items-center justify-center">
          <Bot className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h2 className="text-lg" style={{ fontFamily: 'Prata, serif' }}>
            {language === 'en' ? 'Sarathi AI' : 'सारथी AI'}
          </h2>
          <p className="text-xs opacity-90" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en' ? 'Digital Advisor • Online' : 'डिजिटल सलाहकार • ऑनलाइन'}
          </p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] ${
                message.sender === 'user'
                  ? 'bg-[#0056B3] text-white'
                  : 'bg-white border border-gray-300'
              } rounded-lg px-4 py-3 shadow-sm`}
            >
              {message.sender === 'bot' && (
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-[#0056B3] rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
                    {language === 'en' ? 'Sarathi' : 'सारथी'}
                  </span>
                </div>
              )}
              <p
                className={`text-sm ${message.sender === 'user' ? 'text-white' : 'text-gray-800'}`}
                style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}
              >
                {message.text}
              </p>
              <p
                className={`text-xs mt-2 ${message.sender === 'user' ? 'text-white/70' : 'text-gray-500'}`}
                style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}
              >
                {message.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Replies */}
      {messages.length <= 2 && (
        <div className="px-4 pb-3">
          <p className="text-xs text-gray-600 mb-2" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en' ? 'Quick Questions:' : 'त्वरित प्रश्न:'}
          </p>
          <div className="flex flex-wrap gap-2">
            {quickReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => handleSendMessage(reply)}
                className="bg-white border border-gray-300 text-gray-700 px-3 py-2 rounded-full text-xs hover:bg-gray-50 transition-colors"
                style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}
              >
                {reply}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="bg-white border-t border-gray-300 px-4 py-3">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
            placeholder={language === 'en' ? 'Type your message...' : 'अपना संदेश टाइप करें...'}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg bg-white focus:border-[#0056B3] focus:outline-none"
            style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}
          />
          <button
            onClick={() => handleSendMessage(inputText)}
            className="bg-[#0056B3] text-white p-3 rounded-lg hover:bg-[#004494] transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        
        {/* Voice Input */}
        <button className="w-full mt-3 bg-[#1B4332] text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-[#2d6a50] transition-colors">
          <Mic className="w-5 h-5" />
          <span style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en' ? 'Hold to Speak' : 'बोलने के लिए दबाएं'}
          </span>
        </button>
      </div>
    </div>
  );
};

const Sarathi = () => {
  return (
    <AppProvider>
      <SarathiContent />
    </AppProvider>
  );
};

export default Sarathi;

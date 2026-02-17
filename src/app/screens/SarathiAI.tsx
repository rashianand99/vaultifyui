import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Send, Mic, Bot, Lightbulb, TrendingUp } from 'lucide-react';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: string;
  suggestion?: {
    title: string;
    amount: string;
    action: string;
  };
}

const SarathiAIContent = () => {
  const navigate = useNavigate();
  const { language, userName } = useApp();
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: language === 'en' 
        ? `Namaste ${userName.split(' ')[0]}! I noticed your electricity bill is due in 3 days. You have ₹5,000 extra in savings. Should I move it to your Gold fund or keep it liquid?`
        : `नमस्ते ${userName.split(' ')[0]}! मैंने देखा कि आपका बिजली बिल 3 दिनों में देय है। आपके पास बचत में ₹5,000 अतिरिक्त हैं। क्या मुझे इसे आपके गोल्ड फंड में स्थानांतरित करना चाहिए या तरल रखना चाहिए?`,
      sender: 'bot',
      timestamp: '10:32 AM',
      suggestion: {
        title: language === 'en' ? 'Smart Suggestion' : 'स्मार्ट सुझाव',
        amount: '₹5,000',
        action: language === 'en' ? 'Invest in Gold Fund' : 'गोल्ड फंड में निवेश करें',
      },
    },
  ]);

  const quickActions = [
    {
      icon: TrendingUp,
      text: language === 'en' ? 'Show my portfolio' : 'मेरा पोर्टफोलियो दिखाएं',
    },
    {
      icon: Lightbulb,
      text: language === 'en' ? 'Best savings options' : 'सर्वोत्तम बचत विकल्प',
    },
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
          ? `Based on your spending pattern, investing ₹5,000 in the Gold fund would diversify your portfolio and it has shown a 6.2% return this quarter. However, keeping ₹2,000 liquid for the electricity bill would be prudent. Should I proceed?`
          : `आपके खर्च के पैटर्न के आधार पर, गोल्ड फंड में ₹5,000 का निवेश आपके पोर्टफोलियो को विविध बनाएगा और इसने इस तिमाही में 6.2% रिटर्न दिखाया है। हालांकि, बिजली बिल के लिए ₹2,000 तरल रखना विवेकपूर्ण होगा। क्या मुझे आगे बढ़ना चाहिए?`,
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  const handleVoiceInput = () => {
    setIsListening(!isListening);
    // Simulate voice input
    setTimeout(() => {
      setIsListening(false);
      handleSendMessage(language === 'en' ? 'Yes, proceed with the investment' : 'हां, निवेश के साथ आगे बढ़ें');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#E5E4E2] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#0A192F] to-[#1a2f4a] pb-4">
        <div className="px-4 py-3 flex items-center justify-between">
          <OfflineStatus />
          <LanguageToggle />
        </div>
        
        <div className="px-4 py-2 flex items-center gap-3">
          <button 
            onClick={() => navigate('/dashboard')} 
            className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center hover:bg-white/20 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="w-12 h-12 bg-gradient-to-br from-[#008F58] to-[#00b56f] rounded-2xl flex items-center justify-center shadow-lg">
            <Bot className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg text-white" style={{ fontFamily: 'Prata, serif' }}>
              {language === 'en' ? 'Sarathi AI' : 'सारथी AI'}
            </h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#008F58] rounded-full animate-pulse"></div>
              <p className="text-xs text-white/70" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'Active • AI-powered advisor' : 'सक्रिय • AI-संचालित सलाहकार'}
              </p>
            </div>
          </div>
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
              className={`max-w-[85%] ${
                message.sender === 'user'
                  ? 'bg-gradient-to-br from-[#008F58] to-[#00b56f] text-white'
                  : 'bg-white border border-gray-200'
              } rounded-2xl px-4 py-3 shadow-sm`}
              style={message.sender === 'bot' ? { 
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08), inset 0 -2px 4px rgba(0, 0, 0, 0.05)' 
              } : {}}
            >
              {message.sender === 'bot' && (
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-[#008F58] to-[#00b56f] rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs" style={{ fontFamily: 'Prata, serif', color: '#0A192F' }}>
                    Sarathi
                  </span>
                </div>
              )}
              <p
                className={`text-sm ${message.sender === 'user' ? 'text-white' : 'text-gray-800'}`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {message.text}
              </p>

              {/* Suggestion Card */}
              {message.suggestion && (
                <div className="mt-3 bg-[#008F58]/10 border border-[#008F58]/20 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="w-4 h-4 text-[#008F58]" />
                    <span className="text-xs" style={{ fontFamily: 'Prata, serif', color: '#008F58' }}>
                      {message.suggestion.title}
                    </span>
                  </div>
                  <p className="text-lg mb-1" style={{ fontFamily: 'Prata, serif', color: '#0A192F' }}>
                    {message.suggestion.amount}
                  </p>
                  <button
                    onClick={() => navigate('/confirm')}
                    className="w-full mt-2 bg-[#008F58] text-white text-sm py-2 rounded-lg hover:bg-[#007a4d] transition-all"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {message.suggestion.action} →
                  </button>
                </div>
              )}

              <p
                className={`text-xs mt-2 ${message.sender === 'user' ? 'text-white/70' : 'text-gray-500'}`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {message.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      {messages.length <= 2 && (
        <div className="px-4 pb-3">
          <p className="text-xs text-gray-600 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
            {language === 'en' ? 'Quick Actions:' : 'त्वरित क्रियाएं:'}
          </p>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={() => handleSendMessage(action.text)}
                  className="bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-xl text-xs hover:bg-gray-50 transition-all flex items-center gap-2"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <Icon className="w-4 h-4" />
                  {action.text}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200 px-4 py-4">
        {/* Text Input */}
        <div className="flex items-center gap-3 mb-3">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
            placeholder={language === 'en' ? 'Ask Sarathi anything...' : 'सारथी से कुछ भी पूछें...'}
            className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-[#008F58] focus:outline-none"
            style={{ fontFamily: 'Inter, sans-serif' }}
          />
          <button
            onClick={() => handleSendMessage(inputText)}
            className="w-12 h-12 bg-gradient-to-br from-[#008F58] to-[#00b56f] text-white rounded-xl hover:shadow-lg transition-all flex items-center justify-center"
            style={{ boxShadow: '0 4px 12px rgba(0, 143, 88, 0.3)' }}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        
        {/* Voice Input - Large Button */}
        <button 
          onClick={handleVoiceInput}
          className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 transition-all transform ${
            isListening 
              ? 'bg-gradient-to-r from-red-500 to-red-600 scale-95' 
              : 'bg-gradient-to-r from-[#0A192F] to-[#1a2f4a] hover:scale-105'
          } text-white`}
          style={{ 
            boxShadow: isListening 
              ? '0 8px 20px rgba(239, 68, 68, 0.3)' 
              : '0 4px 12px rgba(10, 25, 47, 0.3)',
          }}
        >
          <Mic className={`w-6 h-6 ${isListening ? 'animate-pulse' : ''}`} />
          <span style={{ fontFamily: 'Inter, sans-serif' }}>
            {isListening 
              ? (language === 'en' ? 'Listening...' : 'सुन रहा है...')
              : (language === 'en' ? 'Hold to Speak' : 'बोलने के लिए दबाएं')}
          </span>
        </button>
      </div>
    </div>
  );
};

const SarathiAI = () => {
  return (
    <AppProvider>
      <SarathiAIContent />
    </AppProvider>
  );
};

export default SarathiAI;

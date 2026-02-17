import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, TrendingUp, TrendingDown, Gauge, Coins } from 'lucide-react';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

const StockMarketContent = () => {
  const [spareChange] = useState(247);
  const navigate = useNavigate();
  const { language } = useApp();

  const marketIndices = [
    { name: 'NIFTY 50', value: '22,147.50', change: '+127.30', percent: '+0.58%', trend: 'up' },
    { name: 'SENSEX', value: '73,104.32', change: '+412.15', percent: '+0.57%', trend: 'up' },
  ];

  const portfolio = [
    { name: 'Reliance Industries', qty: 5, price: '₹2,847', value: '₹14,235', change: '+2.3%', trend: 'up' },
    { name: 'HDFC Bank', qty: 8, price: '₹1,642', value: '₹13,136', change: '-0.8%', trend: 'down' },
    { name: 'TCS', qty: 3, price: '₹3,921', value: '₹11,763', change: '+1.5%', trend: 'up' },
    { name: 'Infosys', qty: 6, price: '₹1,524', value: '₹9,144', change: '+0.9%', trend: 'up' },
  ];

  // Fear & Greed gauge (0-100)
  const sentimentScore = 62; // Greed
  const getSentimentColor = () => {
    if (sentimentScore < 30) return '#d4183d'; // Fear
    if (sentimentScore < 70) return '#B8860B'; // Neutral
    return '#008F58'; // Greed
  };

  const getSentimentLabel = () => {
    if (sentimentScore < 30) return language === 'en' ? 'Extreme Fear' : 'अत्यधिक भय';
    if (sentimentScore < 45) return language === 'en' ? 'Fear' : 'भय';
    if (sentimentScore < 55) return language === 'en' ? 'Neutral' : 'तटस्थ';
    if (sentimentScore < 70) return language === 'en' ? 'Greed' : 'लालच';
    return language === 'en' ? 'Extreme Greed' : 'अत्यधिक लालच';
  };

  return (
    <div className="min-h-screen bg-[#E5E4E2] pb-6">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#0A192F] to-[#1a2f4a] pb-6">
        <div className="px-4 py-3 flex items-center justify-between">
          <OfflineStatus />
          <LanguageToggle />
        </div>
        
        <div className="px-6 py-4 flex items-center gap-3">
          <button 
            onClick={() => navigate('/dashboard')} 
            className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center hover:bg-white/20 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <h2 className="text-xl text-white" style={{ fontFamily: 'Prata, serif' }}>
              {language === 'en' ? 'Stock Market' : 'शेयर बाजार'}
            </h2>
            <p className="text-xs text-white/70" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' ? 'Live market data' : 'लाइव मार्केट डेटा'}
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-2">
        {/* Market Indices */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {marketIndices.map((index, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm"
              style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08), inset 0 -2px 4px rgba(0, 0, 0, 0.05)' }}>
              <p className="text-xs text-gray-600 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                {index.name}
              </p>
              <p className="text-xl mb-1" style={{ fontFamily: 'Prata, serif', color: '#0A192F' }}>
                {index.value}
              </p>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-[#008F58]" />
                <span className="text-xs text-[#008F58]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {index.change} ({index.percent})
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* AI Sentiment Meter */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6 shadow-sm"
          style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08), inset 0 -2px 4px rgba(0, 0, 0, 0.05)' }}>
          <div className="flex items-center gap-2 mb-4">
            <Gauge className="w-5 h-5 text-[#0A192F]" />
            <h3 className="text-base text-[#0A192F]" style={{ fontFamily: 'Prata, serif' }}>
              {language === 'en' ? 'Market Sentiment' : 'बाजार भावना'}
            </h3>
          </div>

          {/* Semi-circle gauge */}
          <div className="relative w-48 h-24 mx-auto mb-4">
            <svg viewBox="0 0 200 100" className="w-full h-full">
              {/* Background arc - gradient from red to yellow to green */}
              <defs>
                <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#d4183d" />
                  <stop offset="50%" stopColor="#B8860B" />
                  <stop offset="100%" stopColor="#008F58" />
                </linearGradient>
              </defs>
              <path
                d="M 20 80 A 80 80 0 0 1 180 80"
                fill="none"
                stroke="url(#gaugeGradient)"
                strokeWidth="20"
                strokeLinecap="round"
              />
              {/* Needle */}
              <g transform={`rotate(${-90 + (sentimentScore * 1.8)} 100 80)`}>
                <line x1="100" y1="80" x2="100" y2="30" stroke="#0A192F" strokeWidth="3" strokeLinecap="round"/>
                <circle cx="100" cy="80" r="6" fill="#0A192F"/>
              </g>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center pt-12">
              <div className="text-center">
                <p className="text-2xl mb-0.5" style={{ fontFamily: 'Prata, serif', color: getSentimentColor() }}>
                  {sentimentScore}
                </p>
                <p className="text-xs text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {getSentimentLabel()}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
            <span>{language === 'en' ? 'Fear' : 'भय'}</span>
            <span>{language === 'en' ? 'Greed' : 'लालच'}</span>
          </div>
        </div>

        {/* Spare Change Investment */}
        <div className="bg-gradient-to-br from-[#008F58] to-[#00b56f] rounded-2xl p-6 mb-6 shadow-lg"
          style={{ boxShadow: '0 8px 24px rgba(0, 143, 88, 0.3), inset 0 -4px 8px rgba(0, 0, 0, 0.2)' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Coins className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-base text-white mb-0.5" style={{ fontFamily: 'Prata, serif' }}>
                {language === 'en' ? 'Spare Change Ready' : 'छोटी बचत तैयार'}
              </h3>
              <p className="text-xs text-white/80" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'From rounded-up expenses' : 'राउंड-अप खर्चों से'}
              </p>
            </div>
          </div>
          
          <p className="text-3xl text-white mb-4" style={{ fontFamily: 'Prata, serif' }}>
            ₹{spareChange}
          </p>

          <button
            onClick={() => navigate('/confirm')}
            className="w-full bg-white text-[#008F58] py-3 rounded-xl hover:bg-white/90 transition-all transform hover:scale-105 active:scale-95"
            style={{ 
              fontFamily: 'Inter, sans-serif',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
            }}
          >
            {language === 'en' ? 'Invest Spare Change' : 'छोटी बचत निवेश करें'}
          </button>
        </div>

        {/* Portfolio */}
        <div>
          <h3 className="text-sm text-gray-600 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
            {language === 'en' ? 'Your Holdings' : 'आपकी होल्डिंग्स'}
          </h3>
          <div className="space-y-2">
            {portfolio.map((stock, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="text-sm text-[#0A192F] mb-0.5" style={{ fontFamily: 'Prata, serif' }}>
                      {stock.name}
                    </h4>
                    <p className="text-xs text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {stock.qty} {language === 'en' ? 'shares' : 'शेयर'} @ {stock.price}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-base text-[#0A192F] mb-0.5" style={{ fontFamily: 'Prata, serif' }}>
                      {stock.value}
                    </p>
                    <div className="flex items-center gap-1 justify-end">
                      {stock.trend === 'up' ? (
                        <TrendingUp className="w-3 h-3 text-[#008F58]" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-red-600" />
                      )}
                      <span className={`text-xs ${stock.trend === 'up' ? 'text-[#008F58]' : 'text-red-600'}`}
                        style={{ fontFamily: 'Inter, sans-serif' }}>
                        {stock.change}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const StockMarket = () => {
  return (
    <AppProvider>
      <StockMarketContent />
    </AppProvider>
  );
};

export default StockMarket;

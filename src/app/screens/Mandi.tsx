import { useNavigate } from 'react-router';
import { ArrowLeft, TrendingUp, TrendingDown, Minus, Truck } from 'lucide-react';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

interface MandiData {
  name: string;
  nameHi: string;
  location: string;
  locationHi: string;
  price: number;
  trend: 'up' | 'down' | 'stable';
  change: string;
  distance: string;
}

const MandiContent = () => {
  const navigate = useNavigate();
  const { language } = useApp();

  const mandiList: MandiData[] = [
    {
      name: 'Nashik APMC',
      nameHi: 'नासिक APMC',
      location: 'Nashik City',
      locationHi: 'नासिक शहर',
      price: 2150,
      trend: 'up',
      change: '+50',
      distance: '12 km',
    },
    {
      name: 'Malegaon Mandi',
      nameHi: 'मालेगांव मंडी',
      location: 'Malegaon',
      locationHi: 'मालेगांव',
      price: 2120,
      trend: 'up',
      change: '+30',
      distance: '25 km',
    },
    {
      name: 'Yeola Market',
      nameHi: 'येओला मार्केट',
      location: 'Yeola',
      locationHi: 'येओला',
      price: 2100,
      trend: 'stable',
      change: '0',
      distance: '18 km',
    },
    {
      name: 'Sinnar APMC',
      nameHi: 'सिन्नर APMC',
      location: 'Sinnar',
      locationHi: 'सिन्नर',
      price: 2080,
      trend: 'down',
      change: '-20',
      distance: '30 km',
    },
    {
      name: 'Niphad Mandi',
      nameHi: 'निफाड मंडी',
      location: 'Niphad',
      locationHi: 'निफाड',
      price: 2050,
      trend: 'down',
      change: '-50',
      distance: '35 km',
    },
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-5 h-5 text-green-600" />;
      case 'down':
        return <TrendingDown className="w-5 h-5 text-red-600" />;
      default:
        return <Minus className="w-5 h-5 text-gray-600" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-[#E5E5E5] pb-6">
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
        <div className="flex-1">
          <h2 className="text-lg" style={{ fontFamily: 'Prata, serif' }}>
            {language === 'en' ? 'Market Mandi' : 'मार्केट मंडी'}
          </h2>
          <p className="text-xs opacity-90" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en' ? 'Live wheat prices (per quintal)' : 'लाइव गेहूं की कीमतें (प्रति क्विंटल)'}
          </p>
        </div>
      </div>

      {/* Market Summary */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-lg border border-gray-300 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
              {language === 'en' ? 'Average Price Today' : 'आज की औसत कीमत'}
            </h3>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-xs text-green-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>+2.3%</span>
            </div>
          </div>
          <p className="text-3xl mb-1" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
            ₹2,100
          </p>
          <p className="text-xs text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en' ? 'Per quintal • Updated 2 min ago' : 'प्रति क्विंटल • 2 मिनट पहले अपडेट किया गया'}
          </p>
        </div>
      </div>

      {/* Mandi List */}
      <div className="px-4 mt-4">
        <h3 className="text-sm text-gray-600 mb-3" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
          {language === 'en' ? 'Nearby Markets (APMCs)' : 'नजदीकी बाजार (APMC)'}
        </h3>
        <div className="space-y-3">
          {mandiList.map((mandi, index) => (
            <div key={index} className="bg-white rounded-lg border border-gray-300 p-4 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-base" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
                      {language === 'en' ? mandi.name : mandi.nameHi}
                    </h4>
                    {getTrendIcon(mandi.trend)}
                  </div>
                  <p className="text-xs text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                    {language === 'en' ? mandi.location : mandi.locationHi} • {mandi.distance}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl mb-1" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
                    ₹{mandi.price}
                  </p>
                  <p className={`text-xs ${getTrendColor(mandi.trend)}`} style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                    {mandi.trend === 'up' ? '+' : mandi.trend === 'stable' ? '' : ''}{mandi.change}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button className="flex-1 bg-[#0056B3] text-white py-2 px-3 rounded-lg text-sm hover:bg-[#004494] transition-colors flex items-center justify-center gap-2">
                  <Truck className="w-4 h-4" />
                  <span style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                    {language === 'en' ? 'Book Transport' : 'परिवहन बुक करें'}
                  </span>
                </button>
                <button className="border border-gray-300 text-gray-700 py-2 px-4 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                  <span style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                    {language === 'en' ? 'Details' : 'विवरण'}
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info Footer */}
      <div className="px-4 mt-4">
        <div className="bg-[#FFF9E6] border border-[#B8860B] rounded-lg p-3">
          <p className="text-xs text-gray-700" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en' 
              ? '💡 Prices are updated every 15 minutes. Book transport in advance for better rates.'
              : '💡 कीमतें हर 15 मिनट में अपडेट होती हैं। बेहतर दर���ं के लिए परिवहन पहले से बुक करें।'}
          </p>
        </div>
      </div>
    </div>
  );
};

const Mandi = () => {
  return (
    <AppProvider>
      <MandiContent />
    </AppProvider>
  );
};

export default Mandi;

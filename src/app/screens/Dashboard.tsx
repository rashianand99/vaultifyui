import { useNavigate } from 'react-router';
import { Wheat, IndianRupee, ShoppingCart, Shield, MessageCircle, CheckCircle } from 'lucide-react';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

const DashboardContent = () => {
  const navigate = useNavigate();
  const { language } = useApp();

  const features = [
    {
      icon: Wheat,
      title: language === 'en' ? 'Grain Ledger' : 'अनाज खाता',
      subtitle: language === 'en' ? '850 kg Wheat' : '850 किग्रा गेहूं',
      color: '#1B4332',
      path: '/mandi',
    },
    {
      icon: IndianRupee,
      title: language === 'en' ? 'Credit Line' : 'क्रेडिट लाइन',
      subtitle: language === 'en' ? '₹25,000 Available' : '₹25,000 उपलब्ध',
      color: '#B8860B',
      path: '/credit',
    },
    {
      icon: ShoppingCart,
      title: language === 'en' ? 'Market Mandi' : 'मार्केट मंडी',
      subtitle: language === 'en' ? 'Live Prices' : 'लाइव कीमतें',
      color: '#0056B3',
      path: '/mandi',
    },
    {
      icon: Shield,
      title: language === 'en' ? 'Insurance (PMFBY)' : 'बीमा (पीएमएफबीवाई)',
      subtitle: language === 'en' ? 'Active Coverage' : 'सक्रिय कवरेज',
      color: '#1B4332',
      path: '/dashboard',
    },
  ];

  return (
    <div className="min-h-screen bg-[#E5E5E5]">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-300 px-4 py-3 flex items-center justify-between">
        <OfflineStatus />
        <LanguageToggle />
      </div>

      {/* Header with Government Branding */}
      <div className="bg-[#1B4332] text-white px-6 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl mb-1" style={{ fontFamily: 'Prata, serif' }}>
              {language === 'en' ? 'Vaultify' : 'वॉल्टिफाई'}
            </h1>
            <p className="text-xs opacity-90" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
              {language === 'en' ? 'Government of India' : 'भारत सरकार'}
            </p>
          </div>
          <div className="w-12 h-12 bg-gradient-to-br from-[#FF9933] via-white to-[#138808] rounded-full flex items-center justify-center border-2 border-white">
            <div className="w-10 h-10 bg-white rounded-full"></div>
          </div>
        </div>
      </div>

      {/* User Profile Card */}
      <div className="px-6 -mt-8">
        <div className="bg-white rounded-lg border border-gray-300 p-4 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#1B4332] to-[#2d6a50] rounded-full flex items-center justify-center text-white text-2xl" style={{ fontFamily: 'Prata, serif' }}>
              R
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-lg" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
                  {language === 'en' ? 'Ramesh Kumar' : 'रमेश कुमार'}
                </h2>
                <CheckCircle className="w-5 h-5 text-green-600 fill-green-600" />
              </div>
              <p className="text-sm text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                {language === 'en' ? 'Farmer ID: MH/2024/45891' : 'किसान आईडी: MH/2024/45891'}
              </p>
              <p className="text-xs text-gray-500 mt-1" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                {language === 'en' ? 'Nashik District, Maharashtra' : 'नासिक जिला, महाराष्ट्र'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="px-6 mt-6">
        <h3 className="text-sm text-gray-600 mb-3" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
          {language === 'en' ? 'Services' : 'सेवाएं'}
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <button
                key={index}
                onClick={() => navigate(feature.path)}
                className="bg-white rounded-lg border border-gray-300 p-4 text-left hover:shadow-md transition-shadow"
              >
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
                  style={{ backgroundColor: `${feature.color}15` }}
                >
                  <Icon className="w-6 h-6" style={{ color: feature.color }} />
                </div>
                <h4 className="text-sm mb-1" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
                  {feature.title}
                </h4>
                <p className="text-xs text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                  {feature.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-6 mt-6">
        <div className="bg-white rounded-lg border border-gray-300 p-4">
          <h3 className="text-sm mb-3" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
            {language === 'en' ? 'This Month' : 'इस महीने'}
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-2xl mb-1" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>850</p>
              <p className="text-xs text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                {language === 'en' ? 'kg Stored' : 'किग्रा संग्रहित'}
              </p>
            </div>
            <div>
              <p className="text-2xl mb-1" style={{ fontFamily: 'Prata, serif', color: '#B8860B' }}>₹18K</p>
              <p className="text-xs text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                {language === 'en' ? 'Value' : 'मूल्य'}
              </p>
            </div>
            <div>
              <p className="text-2xl mb-1" style={{ fontFamily: 'Prata, serif', color: '#0056B3' }}>3</p>
              <p className="text-xs text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                {language === 'en' ? 'Transactions' : 'लेनदेन'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Sarathi AI Button */}
      <button
        onClick={() => navigate('/sarathi')}
        className="fixed bottom-6 right-6 w-16 h-16 bg-[#0056B3] rounded-full shadow-lg flex items-center justify-center hover:bg-[#004494] transition-colors"
        style={{ zIndex: 50 }}
      >
        <MessageCircle className="w-8 h-8 text-white" />
      </button>
      <div className="fixed bottom-24 right-6 bg-white border border-gray-300 rounded-lg px-3 py-2 shadow-sm" style={{ zIndex: 40 }}>
        <p className="text-xs whitespace-nowrap" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif', color: '#1B4332' }}>
          {language === 'en' ? 'Ask Sarathi' : 'सारथी से पूछें'}
        </p>
      </div>
    </div>
  );
};

const Dashboard = () => {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  );
};

export default Dashboard;

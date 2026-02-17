import { useNavigate } from 'react-router';
import { ArrowRight, CheckCircle, TrendingUp, Shield } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

const FinancialDNAContent = () => {
  const navigate = useNavigate();
  const { language, userName, smsEnabled, persona } = useApp();

  const getPersonaTitle = () => {
    switch (persona) {
      case 'farmer': return language === 'en' ? 'Farmer' : 'किसान';
      case 'salaried': return language === 'en' ? 'Senior Teacher' : 'वरिष्ठ शिक्षक';
      case 'merchant': return language === 'en' ? 'Merchant' : 'व्यापारी';
      case 'student': return language === 'en' ? 'Student' : 'छात्र';
      default: return language === 'en' ? 'Salaried Professional' : 'वेतनभोगी पेशेवर';
    }
  };

  const radarData = [
    {
      metric: language === 'en' ? 'Income\nStability' : 'आय\nस्थिरता',
      value: 85,
      fullMark: 100,
    },
    {
      metric: language === 'en' ? 'Expense\nControl' : 'व्यय\nनियंत्रण',
      value: 72,
      fullMark: 100,
    },
    {
      metric: language === 'en' ? 'Debt\nHealth' : 'ऋण\nस्वास्थ्य',
      value: 90,
      fullMark: 100,
    },
    {
      metric: language === 'en' ? 'Asset\nLiquidity' : 'संपत्ति\nतरलता',
      value: 65,
      fullMark: 100,
    },
    {
      metric: language === 'en' ? 'Risk\nAppetite' : 'जोखिम\nक्षमता',
      value: 55,
      fullMark: 100,
    },
  ];

  const autoBadges = [
    {
      icon: CheckCircle,
      text: language === 'en' ? 'Salary Detected on 1st' : '1 तारीख को वेतन का पता चला',
      color: '#008F58',
    },
    {
      icon: TrendingUp,
      text: language === 'en' ? 'Low Debt Ratio' : 'कम ऋण अनुपात',
      color: '#4A90E2',
    },
    {
      icon: Shield,
      text: language === 'en' ? 'High Savings Rate' : 'उच्च बचत दर',
      color: '#B8860B',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A192F] to-[#1a2f4a]">
      {/* Top Bar */}
      <div className="px-4 py-3 flex items-center justify-between">
        <OfflineStatus />
        <LanguageToggle />
      </div>

      {/* Header Card */}
      <div className="px-6 py-6">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6"
          style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3), inset 0 -4px 8px rgba(0, 0, 0, 0.2)' }}>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#008F58] to-[#00b56f] rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg"
              style={{ fontFamily: 'Prata, serif' }}>
              {userName.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl text-white" style={{ fontFamily: 'Prata, serif' }}>
                  {userName}
                </h2>
                <CheckCircle className="w-5 h-5 text-[#008F58]" fill="#008F58" />
              </div>
              <p className="text-sm text-white/70" style={{ fontFamily: 'Inter, sans-serif' }}>
                {getPersonaTitle()}
                {smsEnabled && (
                  <span className="ml-2 text-[#008F58]">
                    ({language === 'en' ? 'Verified via SMS' : 'SMS द्वारा सत्यापित'})
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Financial DNA Title */}
      <div className="px-6 mb-4">
        <h1 className="text-2xl text-white mb-1" style={{ fontFamily: 'Prata, serif' }}>
          {language === 'en' ? 'Your Financial DNA' : 'आपका वित्तीय DNA'}
        </h1>
        <p className="text-white/70 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
          {language === 'en' 
            ? 'AI-analyzed health across 5 dimensions'
            : '5 आयामों में AI-विश्लेषित स्वास्थ्य'}
        </p>
      </div>

      {/* Radar Chart */}
      <div className="px-6 mb-6">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6"
          style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3), inset 0 -4px 8px rgba(0, 0, 0, 0.2)' }}>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#ffffff40" />
              <PolarAngleAxis 
                dataKey="metric" 
                tick={{ fill: '#ffffff', fontSize: 11, fontFamily: 'Inter, sans-serif' }}
                style={{ whiteSpace: 'pre-line' }}
              />
              <PolarRadiusAxis 
                angle={90} 
                domain={[0, 100]} 
                tick={{ fill: '#ffffff80', fontSize: 10 }}
              />
              <Radar 
                name="Score" 
                dataKey="value" 
                stroke="#008F58" 
                fill="#008F58" 
                fillOpacity={0.6}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
          
          {/* Legend */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="w-3 h-3 bg-[#008F58] rounded-full"></div>
            <span className="text-xs text-white/70" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' ? 'Your Score' : 'आपका स्कोर'}
            </span>
          </div>
        </div>
      </div>

      {/* Auto-Badges */}
      <div className="px-6 mb-6">
        <h3 className="text-sm text-white/80 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
          {language === 'en' ? 'Smart Insights' : 'स्मार्ट अंतर्दृष्टि'}
        </h3>
        <div className="space-y-2">
          {autoBadges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-3 flex items-center gap-3"
              >
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${badge.color}30` }}
                >
                  <Icon className="w-5 h-5" style={{ color: badge.color }} />
                </div>
                <p className="flex-1 text-sm text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {badge.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Continue Button */}
      <div className="px-6 pb-8">
        <button
          onClick={() => navigate('/dashboard')}
          className="w-full bg-gradient-to-r from-[#008F58] to-[#00b56f] text-white py-4 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-105 active:scale-95"
          style={{ 
            fontFamily: 'Inter, sans-serif',
            boxShadow: '0 8px 20px rgba(0, 143, 88, 0.3), inset 0 -2px 4px rgba(0, 0, 0, 0.2)',
            minHeight: '60px',
          }}
        >
          <span>{language === 'en' ? 'Explore Your Dashboard' : 'अपना डैशबोर्ड देखें'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

const FinancialDNA = () => {
  return (
    <AppProvider>
      <FinancialDNAContent />
    </AppProvider>
  );
};

export default FinancialDNA;

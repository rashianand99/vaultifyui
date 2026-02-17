import { useNavigate } from 'react-router';
import { ArrowLeft, CreditCard, FileText, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

const CreditContent = () => {
  const navigate = useNavigate();
  const { language } = useApp();

  const creditScore = 75; // Out of 100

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
            {language === 'en' ? 'Credit Line' : 'क्रेडिट लाइन'}
          </h2>
          <p className="text-xs opacity-90" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en' ? 'Kisan Credit Card (KCC)' : 'किसान क्रेडिट कार्ड (KCC)'}
          </p>
        </div>
      </div>

      {/* Credit Health Gauge */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-lg border border-gray-300 p-6 shadow-sm">
          <h3 className="text-sm text-center mb-4" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
            {language === 'en' ? 'Credit Health' : 'क्रेडिट स्वास्थ्य'}
          </h3>
          
          {/* Semi-circle Gauge */}
          <div className="relative w-48 h-24 mx-auto mb-4">
            <svg viewBox="0 0 200 100" className="w-full h-full">
              {/* Background arc */}
              <path
                d="M 20 80 A 80 80 0 0 1 180 80"
                fill="none"
                stroke="#E5E5E5"
                strokeWidth="20"
                strokeLinecap="round"
              />
              {/* Progress arc */}
              <path
                d="M 20 80 A 80 80 0 0 1 180 80"
                fill="none"
                stroke={creditScore >= 70 ? '#1B4332' : creditScore >= 40 ? '#B8860B' : '#d4183d'}
                strokeWidth="20"
                strokeLinecap="round"
                strokeDasharray={`${(creditScore / 100) * 251.2} 251.2`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center pt-8">
              <div className="text-center">
                <p className="text-4xl mb-1" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
                  {creditScore}
                </p>
                <p className="text-xs text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                  {language === 'en' ? 'Good' : 'अच्छा'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-green-600 mb-2">
            <CheckCircle className="w-5 h-5" />
            <p className="text-sm" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
              {language === 'en' ? 'Eligible for loan' : 'लोन के लिए पात्र'}
            </p>
          </div>
          <p className="text-xs text-center text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en' 
              ? 'Based on your grain stock and repayment history'
              : 'आपके अनाज स्टॉक और पुनर्भुगतान इतिहास के आधार पर'}
          </p>
        </div>
      </div>

      {/* Available Credit */}
      <div className="px-4 mt-4">
        <div className="bg-gradient-to-br from-[#1B4332] to-[#2d6a50] rounded-lg p-6 shadow-sm text-white">
          <p className="text-sm opacity-90 mb-2" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en' ? 'Available Loan Amount' : 'उपलब्ध लोन राशि'}
          </p>
          <p className="text-4xl mb-1" style={{ fontFamily: 'Prata, serif' }}>
            ₹25,000
          </p>
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
              {language === 'en' ? 'Interest: 4% p.a.' : 'ब्याज: 4% प्रति वर्ष'}
            </span>
          </div>
        </div>
      </div>

      {/* Loan Details */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-lg border border-gray-300 p-4 shadow-sm">
          <h3 className="text-sm mb-3" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
            {language === 'en' ? 'Loan Details' : 'लोन विवरण'}
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <span className="text-sm text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                {language === 'en' ? 'Credit Limit' : 'क्रेडिट सीमा'}
              </span>
              <span className="text-sm" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
                ₹50,000
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <span className="text-sm text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                {language === 'en' ? 'Used Amount' : 'उपयोग की गई राशि'}
              </span>
              <span className="text-sm" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
                ₹25,000
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <span className="text-sm text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                {language === 'en' ? 'Next Due Date' : 'अगली देय तिथि'}
              </span>
              <span className="text-sm" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
                {language === 'en' ? '15 March 2026' : '15 मार्च 2026'}
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                {language === 'en' ? 'Outstanding Balance' : 'बकाया राशि'}
              </span>
              <span className="text-sm" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
                ₹12,500
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-4 mt-4 space-y-3">
        <button
          onClick={() => navigate('/confirmation')}
          className="w-full bg-[#0056B3] text-white py-4 rounded-lg hover:bg-[#004494] transition-colors flex items-center justify-center gap-2"
        >
          <CreditCard className="w-5 h-5" />
          <span style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en' ? 'Apply via KCC' : 'KCC के माध���यम से आवेदन करें'}
          </span>
        </button>

        <button className="w-full border-2 border-[#1B4332] text-[#1B4332] py-4 rounded-lg hover:bg-[#1B4332] hover:text-white transition-colors flex items-center justify-center gap-2">
          <FileText className="w-5 h-5" />
          <span style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en' ? 'View Loan History' : 'लोन इतिहास देखें'}
          </span>
        </button>
      </div>

      {/* Government Scheme Info */}
      <div className="px-4 mt-4">
        <div className="bg-[#E8F4F8] border border-[#0056B3] rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#0056B3] flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm mb-1" style={{ fontFamily: 'Prata, serif', color: '#0056B3' }}>
                {language === 'en' ? 'Government Scheme' : 'सरकारी योजना'}
              </h4>
              <p className="text-xs text-gray-700" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                {language === 'en'
                  ? 'This credit line is linked to your Kisan Credit Card under the PM-KISAN scheme with subsidized interest rates.'
                  : 'यह क्रेडिट लाइन PM-KISAN योजना के तहत आपके किसान क्रेडिट कार्ड से जुड़ी है जिसमें सब्सिडी वाली ब्याज दरें हैं।'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Credit = () => {
  return (
    <AppProvider>
      <CreditContent />
    </AppProvider>
  );
};

export default Credit;

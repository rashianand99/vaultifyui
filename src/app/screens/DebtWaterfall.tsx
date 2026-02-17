import { useNavigate } from 'react-router';
import { ArrowLeft, CreditCard, Home, GraduationCap, Tractor, Award, ExternalLink } from 'lucide-react';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

const DebtWaterfallContent = () => {
  const navigate = useNavigate();
  const { language, persona } = useApp();

  const loans = [
    {
      name: language === 'en' ? 'Home Loan' : 'गृह ऋण',
      icon: Home,
      amount: 4500000,
      outstanding: 3200000,
      emi: 38500,
      interestRate: 8.5,
      tenure: language === 'en' ? '18 years left' : '18 साल बाकी',
      color: '#4A90E2',
    },
    {
      name: language === 'en' ? 'Education Loan' : 'शिक्षा ऋण',
      icon: GraduationCap,
      amount: 800000,
      outstanding: 450000,
      emi: 12000,
      interestRate: 7.2,
      tenure: language === 'en' ? '4 years left' : '4 साल बाकी',
      color: '#B8860B',
    },
    {
      name: language === 'en' ? 'Personal Loan' : 'व्यक्तिगत ऋण',
      icon: CreditCard,
      amount: 200000,
      outstanding: 85000,
      emi: 8500,
      interestRate: 12.5,
      tenure: language === 'en' ? '11 months left' : '11 महीने बाकी',
      color: '#008F58',
    },
  ];

  const getSchemes = () => {
    const commonSchemes = [
      {
        name: language === 'en' ? 'PM Housing Subsidy' : 'पीएम हाउसिंग सब्सिडी',
        icon: Home,
        description: language === 'en' 
          ? 'Interest subsidy up to ₹2.67L on home loans'
          : 'गृह ऋण पर ₹2.67L तक ब्याज सब्सिडी',
        eligibility: language === 'en' ? 'Income < ₹18L/year' : 'आय < ₹18L/वर्ष',
        color: '#4A90E2',
        url: 'https://pmay-urban.gov.in/',
      },
      {
        name: language === 'en' ? 'Education Loan Interest Subsidy' : 'शिक्षा ऋण ब्याज सब्सिडी',
        icon: GraduationCap,
        description: language === 'en'
          ? 'Interest subsidy for economically weaker sections'
          : 'आर्थिक रूप से कमजोर वर्गों के लिए ब्याज सब्सिडी',
        eligibility: language === 'en' ? 'Income < ₹4.5L/year' : 'आय < ₹4.5L/वर्ष',
        color: '#B8860B',
        url: 'https://www.education.gov.in/',
      },
    ];

    if (persona === 'farmer') {
      commonSchemes.unshift({
        name: language === 'en' ? 'Kisan Credit Card (KCC)' : 'किसान क्रेडिट कार्ड (KCC)',
        icon: Tractor,
        description: language === 'en'
          ? 'Short-term crop loan at 4% interest (with subsidy)'
          : '4% ब्याज पर अल्पकालिक फसल ऋण (सब्सिडी के साथ)',
        eligibility: language === 'en' ? 'All farmers' : 'सभी किसान',
        color: '#008F58',
        url: 'https://pmkisan.gov.in/',
      });
    }

    return commonSchemes;
  };

  const totalOutstanding = loans.reduce((sum, loan) => sum + loan.outstanding, 0);
  const totalEMI = loans.reduce((sum, loan) => sum + loan.emi, 0);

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
              {language === 'en' ? 'Debt Management' : 'ऋण प्रबंधन'}
            </h2>
            <p className="text-xs text-white/70" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' ? 'Active loans & schemes' : 'सक्रिय ऋण और योजनाएं'}
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-2">
        {/* Summary Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6 shadow-lg"
          style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1), inset 0 -2px 4px rgba(0, 0, 0, 0.05)' }}>
          <h3 className="text-sm text-gray-600 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
            {language === 'en' ? 'Debt Overview' : 'ऋण अवलोकन'}
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'Total Outstanding' : 'कुल बकाया'}
              </p>
              <p className="text-2xl text-[#0A192F]" style={{ fontFamily: 'Prata, serif' }}>
                ₹{(totalOutstanding / 100000).toFixed(1)}L
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'Monthly EMI' : 'मासिक EMI'}
              </p>
              <p className="text-2xl text-[#0A192F]" style={{ fontFamily: 'Prata, serif' }}>
                ₹{totalEMI.toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        </div>

        {/* Waterfall Visualization */}
        <div className="mb-6">
          <h3 className="text-sm text-gray-600 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
            {language === 'en' ? 'Loan Waterfall' : 'ऋण वॉटरफॉल'}
          </h3>
          <div className="space-y-3">
            {loans.map((loan, index) => {
              const Icon = loan.icon;
              const percentage = (loan.outstanding / loan.amount) * 100;
              
              return (
                <div key={index} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm"
                  style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08), inset 0 -2px 4px rgba(0, 0, 0, 0.05)' }}>
                  <div className="flex items-start gap-4 mb-4">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${loan.color}20` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: loan.color }} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-base text-[#0A192F] mb-1" style={{ fontFamily: 'Prata, serif' }}>
                        {loan.name}
                      </h4>
                      <p className="text-xs text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {loan.tenure} • {loan.interestRate}% {language === 'en' ? 'p.a.' : 'प्रति वर्ष'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg text-[#0A192F]" style={{ fontFamily: 'Prata, serif' }}>
                        ₹{(loan.outstanding / 100000).toFixed(2)}L
                      </p>
                      <p className="text-xs text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {language === 'en' ? 'of' : 'में से'} ₹{(loan.amount / 100000).toFixed(1)}L
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-3">
                    <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all"
                        style={{ 
                          width: `${percentage}%`,
                          backgroundColor: loan.color,
                        }}
                      ></div>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {percentage.toFixed(1)}% {language === 'en' ? 'remaining' : 'शेष'}
                      </span>
                      <span className="text-xs" style={{ fontFamily: 'Inter, sans-serif', color: loan.color }}>
                        EMI: ₹{loan.emi.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Waterfall flow connector */}
                  {index < loans.length - 1 && (
                    <div className="flex justify-center mt-4">
                      <div className="w-0.5 h-6 bg-gray-200"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Government Schemes */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-5 h-5 text-[#008F58]" />
            <h3 className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' ? 'Govt Schemes You May Qualify For' : 'सरकारी योजनाएं जिनके लिए आप योग्य हो सकते हैं'}
            </h3>
          </div>
          <div className="space-y-3">
            {getSchemes().map((scheme, index) => {
              const Icon = scheme.icon;
              return (
                <div key={index} className="bg-white rounded-2xl border-2 border-gray-200 p-5 shadow-sm hover:border-[#008F58] transition-all"
                  style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)' }}>
                  <div className="flex items-start gap-4 mb-3">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${scheme.color}20` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: scheme.color }} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-base text-[#0A192F] mb-1" style={{ fontFamily: 'Prata, serif' }}>
                        {scheme.name}
                      </h4>
                      <p className="text-sm text-gray-700 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {scheme.description}
                      </p>
                      <div className="inline-block bg-[#008F58]/10 border border-[#008F58]/30 rounded-lg px-2 py-1">
                        <p className="text-xs text-[#008F58]" style={{ fontFamily: 'Inter, sans-serif' }}>
                          ✓ {scheme.eligibility}
                        </p>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => window.open(scheme.url, '_blank')}
                    className="w-full bg-gradient-to-r from-[#008F58] to-[#00b56f] text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                    style={{ 
                      fontFamily: 'Inter, sans-serif',
                      boxShadow: '0 4px 12px rgba(0, 143, 88, 0.3)',
                    }}
                  >
                    <span>{language === 'en' ? 'Apply Now' : 'अभी आवेदन करें'}</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const DebtWaterfall = () => {
  return (
    <AppProvider>
      <DebtWaterfallContent />
    </AppProvider>
  );
};

export default DebtWaterfall;

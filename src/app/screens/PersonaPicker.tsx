import { useNavigate } from 'react-router';
import { Wheat, Briefcase, Store, GraduationCap } from 'lucide-react';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

const PersonaPickerContent = () => {
  const navigate = useNavigate();
  const { language, setPersona } = useApp();

  const personas = [
    {
      id: 'farmer' as const,
      icon: Wheat,
      title: language === 'en' ? 'Farmer' : 'किसान',
      subtitle: language === 'en' ? 'Grain banking & crop loans' : 'अनाज बैंकिंग और फसल ऋण',
      emoji: '🌾',
      color: '#008F58',
      gradient: 'from-[#008F58] to-[#00b56f]',
    },
    {
      id: 'salaried' as const,
      icon: Briefcase,
      title: language === 'en' ? 'Salaried' : 'वेतनभोगी',
      subtitle: language === 'en' ? 'Auto-salary tracking & investments' : 'ऑटो-वेतन ट्रैकिंग और निवेश',
      emoji: '🏫',
      color: '#0A192F',
      gradient: 'from-[#0A192F] to-[#1a2f4a]',
    },
    {
      id: 'merchant' as const,
      icon: Store,
      title: language === 'en' ? 'Merchant' : 'व्यापारी',
      subtitle: language === 'en' ? 'Business ledger & cash flow' : 'व्यापार खाता बही और नकदी प्रवाह',
      emoji: '🏪',
      color: '#B8860B',
      gradient: 'from-[#B8860B] to-[#d4a917]',
    },
    {
      id: 'student' as const,
      icon: GraduationCap,
      title: language === 'en' ? 'Student' : 'छात्र',
      subtitle: language === 'en' ? 'Savings & education loans' : 'बचत और शिक्षा ऋण',
      emoji: '🎓',
      color: '#4A90E2',
      gradient: 'from-[#4A90E2] to-[#67a3f0]',
    },
  ];

  const handlePersonaSelect = (personaId: typeof personas[0]['id']) => {
    setPersona(personaId);
    navigate('/smart-scan');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A192F] to-[#1a2f4a] flex flex-col">
      {/* Top Bar */}
      <div className="px-4 py-3 flex items-center justify-between">
        <OfflineStatus />
        <LanguageToggle />
      </div>

      {/* Header */}
      <div className="px-6 py-6">
        <h1 className="text-3xl mb-2 text-white" style={{ fontFamily: 'Prata, serif' }}>
          {language === 'en' ? 'Welcome to Vaultify' : 'वॉल्टिफाई में आपका स्वागत है'}
        </h1>
        <p className="text-white/70" style={{ fontFamily: 'Inter, sans-serif' }}>
          {language === 'en' 
            ? 'Choose your financial profile to get started'
            : 'शुरू करने के लिए अपनी वित्तीय प्रोफ़ाइल चुनें'}
        </p>
      </div>

      {/* Persona Cards */}
      <div className="flex-1 px-6 pb-8 space-y-4">
        {personas.map((persona) => {
          const Icon = persona.icon;
          return (
            <button
              key={persona.id}
              onClick={() => handlePersonaSelect(persona.id)}
              className="w-full bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all transform hover:scale-105 active:scale-95 text-left"
              style={{ 
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3), inset 0 -4px 8px rgba(0, 0, 0, 0.2)',
                minHeight: '120px',
              }}
            >
              <div className="flex items-center gap-4">
                {/* Icon Circle */}
                <div 
                  className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${persona.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}
                  style={{ boxShadow: `0 8px 16px ${persona.color}40` }}
                >
                  <Icon className="w-10 h-10 text-white" strokeWidth={2} />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{persona.emoji}</span>
                    <h3 className="text-xl text-white" style={{ fontFamily: 'Prata, serif' }}>
                      {persona.title}
                    </h3>
                  </div>
                  <p className="text-sm text-white/70" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {persona.subtitle}
                  </p>
                </div>

                {/* Arrow */}
                <div className="text-white/50">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* System Note */}
      <div className="px-6 pb-6">
        <div className="bg-[#008F58]/20 backdrop-blur-md border border-[#008F58]/40 rounded-xl p-4">
          <p className="text-xs text-white/90" style={{ fontFamily: 'Inter, sans-serif' }}>
            {language === 'en'
              ? '💡 Next: You\'ll be asked to enable Smart-Scan for automatic transaction tracking'
              : '💡 अगला: स्वचालित लेनदेन ट्रैकिंग के लिए स्मार्ट-स्कैन सक्षम करने के लिए कहा जाएगा'}
          </p>
        </div>
      </div>
    </div>
  );
};

const PersonaPicker = () => {
  return (
    <AppProvider>
      <PersonaPickerContent />
    </AppProvider>
  );
};

export default PersonaPicker;

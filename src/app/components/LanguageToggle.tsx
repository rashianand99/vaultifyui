import { useApp } from '../context/AppContext';

export const LanguageToggle = () => {
  const { language, setLanguage } = useApp();

  return (
    <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-1 py-1">
      <button
        onClick={() => setLanguage('en')}
        className={`px-4 py-1.5 rounded-full transition-all ${
          language === 'en'
            ? 'bg-white text-[#0A192F] shadow-md'
            : 'text-white/70'
        }`}
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('hi')}
        className={`px-4 py-1.5 rounded-full transition-all ${
          language === 'hi'
            ? 'bg-white text-[#0A192F] shadow-md'
            : 'text-white/70'
        }`}
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        हिं
      </button>
    </div>
  );
};

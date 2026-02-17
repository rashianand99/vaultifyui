import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Fingerprint, Shield } from 'lucide-react';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

const SovereignEntryContent = () => {
  const [aadharPan, setAadharPan] = useState('');
  const [useBiometric, setUseBiometric] = useState(false);
  const navigate = useNavigate();
  const { language } = useApp();

  const handleLogin = () => {
    if (useBiometric || aadharPan.length >= 10) {
      navigate('/persona');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A192F] to-[#1a2f4a] flex flex-col">
      {/* Top Bar */}
      <div className="px-4 py-3 flex items-center justify-between">
        <OfflineStatus />
        <LanguageToggle />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        {/* Official Seal */}
        <div className="mb-8 text-center">
          <div className="w-28 h-28 mx-auto mb-6 relative">
            {/* Ashoka Chakra inspired design */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF9933] via-white to-[#138808] rounded-full opacity-90"></div>
            <div className="absolute inset-2 bg-[#0A192F] rounded-full flex items-center justify-center">
              <Shield className="w-12 h-12 text-[#008F58]" strokeWidth={1.5} />
            </div>
          </div>
          <h1 className="text-3xl mb-2 text-white" style={{ fontFamily: 'Prata, serif' }}>
            Vaultify
          </h1>
          <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-4 py-2">
            <p className="text-sm text-white/90" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' ? 'Government of India' : 'भारत सरकार'}
            </p>
            <p className="text-xs text-white/70 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' ? 'National Financial Super-App' : 'राष्ट्रीय वित्तीय सुपर-ऐप'}
            </p>
          </div>
        </div>

        {/* Login Card - Tactile Glass */}
        <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
          <h2 className="text-xl mb-6 text-center text-white" style={{ fontFamily: 'Prata, serif' }}>
            {language === 'en' ? 'Secure Entry' : 'सुरक्षित प्रवेश'}
          </h2>

          {/* Aadhar/PAN Input */}
          <div className="mb-6">
            <label className="block text-sm mb-2 text-white/80" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' ? 'Aadhar or PAN Number' : 'आधार या पैन नंबर'}
            </label>
            <input
              type="text"
              value={aadharPan}
              onChange={(e) => {
                const value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
                setAadharPan(value);
              }}
              placeholder={language === 'en' ? 'Enter Aadhar/PAN' : 'आधार/पैन दर्ज करें'}
              className="w-full px-4 py-4 bg-white/90 backdrop-blur-sm border-2 border-white/30 rounded-xl text-[#0A192F] text-lg tracking-wider focus:border-[#008F58] focus:outline-none shadow-inner transition-all"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
          </div>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-white/30"></div>
            <span className="px-4 text-sm text-white/60" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' ? 'OR' : 'या'}
            </span>
            <div className="flex-1 border-t border-white/30"></div>
          </div>

          {/* Biometric Toggle - Massive 3D Button */}
          <button
            onClick={() => {
              setUseBiometric(!useBiometric);
              if (!useBiometric) {
                setTimeout(() => handleLogin(), 500);
              }
            }}
            className={`w-full p-6 rounded-2xl transition-all transform ${
              useBiometric
                ? 'bg-[#008F58] shadow-lg shadow-[#008F58]/50 scale-95'
                : 'bg-white/20 hover:bg-white/30 hover:scale-105'
            } border-2 ${useBiometric ? 'border-[#008F58]' : 'border-white/30'}`}
            style={{ 
              boxShadow: useBiometric 
                ? '0 20px 40px rgba(0, 143, 88, 0.3), inset 0 -4px 8px rgba(0, 0, 0, 0.2)' 
                : '0 8px 16px rgba(255, 255, 255, 0.1), inset 0 -4px 8px rgba(0, 0, 0, 0.2)'
            }}
          >
            <Fingerprint className={`w-16 h-16 mx-auto mb-3 ${useBiometric ? 'text-white' : 'text-white/70'}`} />
            <p className={`text-lg ${useBiometric ? 'text-white' : 'text-white/90'}`} style={{ fontFamily: 'Prata, serif' }}>
              {language === 'en' ? 'Face-ID / Thumbprint' : 'फेस-आईडी / अंगूठे का निशान'}
            </p>
            <p className="text-xs text-white/70 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' ? 'Tap to authenticate' : 'प्रमाणीकरण के लिए टैप करें'}
            </p>
          </button>

          {/* Submit Button */}
          {!useBiometric && (
            <button
              onClick={handleLogin}
              disabled={aadharPan.length < 10}
              className="w-full mt-6 bg-gradient-to-r from-[#008F58] to-[#00b56f] text-white py-4 rounded-xl hover:shadow-lg hover:shadow-[#008F58]/30 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed transition-all transform hover:scale-105 active:scale-95"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                boxShadow: '0 8px 20px rgba(0, 143, 88, 0.3), inset 0 -2px 4px rgba(0, 0, 0, 0.2)'
              }}
            >
              {language === 'en' ? 'Proceed Securely' : 'सुरक्षित रूप से आगे बढ़ें'}
            </button>
          )}
        </div>

        {/* Footer */}
        <p className="text-xs text-white/50 mt-8 text-center max-w-md" style={{ fontFamily: 'Inter, sans-serif' }}>
          {language === 'en' 
            ? '🔒 Your data is encrypted with AES-256 under Government of India security protocols'
            : '🔒 आपका डेटा भारत सरकार सुरक्षा प्रोटोकॉल के तहत AES-256 से एन्क्रिप्टेड है'}
        </p>
      </div>
    </div>
  );
};

const SovereignEntry = () => {
  return (
    <AppProvider>
      <SovereignEntryContent />
    </AppProvider>
  );
};

export default SovereignEntry;

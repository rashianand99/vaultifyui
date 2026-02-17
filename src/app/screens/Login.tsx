import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Fingerprint } from 'lucide-react';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

const LoginContent = () => {
  const [aadharNumber, setAadharNumber] = useState('');
  const navigate = useNavigate();
  const { language } = useApp();

  const handleGetOTP = () => {
    if (aadharNumber.length === 12) {
      navigate('/dashboard');
    }
  };

  const handleBiometric = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#E5E5E5] flex flex-col">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-300 px-4 py-3 flex items-center justify-between">
        <OfflineStatus />
        <LanguageToggle />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        {/* Government Seal */}
        <div className="mb-8 text-center">
          <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-[#FF9933] via-white to-[#138808] rounded-full flex items-center justify-center border-4 border-[#1B4332]">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
              <div className="w-16 h-16 bg-[#1B4332] rounded-full flex items-center justify-center">
                <span className="text-[#B8860B] text-2xl" style={{ fontFamily: 'Prata, serif' }}>V</span>
              </div>
            </div>
          </div>
          <h1 className="text-2xl mb-1" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
            {language === 'en' ? 'Vaultify' : 'वॉल्टिफाई'}
          </h1>
          <p className="text-sm text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en' ? 'Government of India' : 'भारत सरकार'}
          </p>
          <p className="text-xs text-gray-500 mt-1" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en' ? 'National Digital Grain Banking' : 'राष्ट्रीय डिजिटल अनाज बैंकिंग'}
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white w-full max-w-md rounded-lg border border-gray-300 p-6 shadow-sm">
          <h2 className="text-xl mb-6 text-center" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
            {language === 'en' ? 'Secure Login' : 'सुरक्षित लॉगिन'}
          </h2>

          {/* Aadhar Input */}
          <div className="mb-6">
            <label className="block text-sm mb-2 text-gray-700" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
              {language === 'en' ? 'Aadhar Number' : 'आधार नंबर'}
            </label>
            <input
              type="text"
              value={aadharNumber}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 12);
                setAadharNumber(value);
              }}
              placeholder={language === 'en' ? 'Enter 12-digit Aadhar' : '12-अंक आधार दर्ज करें'}
              className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg bg-white text-lg tracking-wider focus:border-[#0056B3] focus:outline-none"
              style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}
              maxLength={12}
            />
          </div>

          {/* Get OTP Button */}
          <button
            onClick={handleGetOTP}
            disabled={aadharNumber.length !== 12}
            className="w-full bg-[#0056B3] text-white py-4 rounded-lg mb-4 hover:bg-[#004494] disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}
          >
            {language === 'en' ? 'Get OTP' : 'ओ.टी.पी प्राप्त करें'}
          </button>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="px-4 text-sm text-gray-500" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
              {language === 'en' ? 'OR' : 'या'}
            </span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          {/* Biometric Login */}
          <button
            onClick={handleBiometric}
            className="w-full border-2 border-[#1B4332] text-[#1B4332] py-4 rounded-lg flex items-center justify-center gap-3 hover:bg-[#1B4332] hover:text-white transition-colors"
            style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}
          >
            <Fingerprint className="w-6 h-6" />
            <span>{language === 'en' ? 'Quick Biometric Login' : 'त्वरित बायोमेट्रिक लॉगिन'}</span>
          </button>
        </div>

        {/* Footer */}
        <p className="text-xs text-gray-500 mt-6 text-center max-w-md" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
          {language === 'en' 
            ? 'Your data is encrypted and secured under Government of India protocols'
            : 'आपका डेटा भारत सरकार के प्रोटोकॉल के तहत एन्क्रिप्टेड और सुरक्षित है'}
        </p>
      </div>
    </div>
  );
};

const Login = () => {
  return (
    <AppProvider>
      <LoginContent />
    </AppProvider>
  );
};

export default Login;

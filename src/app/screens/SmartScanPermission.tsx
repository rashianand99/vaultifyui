import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Mail, Lock, Zap, Shield, CheckCircle, XCircle } from 'lucide-react';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

const SmartScanPermissionContent = () => {
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();
  const { language, setSmsEnabled } = useApp();

  const handleAllow = () => {
    setIsAnimating(true);
    setSmsEnabled(true);
    setTimeout(() => {
      navigate('/financial-dna');
    }, 2000);
  };

  const handleSkip = () => {
    navigate('/financial-dna');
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
        {/* Animated Visual */}
        <div className="relative w-64 h-64 mb-8">
          {/* Vault */}
          <div className={`absolute right-0 top-1/2 -translate-y-1/2 w-32 h-40 bg-gradient-to-br from-[#008F58] to-[#00b56f] rounded-2xl shadow-2xl transition-all duration-1000 ${
            isAnimating ? 'scale-110 shadow-[#008F58]/50' : ''
          }`}
          style={{ 
            boxShadow: '0 20px 40px rgba(0, 143, 88, 0.3), inset 0 -4px 8px rgba(0, 0, 0, 0.2)'
          }}>
            <div className="absolute inset-0 flex items-center justify-center">
              <Lock className={`w-12 h-12 text-white transition-transform duration-500 ${
                isAnimating ? 'scale-0' : 'scale-100'
              }`} />
              <Shield className={`absolute w-12 h-12 text-white transition-all duration-500 ${
                isAnimating ? 'scale-100 rotate-0' : 'scale-0 rotate-180'
              }`} />
            </div>
          </div>

          {/* Envelope with animation */}
          <div className={`absolute left-0 top-1/2 -translate-y-1/2 transition-all duration-1000 ${
            isAnimating ? 'translate-x-32 scale-75 opacity-0' : 'translate-x-0 scale-100 opacity-100'
          }`}>
            <div className="w-24 h-16 bg-white/10 backdrop-blur-xl border-2 border-white/30 rounded-lg shadow-xl relative">
              <Mail className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 text-white/80" />
              <Zap className="absolute -top-2 -right-2 w-6 h-6 text-[#FFD700]" />
            </div>
          </div>
        </div>

        {/* Title & Description */}
        <div className="text-center mb-8 max-w-md">
          <h1 className="text-2xl mb-3 text-white" style={{ fontFamily: 'Prata, serif' }}>
            {language === 'en' ? 'Enable Auto-Update?' : 'ऑटो-अपडेट सक्षम करें?'}
          </h1>
          <p className="text-white/80 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
            {language === 'en'
              ? 'Vaultify will securely scan Salary SMS and Bank Alerts to build your real-time ledger. No manual entry required.'
              : 'वॉल्टिफाई आपका रीयल-टाइम खाता बनाने के लिए वेतन SMS और बैंक अलर्ट को सुरक्षित रूप से स्कैन करेगा। कोई मैन्युअल एंट्री आवश्यक नहीं।'}
          </p>
        </div>

        {/* Feature Cards */}
        <div className="w-full max-w-md space-y-3 mb-8">
          {[
            {
              icon: Zap,
              title: language === 'en' ? 'Zero Manual Entry' : 'शून्य मैन्युअल एंट्री',
              description: language === 'en' ? 'Auto-detect all transactions' : 'सभी लेनदेन ऑटो-पहचानें',
            },
            {
              icon: Shield,
              title: language === 'en' ? 'Bank-Grade Security' : 'बैंक-ग्रेड सुरक्षा',
              description: language === 'en' ? 'AES-256 encrypted scanning' : 'AES-256 एन्क्रिप्टेड स्कैनिंग',
            },
            {
              icon: CheckCircle,
              title: language === 'en' ? 'Smart Categories' : 'स्मार्ट श्रेणियां',
              description: language === 'en' ? 'AI-powered expense sorting' : 'AI-संचालित व्यय छंटाई',
            },
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4 flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-[#008F58]/30 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#008F58]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm text-white mb-0.5" style={{ fontFamily: 'Prata, serif' }}>
                    {feature.title}
                  </h3>
                  <p className="text-xs text-white/60" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-md space-y-3">
          <button
            onClick={handleAllow}
            disabled={isAnimating}
            className="w-full bg-gradient-to-r from-[#008F58] to-[#00b56f] text-white py-4 rounded-xl transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50"
            style={{ 
              fontFamily: 'Inter, sans-serif',
              boxShadow: '0 8px 20px rgba(0, 143, 88, 0.3), inset 0 -2px 4px rgba(0, 0, 0, 0.2)',
              minHeight: '60px',
            }}
          >
            {isAnimating ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                {language === 'en' ? 'Securing Access...' : 'एक्सेस सुरक्षित किया जा रहा है...'}
              </span>
            ) : (
              language === 'en' ? 'Allow Secure Access' : 'सुरक्षित एक्सेस की अनुमति दें'
            )}
          </button>

          <button
            onClick={handleSkip}
            disabled={isAnimating}
            className="w-full bg-white/10 backdrop-blur-xl border border-white/20 text-white py-4 rounded-xl hover:bg-white/20 transition-all disabled:opacity-50"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {language === 'en' ? 'Skip for Now' : 'अभी के लिए छोड़ें'}
          </button>
        </div>

        {/* Privacy Note */}
        <p className="text-xs text-white/50 mt-6 text-center max-w-md" style={{ fontFamily: 'Inter, sans-serif' }}>
          {language === 'en'
            ? '🔒 Your SMS data never leaves your device. Only transaction metadata is processed locally.'
            : '🔒 आपका SMS डेटा कभी भी आपके डिवाइस से बाहर नहीं जाता। केवल लेनदेन मेटाडेटा स्थानीय रूप से संसाधित किया जाता है।'}
        </p>
      </div>
    </div>
  );
};

const SmartScanPermission = () => {
  return (
    <AppProvider>
      <SmartScanPermissionContent />
    </AppProvider>
  );
};

export default SmartScanPermission;

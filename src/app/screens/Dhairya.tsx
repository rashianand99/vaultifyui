import { useState } from 'react';
import { useNavigate } from 'react-router';
import { AlertTriangle, ChevronRight, CheckCircle, Shield } from 'lucide-react';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

const DhairyaContent = () => {
  const navigate = useNavigate();
  const { language } = useApp();
  const [sliderPosition, setSliderPosition] = useState(0);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const amount = 15000;
  const recipient = language === 'en' ? 'Nifty 50 ETF Investment' : 'निफ्टी 50 ETF निवेश';

  const handleSliderStart = (e: React.TouchEvent | React.MouseEvent) => {
    setIsDragging(true);
    // Add haptic feedback simulation
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
  };

  const handleSliderMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDragging) return;

    const container = document.getElementById('slider-container');
    if (!container) return;

    const rect = container.getBoundingClientRect();
    let clientX = 0;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = e.clientX;
    }

    const position = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setSliderPosition(position);

    // Heavy haptic at milestones
    if (navigator.vibrate && (position > 25 && position < 27) || (position > 50 && position < 52) || (position > 75 && position < 77)) {
      navigator.vibrate(20);
    }

    if (position > 95) {
      setIsConfirmed(true);
      setIsDragging(false);
      if (navigator.vibrate) {
        navigator.vibrate([50, 100, 50]);
      }
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    }
  };

  const handleSliderEnd = () => {
    if (!isConfirmed && sliderPosition < 95) {
      setSliderPosition(0);
    }
    setIsDragging(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-100 flex flex-col">
      {/* Top Bar */}
      <div className="px-4 py-3 flex items-center justify-between bg-white/50 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-amber-600" />
          <span className="text-xs text-amber-700" style={{ fontFamily: 'Inter, sans-serif' }}>
            {language === 'en' ? 'Security Check' : 'सुरक्षा जांच'}
          </span>
        </div>
        <LanguageToggle />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        {/* Warning Icon with pulse animation */}
        <div className="relative w-24 h-24 mb-6">
          <div className="absolute inset-0 bg-amber-400 rounded-full opacity-20 animate-ping"></div>
          <div className="relative w-24 h-24 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center border-4 border-white shadow-2xl">
            <AlertTriangle className="w-12 h-12 text-white" strokeWidth={2.5} />
          </div>
        </div>

        {/* Dhairya Message */}
        <h1 className="text-3xl text-center mb-2" style={{ fontFamily: 'Prata, serif', color: '#0A192F' }}>
          {language === 'en' ? 'Wait!' : 'रुकिए!'}
        </h1>
        <p className="text-center text-gray-700 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
          {language === 'en' 
            ? 'High-value transaction detected'
            : 'उच्च-मूल्य लेनदेन का पता चला'}
        </p>
        <p className="text-center text-sm text-gray-600 mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
          {language === 'en' 
            ? 'Please verify before proceeding'
            : 'आगे बढ़ने से पहले कृपया सत्यापित करें'}
        </p>

        {/* Transaction Summary Card - Tactile Glass */}
        <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border-2 border-amber-300 rounded-3xl p-6 mb-8 shadow-2xl"
          style={{ boxShadow: '0 20px 60px rgba(245, 158, 11, 0.3), inset 0 -4px 12px rgba(0, 0, 0, 0.1)' }}>
          <h2 className="text-sm text-gray-600 mb-4 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
            {language === 'en' ? 'Transaction Summary' : 'लेनदेन सारांश'}
            <br />
            <span className="text-xs">
              {language === 'en' ? 'राशि / Amount' : 'राशि / Amount'}
            </span>
          </h2>

          {/* Amount - Large & Bold */}
          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl p-5 mb-5 text-center border border-amber-200">
            <p className="text-5xl mb-2" style={{ fontFamily: 'Prata, serif', color: '#0A192F' }}>
              ₹{amount.toLocaleString('en-IN')}
            </p>
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-amber-700" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'Amount exceeds ₹10,000' : 'राशि ₹10,000 से अधिक'}
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <span className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'To / प्राप्तकर्ता' : 'को / Recipient'}
              </span>
              <span className="text-sm text-right font-medium text-[#0A192F]" style={{ fontFamily: 'Inter, sans-serif' }}>
                {recipient}
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <span className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'Fee / शुल्क' : 'शुल्क / Fee'}
              </span>
              <span className="text-sm font-medium text-[#008F58]" style={{ fontFamily: 'Inter, sans-serif' }}>
                ₹0
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <span className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'Transaction ID' : 'लेनदेन ID'}
              </span>
              <span className="text-xs text-gray-500" style={{ fontFamily: 'monospace' }}>
                VLT{Date.now().toString().slice(-10)}
              </span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-sm font-medium text-[#0A192F]" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'Total / कुल' : 'कुल / Total'}
              </span>
              <span className="text-lg font-medium text-[#0A192F]" style={{ fontFamily: 'Prata, serif' }}>
                ₹{amount.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

        {/* Slider Confirmation - Heavy Tactile */}
        {!isConfirmed ? (
          <div className="w-full max-w-md">
            <p className="text-sm text-center text-gray-700 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' 
                ? 'Slide right to confirm / पुष्टि करने के लिए दाएं स्लाइड करें'
                : 'पुष्टि करने के लिए दाएं स्लाइड करें / Slide right to confirm'}
            </p>
            
            <div
              id="slider-container"
              className="relative h-20 bg-white/80 backdrop-blur-xl border-3 border-[#0A192F] rounded-full overflow-hidden shadow-xl"
              style={{ boxShadow: '0 8px 24px rgba(10, 25, 47, 0.2), inset 0 4px 8px rgba(0, 0, 0, 0.1)' }}
              onMouseMove={handleSliderMove}
              onMouseUp={handleSliderEnd}
              onMouseLeave={handleSliderEnd}
              onTouchMove={handleSliderMove}
              onTouchEnd={handleSliderEnd}
            >
              {/* Background Progress */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#008F58] to-[#00b56f] opacity-30 transition-all"
                style={{ width: `${sliderPosition}%` }}
              ></div>

              {/* Milestones */}
              <div className="absolute inset-0 flex items-center justify-around px-4 pointer-events-none">
                {[25, 50, 75].map((milestone) => (
                  <div 
                    key={milestone}
                    className={`w-1 h-10 rounded-full transition-all ${
                      sliderPosition > milestone ? 'bg-[#008F58]' : 'bg-gray-300'
                    }`}
                  ></div>
                ))}
              </div>

              {/* Slider Button - 3D Pressable */}
              <div
                className="absolute top-2 left-2 bottom-2 w-16 bg-gradient-to-br from-[#0A192F] to-[#1a2f4a] rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing transition-all shadow-2xl"
                style={{ 
                  left: `calc(${sliderPosition}% - ${sliderPosition * 0.16}%)`,
                  cursor: isDragging ? 'grabbing' : 'grab',
                  boxShadow: isDragging 
                    ? '0 4px 8px rgba(0, 0, 0, 0.3), inset 0 2px 4px rgba(0, 0, 0, 0.2)' 
                    : '0 8px 16px rgba(0, 0, 0, 0.3), inset 0 -2px 4px rgba(0, 0, 0, 0.2)',
                  transform: isDragging ? 'scale(0.95)' : 'scale(1)',
                }}
                onMouseDown={handleSliderStart}
                onTouchStart={handleSliderStart}
              >
                <ChevronRight className="w-7 h-7 text-white" strokeWidth={3} />
                <ChevronRight className="w-7 h-7 text-white -ml-4" strokeWidth={3} />
              </div>

              {/* Instruction Text */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <p 
                  className="text-sm font-medium transition-opacity"
                  style={{ 
                    fontFamily: 'Inter, sans-serif',
                    color: '#0A192F',
                    opacity: sliderPosition > 60 ? 0 : 1,
                  }}
                >
                  {language === 'en' ? 'Slide to Proceed' : 'आगे बढ़ने के लिए स्लाइड करें'}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-md bg-gradient-to-br from-[#008F58] to-[#00b56f] rounded-3xl p-8 text-center shadow-2xl"
            style={{ boxShadow: '0 20px 60px rgba(0, 143, 88, 0.4)' }}>
            <CheckCircle className="w-20 h-20 text-white mx-auto mb-4 animate-bounce" />
            <h3 className="text-2xl text-white mb-2" style={{ fontFamily: 'Prata, serif' }}>
              {language === 'en' ? 'Confirmed!' : 'पुष्ट!'}
            </h3>
            <p className="text-white/90 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' 
                ? 'Processing transaction...'
                : 'लेनदेन प्रक्रिया में...'}
            </p>
          </div>
        )}

        {/* Cancel Button */}
        {!isConfirmed && (
          <button
            onClick={() => navigate('/dashboard')}
            className="mt-6 text-gray-600 hover:text-gray-800 transition-colors py-2 px-6"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {language === 'en' ? 'Cancel Transaction / लेनदेन रद्द करें' : 'लेनदेन रद्द करें / Cancel Transaction'}
          </button>
        )}
      </div>

      {/* Footer Security Note */}
      <div className="px-6 pb-6">
        <div className="bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl p-4 shadow-sm">
          <p className="text-xs text-gray-700 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
            {language === 'en'
              ? '🔒 Secured by AES-256 encryption under Government of India protocols'
              : '🔒 भारत सरकार प्रोटोकॉल के तहत AES-256 एन्क्रिप्शन द्वारा सुरक्षित'}
          </p>
        </div>
      </div>
    </div>
  );
};

const Dhairya = () => {
  return (
    <AppProvider>
      <DhairyaContent />
    </AppProvider>
  );
};

export default Dhairya;

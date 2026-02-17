import { useState } from 'react';
import { useNavigate } from 'react-router';
import { AlertTriangle, ChevronRight, CheckCircle } from 'lucide-react';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

const ConfirmationContent = () => {
  const navigate = useNavigate();
  const { language } = useApp();
  const [sliderPosition, setSliderPosition] = useState(0);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const amount = 10000;
  const recipient = language === 'en' ? 'KCC Loan Account' : 'KCC लोन खाता';

  const handleSliderStart = (e: React.TouchEvent | React.MouseEvent) => {
    setIsDragging(true);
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

    if (position > 90) {
      setIsConfirmed(true);
      setIsDragging(false);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    }
  };

  const handleSliderEnd = () => {
    if (!isConfirmed) {
      setSliderPosition(0);
    }
    setIsDragging(false);
  };

  return (
    <div className="min-h-screen bg-amber-50 flex flex-col">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-300 px-4 py-3 flex items-center justify-between">
        <OfflineStatus />
        <LanguageToggle />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        {/* Warning Icon */}
        <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mb-6 border-4 border-amber-400">
          <AlertTriangle className="w-10 h-10 text-amber-600" />
        </div>

        {/* Dhairya Message */}
        <h1 className="text-2xl text-center mb-2" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
          {language === 'en' ? 'Wait, Ramesh!' : 'रुकिए, रमेश!'}
        </h1>
        <p className="text-center text-gray-700 mb-8" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
          {language === 'en' 
            ? 'Please verify your transaction details'
            : 'कृपया अपने लेनदेन विवरण की जांच करें'}
        </p>

        {/* Transaction Summary Card */}
        <div className="bg-white w-full max-w-md rounded-lg border-2 border-amber-400 p-6 mb-8 shadow-lg">
          <h2 className="text-sm text-gray-600 mb-4 text-center" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en' ? 'Transaction Summary' : 'लेनदेन सारांश'}
          </h2>

          {/* Amount */}
          <div className="bg-amber-50 rounded-lg p-4 mb-4 text-center">
            <p className="text-sm text-gray-600 mb-1" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
              {language === 'en' ? 'Amount' : 'राशि'}
            </p>
            <p className="text-4xl" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
              ₹{amount.toLocaleString('en-IN')}
            </p>
          </div>

          {/* Details */}
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <span className="text-sm text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                {language === 'en' ? 'To' : 'प्राप्तकर्ता'}
              </span>
              <span className="text-sm text-right" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
                {recipient}
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <span className="text-sm text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                {language === 'en' ? 'Processing Fee' : 'प्रोसेसिंग शुल्क'}
              </span>
              <span className="text-sm" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
                ₹0
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <span className="text-sm text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
                {language === 'en' ? 'Transaction ID' : 'लेनदेन ID'}
              </span>
              <span className="text-xs text-gray-500" style={{ fontFamily: 'monospace' }}>
                VLT2026021745891
              </span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-sm" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif', color: '#1B4332' }}>
                {language === 'en' ? 'Total Amount' : 'कुल राशि'}
              </span>
              <span className="text-lg" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
                ₹{amount.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

        {/* Slider Confirmation */}
        {!isConfirmed ? (
          <div className="w-full max-w-md">
            <p className="text-sm text-center text-gray-600 mb-3" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
              {language === 'en' 
                ? 'Slide right to confirm transaction'
                : 'लेनदेन की पुष्टि के लिए दाएं स्लाइड करें'}
            </p>
            
            <div
              id="slider-container"
              className="relative h-16 bg-white border-2 border-[#1B4332] rounded-full overflow-hidden"
              onMouseMove={handleSliderMove}
              onMouseUp={handleSliderEnd}
              onMouseLeave={handleSliderEnd}
              onTouchMove={handleSliderMove}
              onTouchEnd={handleSliderEnd}
            >
              {/* Background Progress */}
              <div
                className="absolute inset-0 bg-[#1B4332] opacity-20 transition-all"
                style={{ width: `${sliderPosition}%` }}
              ></div>

              {/* Slider Button */}
              <div
                className="absolute top-1 left-1 bottom-1 w-14 bg-[#1B4332] rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing transition-all shadow-lg"
                style={{ 
                  left: `calc(${sliderPosition}% - ${sliderPosition * 0.14}%)`,
                  cursor: isDragging ? 'grabbing' : 'grab',
                }}
                onMouseDown={handleSliderStart}
                onTouchStart={handleSliderStart}
              >
                <ChevronRight className="w-6 h-6 text-white" />
                <ChevronRight className="w-6 h-6 text-white -ml-3" />
              </div>

              {/* Instruction Text */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <p 
                  className="text-sm transition-opacity"
                  style={{ 
                    fontFamily: 'Noto Sans Devanagari, sans-serif',
                    color: '#1B4332',
                    opacity: sliderPosition > 50 ? 0 : 1,
                  }}
                >
                  {language === 'en' ? 'Slide to Confirm' : 'पुष्टि करने के लिए स्लाइड करें'}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-md bg-green-50 border-2 border-green-500 rounded-lg p-6 text-center">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-3" />
            <h3 className="text-lg mb-2" style={{ fontFamily: 'Prata, serif', color: '#1B4332' }}>
              {language === 'en' ? 'Transaction Confirmed!' : 'लेनदेन पुष्ट!'}
            </h3>
            <p className="text-sm text-gray-600" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
              {language === 'en' 
                ? 'Redirecting to dashboard...'
                : 'डैशबोर्ड पर पुनर्निर्देशित किया जा रहा है...'}
            </p>
          </div>
        )}

        {/* Cancel Button */}
        {!isConfirmed && (
          <button
            onClick={() => navigate('/credit')}
            className="mt-6 text-gray-600 hover:text-gray-800 transition-colors"
            style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}
          >
            {language === 'en' ? 'Cancel Transaction' : 'लेनदेन रद्द करें'}
          </button>
        )}
      </div>

      {/* Footer Info */}
      <div className="px-6 pb-6">
        <div className="bg-white border border-gray-300 rounded-lg p-3">
          <p className="text-xs text-gray-600 text-center" style={{ fontFamily: 'Noto Sans Devanagari, sans-serif' }}>
            {language === 'en'
              ? '🔒 This transaction is secured under Government of India protocols'
              : '🔒 यह लेनदेन भारत सरकार के प्रोटोकॉल के तहत सुरक्षित है'}
          </p>
        </div>
      </div>
    </div>
  );
};

const Confirmation = () => {
  return (
    <AppProvider>
      <ConfirmationContent />
    </AppProvider>
  );
};

export default Confirmation;

import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Wheat, TrendingUp, RefreshCw, ArrowRight } from 'lucide-react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

const DraggableGrain = ({ grainAmount, onDragEnd }: { grainAmount: number; onDragEnd: (amount: number) => void }) => {
  const { language } = useApp();
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'GRAIN',
    item: { amount: grainAmount },
    end: (item, monitor) => {
      if (monitor.didDrop()) {
        onDragEnd(item.amount);
      }
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`bg-white/10 backdrop-blur-xl border-2 border-dashed border-[#B8860B] rounded-2xl p-6 text-center cursor-move transition-all ${
        isDragging ? 'opacity-50 scale-95' : 'hover:scale-105'
      }`}
      style={{ boxShadow: '0 8px 24px rgba(184, 134, 11, 0.2), inset 0 -4px 8px rgba(0, 0, 0, 0.2)' }}
    >
      <Wheat className="w-12 h-12 text-[#B8860B] mx-auto mb-3" />
      <p className="text-2xl text-white mb-1" style={{ fontFamily: 'Prata, serif' }}>
        {grainAmount} kg
      </p>
      <p className="text-xs text-white/70" style={{ fontFamily: 'Inter, sans-serif' }}>
        {language === 'en' ? 'Drag to convert' : 'रूपांतरित करने के लिए खींचें'}
      </p>
      <p className="text-sm text-[#B8860B] mt-2" style={{ fontFamily: 'Inter, sans-serif' }}>
        ≈ ₹{(grainAmount * 21).toLocaleString('en-IN')}
      </p>
    </div>
  );
};

const DropZoneStock = ({ onDrop }: { onDrop: (amount: number) => void }) => {
  const { language } = useApp();
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'GRAIN',
    drop: (item: { amount: number }) => {
      onDrop(item.amount);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      className={`bg-white/10 backdrop-blur-xl border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
        isOver ? 'border-[#008F58] bg-[#008F58]/20 scale-105' : 'border-[#4A90E2]'
      }`}
      style={{ boxShadow: '0 8px 24px rgba(74, 144, 226, 0.2), inset 0 -4px 8px rgba(0, 0, 0, 0.2)' }}
    >
      <TrendingUp className="w-12 h-12 text-[#4A90E2] mx-auto mb-3" />
      <p className="text-xl text-white mb-1" style={{ fontFamily: 'Prata, serif' }}>
        {language === 'en' ? 'Nifty 50 ETF' : 'निफ्टी 50 ETF'}
      </p>
      <p className="text-xs text-white/70" style={{ fontFamily: 'Inter, sans-serif' }}>
        {language === 'en' ? 'Drop grain here' : 'यहां अनाज छोड़ें'}
      </p>
    </div>
  );
};

const AssetSwapContent = () => {
  const [grainAmount, setGrainAmount] = useState(100);
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();
  const { language } = useApp();

  const handleDrop = (amount: number) => {
    const rupees = amount * 21; // Assuming ₹21 per kg
    setConvertedAmount(rupees);
    setGrainAmount(prev => prev - amount);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const conversionOptions = [
    { name: language === 'en' ? 'Digital Gold' : 'डिजिटल गोल्ड', color: '#B8860B', icon: '🪙' },
    { name: language === 'en' ? 'Nifty 50 ETF' : 'निफ्टी 50 ETF', color: '#4A90E2', icon: '📈' },
    { name: language === 'en' ? 'Debt Funds' : 'डेट फंड', color: '#008F58', icon: '💰' },
  ];

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-gradient-to-b from-[#0A192F] to-[#1a2f4a] pb-6">
        {/* Top Bar */}
        <div className="px-4 py-3 flex items-center justify-between">
          <OfflineStatus />
          <LanguageToggle />
        </div>

        {/* Header */}
        <div className="px-6 py-4 flex items-center gap-3 mb-6">
          <button 
            onClick={() => navigate('/dashboard')} 
            className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center hover:bg-white/20 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <h2 className="text-xl text-white" style={{ fontFamily: 'Prata, serif' }}>
              {language === 'en' ? 'Asset Swap' : 'संपत्ति स्वैप'}
            </h2>
            <p className="text-xs text-white/70" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' ? 'Convert grain to financial assets' : 'अनाज को वित्तीय संपत्ति में बदलें'}
            </p>
          </div>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="px-6 mb-6">
            <div className="bg-[#008F58] rounded-xl p-4 flex items-center gap-3 animate-in slide-in-from-top"
              style={{ boxShadow: '0 8px 24px rgba(0, 143, 88, 0.4)' }}>
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white text-sm" style={{ fontFamily: 'Prata, serif' }}>
                  {language === 'en' ? 'Conversion Successful!' : 'रूपांतरण सफल!'}
                </p>
                <p className="text-white/80 text-xs" style={{ fontFamily: 'Inter, sans-serif' }}>
                  ₹{convertedAmount.toLocaleString('en-IN')} {language === 'en' ? 'added to portfolio' : 'पोर्टफोलियो में जोड़ा गया'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Drag & Drop Area */}
        <div className="px-6 mb-6">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6">
            {/* Source (Grain) */}
            <div className="mb-6">
              <p className="text-xs text-white/60 mb-3 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'FROM' : 'से'}
              </p>
              <DraggableGrain grainAmount={grainAmount} onDragEnd={handleDrop} />
            </div>

            {/* Arrow */}
            <div className="flex items-center justify-center my-6">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-white" />
              </div>
            </div>

            {/* Target (Stocks) */}
            <div>
              <p className="text-xs text-white/60 mb-3 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'TO' : 'को'}
              </p>
              <DropZoneStock onDrop={handleDrop} />
            </div>
          </div>
        </div>

        {/* Conversion Rate Info */}
        <div className="px-6 mb-6">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#B8860B]/20 rounded-lg flex items-center justify-center">
                  <Wheat className="w-5 h-5 text-[#B8860B]" />
                </div>
                <div>
                  <p className="text-sm text-white" style={{ fontFamily: 'Prata, serif' }}>
                    1 kg {language === 'en' ? 'Wheat' : 'गेहूं'}
                  </p>
                  <p className="text-xs text-white/60" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {language === 'en' ? 'Current market rate' : 'वर्तमान बाजार दर'}
                  </p>
                </div>
              </div>
              <p className="text-lg text-[#008F58]" style={{ fontFamily: 'Prata, serif' }}>
                = ₹21
              </p>
            </div>
          </div>
        </div>

        {/* Available Balance */}
        <div className="px-6 mb-6">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-white/80" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'Grain Balance' : 'अनाज शेष'}
              </p>
              <p className="text-xl text-white" style={{ fontFamily: 'Prata, serif' }}>
                {grainAmount} kg
              </p>
            </div>
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#B8860B] to-[#d4a917] rounded-full transition-all"
                style={{ width: `${(grainAmount / 850) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Quick Convert Options */}
        <div className="px-6">
          <h3 className="text-sm text-white/80 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
            {language === 'en' ? 'Quick Convert To' : 'त्वरित रूपांतरण'}
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {conversionOptions.map((option, index) => (
              <button
                key={index}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4 text-center hover:bg-white/20 transition-all"
              >
                <div className="text-2xl mb-2">{option.icon}</div>
                <p className="text-xs text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {option.name}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Info Note */}
        <div className="px-6 mt-6">
          <div className="bg-[#4A90E2]/20 backdrop-blur-md border border-[#4A90E2]/40 rounded-xl p-3">
            <p className="text-xs text-white/90" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en'
                ? '💡 Drag grain value to investment options. Conversion happens instantly at live market rates.'
                : '💡 अनाज मूल्य को निवेश विकल्पों में खींचें। रूपांतरण तुरंत लाइव बाजार दरों पर होता है।'}
            </p>
          </div>
        </div>
      </div>
    </DndProvider>
  );
};

const AssetSwap = () => {
  return (
    <AppProvider>
      <AssetSwapContent />
    </AppProvider>
  );
};

export default AssetSwap;

import { useNavigate } from 'react-router';
import { TrendingUp, TrendingDown, Wallet, LineChart, MessageCircle, Wheat, Building2, CreditCard } from 'lucide-react';
import { Area, AreaChart, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { AppProvider } from '../context/AppContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { OfflineStatus } from '../components/OfflineStatus';
import { useApp } from '../context/AppContext';

const GlobalLedgerContent = () => {
  const navigate = useNavigate();
  const { language, userName, smsEnabled } = useApp();

  // Mock data auto-populated via SMS scanning
  const incomeExpenseData = [
    { month: 'Jan', income: 65000, expense: 42000 },
    { month: 'Feb', income: 65000, expense: 45000 },
    { month: 'Mar', income: 65000, expense: 38000 },
    { month: 'Apr', income: 65000, expense: 48000 },
    { month: 'May', income: 67000, expense: 44000 },
    { month: 'Jun', income: 65000, expense: 41000 },
  ];

  const categories = [
    { name: language === 'en' ? 'Groceries' : 'किराना', amount: '₹12,500', percent: 28, color: '#008F58' },
    { name: language === 'en' ? 'Rent' : 'किराया', amount: '₹18,000', percent: 41, color: '#0A192F' },
    { name: language === 'en' ? 'Utilities' : 'उपयोगिताएँ', amount: '₹5,800', percent: 13, color: '#4A90E2' },
    { name: language === 'en' ? 'Stock SIPs' : 'स्टॉक SIP', amount: '₹8,000', percent: 18, color: '#B8860B' },
  ];

  const trinityCards = [
    {
      title: language === 'en' ? 'Savings' : 'बचत',
      amount: '₹1,24,500',
      change: '+12%',
      icon: Wallet,
      color: '#008F58',
      path: '/dashboard',
    },
    {
      title: language === 'en' ? 'Stock Portfolio' : 'स्टॉक पोर्टफोलियो',
      amount: '₹45,200',
      change: '+8%',
      icon: LineChart,
      color: '#4A90E2',
      path: '/stocks',
    },
    {
      title: language === 'en' ? 'Grain Vault' : 'अनाज तिजोरी',
      amount: '850 kg',
      change: '+50 kg',
      icon: Wheat,
      color: '#B8860B',
      path: '/asset-swap',
    },
  ];

  return (
    <div className="min-h-screen bg-[#E5E4E2] pb-20">
      {/* Header with gradient */}
      <div className="bg-gradient-to-b from-[#0A192F] to-[#1a2f4a] pb-20">
        {/* Top Bar */}
        <div className="px-4 py-3 flex items-center justify-between">
          <OfflineStatus />
          <LanguageToggle />
        </div>

        {/* User Header */}
        <div className="px-6 py-4">
          <h1 className="text-2xl text-white mb-1" style={{ fontFamily: 'Prata, serif' }}>
            {language === 'en' ? 'Welcome back,' : 'स्वागत है,'} {userName.split(' ')[0]}
          </h1>
          <p className="text-white/70 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
            {smsEnabled 
              ? (language === 'en' ? 'Auto-synced 2 min ago' : '2 मिनट पहले ऑटो-सिंक किया गया')
              : (language === 'en' ? 'Last updated today' : 'आज अपडेट किया गया')}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 -mt-16">
        {/* Hero Graph Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6 shadow-lg"
          style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1), inset 0 -2px 4px rgba(0, 0, 0, 0.05)' }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg text-[#0A192F] mb-1" style={{ fontFamily: 'Prata, serif' }}>
                {language === 'en' ? 'Income vs Expense' : 'आय बनाम व्यय'}
              </h2>
              <p className="text-xs text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'Last 6 months' : 'पिछले 6 महीने'}
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl text-[#008F58] mb-0.5" style={{ fontFamily: 'Prata, serif' }}>
                ₹24K
              </p>
              <p className="text-xs text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'Avg. Savings' : 'औसत बचत'}
              </p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={incomeExpenseData}>
              <defs>
                <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#008F58" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#008F58" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d4183d" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#d4183d" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="month" 
                tick={{ fill: '#666', fontSize: 11, fontFamily: 'Inter, sans-serif' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e4e2',
                  borderRadius: '8px',
                  fontFamily: 'Inter, sans-serif',
                }}
              />
              <Area 
                type="monotone" 
                dataKey="income" 
                stroke="#008F58" 
                fillOpacity={1} 
                fill="url(#incomeGradient)"
                strokeWidth={2}
              />
              <Area 
                type="monotone" 
                dataKey="expense" 
                stroke="#d4183d" 
                fillOpacity={1} 
                fill="url(#expenseGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>

          <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#008F58] rounded-full"></div>
              <span className="text-xs text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'Income' : 'आय'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#d4183d] rounded-full"></div>
              <span className="text-xs text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                {language === 'en' ? 'Expense' : 'व्यय'}
              </span>
            </div>
          </div>
        </div>

        {/* Auto-Categories */}
        <div className="mb-6">
          <h3 className="text-sm text-gray-600 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
            {language === 'en' ? 'Smart Categories (This Month)' : 'स्मार्ट श्रेणियां (इस महीने)'}
          </h3>
          <div className="space-y-2">
            {categories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#0A192F]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {category.name}
                  </span>
                  <span className="text-sm" style={{ fontFamily: 'Prata, serif', color: category.color }}>
                    {category.amount}
                  </span>
                </div>
                <div className="relative w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="absolute top-0 left-0 h-full rounded-full"
                    style={{ 
                      width: `${category.percent}%`,
                      backgroundColor: category.color,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trinity Carousel */}
        <div className="mb-6">
          <h3 className="text-sm text-gray-600 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
            {language === 'en' ? 'Your Assets' : 'आपकी संपत्ति'}
          </h3>
          <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
            {trinityCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <button
                  key={index}
                  onClick={() => navigate(card.path)}
                  className="flex-shrink-0 w-44 bg-white rounded-2xl border border-gray-200 p-5 snap-start shadow-sm hover:shadow-md transition-all"
                  style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08), inset 0 -2px 4px rgba(0, 0, 0, 0.05)' }}
                >
                  <div 
                    className="w-12 h-12 rounded-xl mb-3 flex items-center justify-center"
                    style={{ backgroundColor: `${card.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: card.color }} />
                  </div>
                  <h4 className="text-xs text-gray-600 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {card.title}
                  </h4>
                  <p className="text-xl mb-1" style={{ fontFamily: 'Prata, serif', color: card.color }}>
                    {card.amount}
                  </p>
                  <div className="flex items-center gap-1">
                    {card.change.startsWith('+') ? (
                      <TrendingUp className="w-3 h-3 text-[#008F58]" />
                    ) : (
                      <TrendingDown className="w-3 h-3 text-red-600" />
                    )}
                    <span className={`text-xs ${card.change.startsWith('+') ? 'text-[#008F58]' : 'text-red-600'}`}
                      style={{ fontFamily: 'Inter, sans-serif' }}>
                      {card.change}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => navigate('/stocks')}
            className="bg-white rounded-xl border border-gray-200 p-4 text-center shadow-sm hover:shadow-md transition-all"
          >
            <Building2 className="w-6 h-6 text-[#4A90E2] mx-auto mb-2" />
            <p className="text-xs text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' ? 'Stocks' : 'स्टॉक'}
            </p>
          </button>
          <button
            onClick={() => navigate('/debt')}
            className="bg-white rounded-xl border border-gray-200 p-4 text-center shadow-sm hover:shadow-md transition-all"
          >
            <CreditCard className="w-6 h-6 text-[#B8860B] mx-auto mb-2" />
            <p className="text-xs text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' ? 'Loans' : 'ऋण'}
            </p>
          </button>
          <button
            onClick={() => navigate('/asset-swap')}
            className="bg-white rounded-xl border border-gray-200 p-4 text-center shadow-sm hover:shadow-md transition-all"
          >
            <Wheat className="w-6 h-6 text-[#008F58] mx-auto mb-2" />
            <p className="text-xs text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>
              {language === 'en' ? 'Swap' : 'स्वैप'}
            </p>
          </button>
        </div>
      </div>

      {/* Floating Sarathi AI */}
      <button
        onClick={() => navigate('/sarathi')}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-[#008F58] to-[#00b56f] rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
        style={{ boxShadow: '0 8px 24px rgba(0, 143, 88, 0.4)' }}
      >
        <MessageCircle className="w-8 h-8 text-white" />
      </button>
    </div>
  );
};

const GlobalLedger = () => {
  return (
    <AppProvider>
      <GlobalLedgerContent />
    </AppProvider>
  );
};

export default GlobalLedger;

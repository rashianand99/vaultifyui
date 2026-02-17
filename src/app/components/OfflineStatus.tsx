import { Wifi, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const OfflineStatus = () => {
  const { isOffline, lastSync } = useApp();

  return (
    <div className="flex items-center gap-2 text-xs bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5">
      {isOffline ? (
        <>
          <WifiOff className="w-3 h-3 text-red-400" />
          <span className="text-white/90" style={{ fontFamily: 'Inter, sans-serif' }}>Offline</span>
        </>
      ) : (
        <>
          <Wifi className="w-3 h-3 text-[#008F58]" />
          <span className="text-white/90" style={{ fontFamily: 'Inter, sans-serif' }}>Synced {lastSync}</span>
        </>
      )}
    </div>
  );
};

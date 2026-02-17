import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'hi';
type Persona = 'farmer' | 'salaried' | 'merchant' | 'student' | null;

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isOffline: boolean;
  lastSync: string;
  persona: Persona;
  setPersona: (persona: Persona) => void;
  userName: string;
  smsEnabled: boolean;
  setSmsEnabled: (enabled: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [isOffline] = useState(false);
  const [lastSync] = useState('2 min ago');
  const [persona, setPersona] = useState<Persona>(null);
  const [userName] = useState('Arjun Singh');
  const [smsEnabled, setSmsEnabled] = useState(false);

  return (
    <AppContext.Provider value={{ 
      language, 
      setLanguage, 
      isOffline, 
      lastSync, 
      persona, 
      setPersona,
      userName,
      smsEnabled,
      setSmsEnabled
    }}>
      {children}
    </AppContext.Provider>
  );
};

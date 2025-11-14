import { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Profile, LampAction } from '../types';
import { toast } from 'sonner';

const PROFILE_KEY = 'smartlamp-profile';
const ACTIONS_KEY = 'smartlamp-actions';
const LAMP_STATE_KEY = 'smartlamp-state';

interface AppContextType {
  profile: Profile | null;
  lampOn: boolean;
  actions: LampAction[];
  login: (name: string) => void;
  logout: () => void;
  toggleLamp: () => void;
  clearHistory: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [actions, setActions] = useState<LampAction[]>([]);
  const [lampOn, setLampOn] = useState<boolean>(false);

  useEffect(() => {
    // Restaurar sessão ao carregar
    try {
      const storedProfile = sessionStorage.getItem(PROFILE_KEY);
      const storedActions = localStorage.getItem(ACTIONS_KEY);
      const storedLampState = localStorage.getItem(LAMP_STATE_KEY);

      if (storedProfile) setProfile(JSON.parse(storedProfile));
      if (storedActions) setActions(JSON.parse(storedActions));
      if (storedLampState) setLampOn(JSON.parse(storedLampState));
    } catch (error) {
      console.error("Falha ao restaurar dados:", error);
      sessionStorage.clear();
      localStorage.clear();
    }
  }, []);

  useEffect(() => {
    // Salvar ações e estado da lâmpada
    localStorage.setItem(ACTIONS_KEY, JSON.stringify(actions));
    localStorage.setItem(LAMP_STATE_KEY, JSON.stringify(lampOn));
  }, [actions, lampOn]);

  const login = (name: string) => {
    if (!name.trim()) {
      toast.error('O nome não pode estar vazio.');
      return;
    }
    const newProfile: Profile = { id: crypto.randomUUID(), name: name.trim() };
    setProfile(newProfile);
    sessionStorage.setItem(PROFILE_KEY, JSON.stringify(newProfile));
    toast.success(`Bem-vindo(a), ${newProfile.name}!`);
  };

  const logout = () => {
    setProfile(null);
    sessionStorage.removeItem(PROFILE_KEY);
    toast.info('Você saiu da sua conta.');
  };

  const toggleLamp = () => {
    if (!profile) return;
    const newLampState = !lampOn;
    const newAction: LampAction = {
      id: crypto.randomUUID(),
      profileName: profile.name,
      action: newLampState ? 'Ligou' : 'Desligou',
      timestamp: new Date().toISOString(),
    };
    setLampOn(newLampState);
    setActions(prev => [newAction, ...prev]);
  };
  
  const clearHistory = () => {
    setActions([]);
    toast.success('Histórico de ações foi limpo.');
  };

  const value = { profile, lampOn, actions, login, logout, toggleLamp, clearHistory };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

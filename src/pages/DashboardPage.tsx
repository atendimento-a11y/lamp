import { LogOut } from 'lucide-react';
import { LampControl } from '../components/LampControl';
import { ReportGenerator } from '../components/ReportGenerator';
import { useAppContext } from '../context/AppContext';

export function DashboardPage() {
  const { profile, logout } = useAppContext();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="w-full p-4 border-b border-border-color">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-text-secondary">Usuário:</span>
            <span className="font-bold text-text-primary">{profile?.name}</span>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-text-secondary hover:text-danger transition-colors"
          >
            <LogOut size={16} />
            Sair
          </button>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <LampControl />
          <ReportGenerator />
        </div>
      </main>
    </div>
  );
}

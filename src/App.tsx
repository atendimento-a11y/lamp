import { AppProvider, useAppContext } from './context/AppContext';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';

function AppContent() {
  const { profile } = useAppContext();
  return profile ? <DashboardPage /> : <AuthPage />;
}

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen w-full">
        <AppContent />
      </div>
    </AppProvider>
  );
}

export default App;

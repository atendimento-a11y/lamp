import { Lightbulb, LightbulbOff } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function LampControl() {
  const { lampOn, toggleLamp } = useAppContext();

  return (
    <div className="bg-card-bg rounded-lg p-8 flex flex-col items-center justify-center gap-8">
      <div className="relative">
        {lampOn ? (
          <>
            <Lightbulb className="text-accent" size={128} />
            <div className="absolute inset-0 -z-10 bg-accent rounded-full blur-3xl shadow-lamp-glow" />
          </>
        ) : (
          <LightbulbOff className="text-text-secondary" size={128} />
        )}
      </div>
      <div className="text-center">
        <h2 className="text-2xl font-bold">Controle da Lâmpada</h2>
        <p className="text-text-secondary">
          Estado atual: {lampOn ? 'Acesa' : 'Apagada'}
        </p>
      </div>
      <button
        onClick={toggleLamp}
        className={`px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 ${
          lampOn
            ? 'bg-accent text-brand-bg hover:bg-accent-dark'
            : 'bg-gray-600 text-text-primary hover:bg-gray-500'
        }`}
      >
        {lampOn ? 'Desligar' : 'Ligar'}
      </button>
    </div>
  );
}

import { useState, FormEvent } from 'react';
import { useAppContext } from '../context/AppContext';
import { Lightbulb } from 'lucide-react';

export function AuthPage() {
  const [name, setName] = useState('');
  const { login } = useAppContext();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    login(name);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        <Lightbulb className="mx-auto text-accent" size={64} />
        <h1 className="text-4xl font-bold mt-4 text-text-primary">SmartLamp</h1>
        <p className="text-text-secondary mt-2 mb-8">
          Entre com seu nome para controlar a lâmpada.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Digite seu nome"
            className="w-full bg-card-bg border border-border-color rounded-lg p-4 text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
            required
          />
          <button
            type="submit"
            className="w-full bg-accent hover:bg-accent-dark text-brand-bg font-bold p-4 rounded-lg transition-colors duration-200"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}

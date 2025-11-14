import { Download, Trash2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { generatePDF } from '../lib/pdfGenerator';
import { AnimatePresence, motion } from 'framer-motion';

export function ReportGenerator() {
  const { actions, clearHistory } = useAppContext();

  return (
    <div className="bg-card-bg rounded-lg p-8 flex flex-col">
      <h2 className="text-2xl font-bold mb-4">Histórico de Ações</h2>
      <div className="flex-1 flex flex-col min-h-[300px] border border-border-color rounded-md">
        {actions.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-center text-text-secondary">
            <p>Nenhuma ação registrada ainda.</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-3">
              <AnimatePresence>
                {actions.map((action) => (
                  <motion.li
                    key={action.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex justify-between items-center text-sm"
                  >
                    <div>
                      <span className={`font-bold ${action.action === 'Ligou' ? 'text-green-400' : 'text-red-400'}`}>
                        {action.action}
                      </span>
                      <span className="text-text-secondary"> por </span>
                      <span className="text-text-primary">{action.profileName}</span>
                    </div>
                    <span className="text-xs text-text-secondary">
                      {new Date(action.timestamp).toLocaleString('pt-BR')}
                    </span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        )}
      </div>
      <div className="mt-6 flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => generatePDF(actions)}
          disabled={actions.length === 0}
          className="flex-1 bg-accent hover:bg-accent-dark text-brand-bg font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          <Download size={16} />
          Baixar Relatório
        </button>
        <button
          onClick={clearHistory}
          disabled={actions.length === 0}
          className="flex-1 bg-transparent border border-danger text-danger hover:bg-danger hover:text-text-primary font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 disabled:border-gray-600 disabled:text-gray-600 disabled:cursor-not-allowed disabled:hover:bg-transparent"
        >
          <Trash2 size={16} />
          Limpar Histórico
        </button>
      </div>
    </div>
  );
}

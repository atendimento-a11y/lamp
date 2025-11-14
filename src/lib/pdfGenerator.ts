import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { LampAction } from '../types';

export function generatePDF(actions: LampAction[]) {
  const doc = new jsPDF();

  // Cabeçalho
  doc.setFontSize(20);
  doc.text('SmartLamp - Relatório de Ações', 14, 22);
  doc.setFontSize(11);
  doc.setTextColor(100);
  doc.text(`Relatório gerado em: ${new Date().toLocaleString('pt-BR')}`, 14, 30);

  // Tabela
  autoTable(doc, {
    startY: 40,
    head: [['Usuário', 'Ação', 'Data e Hora']],
    body: actions.map(action => [
      action.profileName,
      action.action,
      new Date(action.timestamp).toLocaleString('pt-BR'),
    ]),
    theme: 'striped',
    headStyles: { fillColor: '#1E293B' },
  });

  // Rodapé
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(10);
    doc.text(
      `Página ${i} de ${pageCount}`,
      doc.internal.pageSize.getWidth() / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
  }

  doc.save(`relatorio-smartlamp-${Date.now()}.pdf`);
}

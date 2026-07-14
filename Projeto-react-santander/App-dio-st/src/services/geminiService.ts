import { type FinancialInsight, type SimulationFormData } from '../types/finance';

export const generateFinancialInsights = async (data: SimulationFormData): Promise<FinancialInsight[]> => {
  // Simulando o tempo de resposta da API (2 segundos)
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Aqui entraria a chamada real para a API do Gemini.
  // Por enquanto, retornamos dados dinâmicos baseados no objetivo do usuário.
  return [
    {
      id: crypto.randomUUID(),
      category: 'warning',
      title: 'Controle de Gastos',
      description: `Sua renda é de R$${data.income} e seus gastos são R$${data.expenses}. É importante manter os gastos fixos abaixo de 50% da sua renda.`
    },
    {
      id: crypto.randomUUID(),
      category: 'economy',
      title: 'Foco no Objetivo',
      description: `Para alcançar a meta de "${data.goal}", considere cortar despesas variáveis desnecessárias neste mês e poupar a diferença.`
    },
    {
      id: crypto.randomUUID(),
      category: 'investment',
      title: 'Reserva Estratégica',
      description: 'Antes de focar totalmente no seu objetivo principal, certifique-se de ter uma reserva de emergência rendendo 100% do CDI.'
    }
  ];
};
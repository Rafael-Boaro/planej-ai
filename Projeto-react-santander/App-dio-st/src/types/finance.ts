export interface FinancialInsight {
  id: string;
  category: 'economy' | 'investment' | 'warning';
  title: string;
  description: string;
}

export interface AsyncStateProps {
  isLoading: boolean;
  error: string | null;
}

export interface SimulationFormData {
  income: string;
  expenses: string;
  goal: string;
}
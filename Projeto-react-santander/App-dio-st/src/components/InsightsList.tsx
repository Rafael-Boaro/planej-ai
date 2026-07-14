import React from 'react';
import { InsightCard } from './InsightCard';
import { type FinancialInsight } from '../types/finance';
import { withAsyncFeedback } from '../hocs/withAsyncFeedback';

interface InsightsListProps {
  insights: FinancialInsight[];
}

const InsightsListBase: React.FC<InsightsListProps> = ({ insights }) => {
  if (insights.length === 0) {
    return null; // Não renderiza nada se não houver dados e não estiver carregando
  }

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Seu Diagnóstico:</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight) => (
          <InsightCard key={insight.id} insight={insight} />
        ))}
      </div>
    </div>
  );
};

// Envelopamos a lista com o HOC. Agora ela recebe isLoading e error automaticamente!
export const InsightsList = withAsyncFeedback(InsightsListBase);
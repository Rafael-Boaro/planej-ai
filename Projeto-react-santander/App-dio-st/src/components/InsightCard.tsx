import React from 'react';
import { type FinancialInsight } from '../types/finance';

interface InsightCardProps {
  insight: FinancialInsight;
}

export const InsightCard: React.FC<InsightCardProps> = ({ insight }) => {
  const getCategoryStyles = (category: string) => {
    switch (category) {
      case 'economy': 
        return 'bg-green-100 text-green-800 border-green-200';
      case 'investment': 
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'warning': 
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: 
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'economy': return 'Economia';
      case 'investment': return 'Investimento';
      case 'warning': return 'Atenção';
      default: return 'Geral';
    }
  };

  return (
    <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-center gap-3 mb-3">
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getCategoryStyles(insight.category)}`}>
          {getCategoryLabel(insight.category).toUpperCase()}
        </span>
        <h3 className="text-lg font-bold text-gray-800">{insight.title}</h3>
      </div>
      <p className="text-gray-600 leading-relaxed text-sm">{insight.description}</p>
    </div>
  );
};
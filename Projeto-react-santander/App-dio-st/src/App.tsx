import React, { useState } from 'react';
import logoImg from './assets/imagem.webp';
import {type SimulationFormData, type FinancialInsight } from './types/finance';
import { InsightsList } from './components/InsightsList';
import { ProfileCard } from './components/ProfileCard';
import { generateFinancialInsights } from './services/geminiService';

export default function App() {
  const [formData, setFormData] = useState<SimulationFormData>({
    income: '',
    expenses: '',
    goal: ''
  });

  const [insights, setInsights] = useState<FinancialInsight[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setInsights([]);

    try {
      const result = await generateFinancialInsights(formData);
      setInsights(result);
    } catch (err) {
      setError('Não foi possível gerar os insights no momento. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // Fundo com gradiente suave igual ao do design
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-gray-800 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Cabeçalho com o Logo */}
        <header className="flex items-center gap-3 mb-8">
          <img 
            src={logoImg}
            alt="Logo" 
            className="w-12 h-12 object-contain"
          />
          <h1 className="text-3xl font-extrabold text-blue-700 tracking-tight">
            Planej.ai
          </h1>
        </header>

        {/* Corpo Principal: Formulário e Resultados */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Coluna da Esquerda: Formulário (Ocupa 5 colunas em telas grandes) */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-blue-100 h-fit">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Simulação Financeira</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Renda Mensal (R$)</label>
                <input 
                  type="number" name="income" required
                  value={formData.income} onChange={handleInputChange}
                  className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="Ex: 3500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Gastos Mensais (R$)</label>
                <input 
                  type="number" name="expenses" required
                  value={formData.expenses} onChange={handleInputChange}
                  className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="Ex: 2000"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Objetivo Financeiro</label>
                <input 
                  type="text" name="goal" required
                  value={formData.goal} onChange={handleInputChange}
                  className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="Ex: Comprar um carro"
                />
              </div>
              
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              >
                {isLoading ? 'Gerando Insights...' : 'Gerar Insights'}
              </button>
            </form>
          </div>

          {/* Coluna da Direita: Resultados (Ocupa 7 colunas em telas grandes) */}
          <div className="lg:col-span-7">
            {/* O HOC e o .map() estão trabalhando aqui dentro! */}
            <InsightsList 
              isLoading={isLoading} 
              error={error} 
              insights={insights} 
            />
          </div>

        </main>

        {/* Rodapé: Seção de Perfil*/}
        <ProfileCard />

        <footer className="text-center text-sm text-gray-500 mt-8 pb-4">
          &copy; 2026 Planej.ai - Desenvolvido por Rafael Paolielo Boaro com IA Generativa.
        </footer>
      </div>
    </div>
  );
}
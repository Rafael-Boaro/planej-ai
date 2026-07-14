import React from 'react';
import { type AsyncStateProps } from '../types/finance';

export const withAsyncFeedback = <P extends object>(
  WrappedComponent: React.ComponentType<P>
) => {
  return function WithAsyncFeedbackComponent(props: P & AsyncStateProps) {
    const { isLoading, error, ...restProps } = props;

    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center p-10 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600 font-medium animate-pulse">
            O Gemini está analisando suas finanças...
          </p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="p-5 bg-red-50 border-l-4 border-red-500 text-red-800 rounded-r-xl shadow-sm">
          <h3 className="font-bold text-lg mb-1">Ops! Ocorreu um erro.</h3>
          <p>{error}</p>
        </div>
      );
    }

    // Renderiza o componente original repassando as propriedades
    return <WrappedComponent {...(restProps as P)} />;
  };
};
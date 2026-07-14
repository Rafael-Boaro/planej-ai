import React from 'react';
import minhaFoto from '../assets/eu.png';

export const ProfileCard: React.FC = () => {
  return (
    <div className="mt-8 p-6 lg:p-8 bg-white rounded-2xl shadow-sm border border-blue-100 flex flex-col md:flex-row items-center gap-6 md:gap-8 relative overflow-hidden">
      
      {/* Detalhe visual de fundo (opcional para dar um charme) */}
      <div className="absolute -right-16 -top-16 w-64 h-64 bg-blue-50 rounded-full opacity-50 blur-3xl pointer-events-none"></div>

      {/* Foto de Perfil */}
      <div className="flex-shrink-0 z-10">
        <div className="p-1.5 bg-gradient-to-tr from-blue-500 to-indigo-400 rounded-full shadow-md">
          <img 
            src={minhaFoto} 
            alt="Rafael Paolielo Boaro" 
            className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-white"
          />
        </div>
      </div>

      {/* Textos e Depoimento */}
      <div className="flex-1 text-center md:text-left z-10">
        <h2 className="text-xl font-bold text-gray-800 mb-1">Quem Sou Eu & O que Achei do Curso</h2>
        <h3 className="text-md font-semibold text-blue-600 mb-4">Rafael Paolielo Boaro</h3>
        
        <blockquote className="relative p-4 bg-blue-50/50 rounded-xl border border-blue-100/50 text-gray-700 italic">
          <span className="absolute top-2 left-2 text-3xl text-blue-300 font-serif leading-none">"</span>
          <p className="relative z-10 pl-6 pr-2">
            O curso foi uma experiência extremamente enriquecedora. Pude aperfeiçoar minhas habilidades no Front-End e compreender com clareza como a lógica do Back-End se integra e potencializa a interface, construindo um sistema dinâmico, inteligente e robusto da forma como ele deve ser.
          </p>
          <span className="absolute bottom-0 right-4 text-3xl text-blue-300 font-serif leading-none">"</span>
        </blockquote>
      </div>
      
    </div>
  );
};
# 🚀 Planej.ai - Seu Educador Financeiro Inteligente

![Preview da Aplicação](./src/assets/imagem.webp) <!-- Atualize com o caminho de um print da tela inteira, se desejar -->

O **Planej.ai** é uma aplicação web de planejamento financeiro pessoal focada em transformar dados preenchidos pelo usuário (renda, gastos e objetivos) em insights úteis, claros e personalizados utilizando IA Generativa.

Este projeto foi desenvolvido como resolução do desafio **"Desenvolvendo Seu Educador Financeiro Inteligente Com React E IA Generativa"**, proposto no Santander Bootcamp através da plataforma DIO (Digital Innovation One).

---

## 🎯 O Desafio

O objetivo principal do desafio foi construir uma aplicação Front-End moderna que consiga receber informações de uma simulação financeira e gerar um diagnóstico com sugestões e ideias práticas de planejamento. 

Como melhoria e evolução do projeto base, optei por focar em **Arquitetura de Software e Boas Práticas**, implementando conceitos avançados de React para criar uma base de código escalável, limpa e de fácil manutenção.

---

## 🛠️ Tecnologias e Ferramentas Utilizadas

*   **React** (com Vite)
*   **TypeScript** (Tipagem forte para contratos de dados seguros)
*   **Tailwind CSS v4** (Estilização utilitária moderna e responsiva)
*   **Integração com IA** (Estrutura de serviços pronta para consumir a API do Google Gemini)

---

## 🧠 Arquitetura e Decisões Técnicas (Diferenciais)

Para elevar o nível da aplicação, o projeto foi estruturado seguindo o princípio de *Separation of Concerns* (Separação de Responsabilidades):

1.  **Higher-Order Components (HOCs):** 
    Implementação do `withAsyncFeedback`, um HOC inteligente responsável por encapsular componentes de lista e gerenciar automaticamente os estados de *Loading* e *Error*. Isso eliminou a repetição de lógica condicional na árvore de renderização principal.
2.  **Componentes Apresentacionais (Dumb Components):** 
    Criação do `InsightCard`, um componente puro que apenas recebe as `props` de dados da IA e as renderiza na interface, garantindo alta reutilização.
3.  **Renderização Dinâmica com `.map()`:** 
    Transformação eficiente do array de insights gerado pela IA em elementos visuais dinâmicos.
4.  **Design System Modular:** 
    Layout totalmente responsivo construído com Tailwind v4, incluindo *cards* personalizados, tipografia e crachá de identificação de autor.

---

## 📚 O Que Aprendi
```
"O curso foi uma experiência extremamente enriquecedora. Pude aperfeiçoar minhas habilidades no Front-End e compreender com clareza como a lógica do Back-End se integra e potencializa a interface, construindo um sistema dinâmico, inteligente e robusto da forma como ele deve ser."

Este projeto foi fundamental para consolidar o entendimento de que um bom Front-End vai muito além de telas bonitas; trata-se de organizar o fluxo de dados, garantir a tipagem correta com TypeScript e isolar lógicas complexas para tornar a aplicação sustentável a longo prazo.

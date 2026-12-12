# Planej.ai - Educador Financeiro Inteligente

Aplicação web em React que recebe renda, gastos e objetivo do usuário e exibe um diagnóstico em cartões de insights. Resolução do desafio "Desenvolvendo Seu Educador Financeiro Inteligente Com React E IA Generativa" do Santander Bootcamp (DIO), com foco em arquitetura de componentes.

![Preview da aplicação](imagem.png)

## Contexto e Problema

O desafio propõe uma interface em que o usuário informa uma simulação financeira (renda, gastos e meta) e recebe sugestões práticas de planejamento geradas por IA generativa (a especificação conceitual e o prompt original do desafio estão documentados em [dio-educador-financeiro-ia-Santander-bootcamp](https://github.com/Rafael-Boaro/dio-educador-financeiro-ia-Santander-bootcamp)). Sobre o projeto base, o foco desta versão foi a organização do front-end: separar a lógica de carregamento e erro da lógica de apresentação, para que a tela principal não fique cheia de condicionais.

## Solução Proposta

Os arquivos de código-fonte abaixo ficam em `Projeto-react-santander/App-dio-st/`:

```text
Formulário (renda, gastos, objetivo)
  -> generateFinancialInsights(data)   [src/services/geminiService.ts]
  -> lista de FinancialInsight (economy | investment | warning)
  -> InsightsList envolvido por withAsyncFeedback (loading e erro)
  -> InsightCard (um cartão por insight)
```

Estado atual do serviço de IA: `generateFinancialInsights` é uma **simulação**. Ela aguarda 2 segundos e devolve três insights a partir de textos fixos que interpolam os valores informados. Não há chamada real à API do Gemini nem chave de API no projeto; o ponto de integração está isolado nessa função.

## Problemas Resolvidos e Desafios Técnicos

| Problema ou Desafio | Solução Adotada | Resultado / Benefício |
|---|---|---|
| Lógica repetida de loading e erro na árvore de renderização | HOC `withAsyncFeedback`, que envolve a lista e renderiza spinner ou mensagem de erro | Tela principal sem condicionais de estado assíncrono |
| Contrato entre interface e resposta da IA | Tipos em `src/types/finance.ts` (`FinancialInsight`, `SimulationFormData`, `AsyncStateProps`) | Troca do mock por uma API real sem alterar os componentes |
| Reutilização na exibição dos insights | `InsightCard` apresentacional, que só recebe props, e lista gerada com `.map()` | Cartões consistentes para as categorias `economy`, `investment` e `warning` |

## Funcionalidades

- Formulário de simulação financeira (renda, gastos e objetivo), com campos obrigatórios.
- Geração de insights com latência simulada de 2 segundos.
- Estados de carregamento e de erro tratados pelo HOC, com mensagem amigável em caso de falha.
- Cartões de insight por categoria e cartão de perfil do autor.

## Arquitetura e Tecnologias

| Camada | Tecnologia | Papel na Solução |
|---|---|---|
| Interface | React 19 | Componentes e estado do formulário |
| Linguagem | TypeScript | Tipagem dos contratos de dados |
| Build | Vite | Servidor de desenvolvimento e build |
| Estilo | Tailwind CSS 4 | Layout responsivo |
| Qualidade | oxlint | Verificação estática do código |

## Decisões Técnicas e Trade-offs

- **HOC em vez de condicionais no componente principal.** Concentra loading e erro em um ponto, ao custo de uma camada a mais de abstração.
- **Serviço de IA isolado e simulado.** Permite desenvolver e demonstrar o fluxo de interface sem depender de chave, cota ou rede. Em contrapartida, o aplicativo ainda não produz análise real.

## Instalação e Execução

O aplicativo fica em `Projeto-react-santander/App-dio-st`.

```bash
git clone https://github.com/Rafael-Boaro/planej-ai.git
cd planej-ai/Projeto-react-santander/App-dio-st
npm install
npm run dev
```

No Windows, os mesmos comandos funcionam no PowerShell. Outros comandos: `npm run build` (checagem de tipos e build), `npm run lint` e `npm run preview`.

## Configuração

O projeto não usa variáveis de ambiente nem credenciais.

## Resultados e Limitações Conhecidas

- **Resultados verificados:** a estrutura de componentes, o HOC e o fluxo de loading descritos acima estão no código.
- **Limitações conhecidas:**
  - A "IA" é simulada; os insights não dependem de análise real dos dados e a mensagem de carregamento menciona o Gemini sem que haja chamada a ele.
  - Não há testes automatizados.
  - A validação do formulário se limita aos atributos HTML (`required` e `type="number"`); não há regra de negócio, como gastos maiores que a renda.

import { ProjectCartridge } from '../../types/portfolio';

export const AI_PROJECTS: ProjectCartridge[] = [
  {
    id: 'artefact-hybrid-agent',
    code: 'CY-01',
    module: 'mod-01',
    featured: true,
    shellColor: 'orange',
    title: {
      pt: 'Agente híbrido de RAG e Text-to-SQL',
      en: 'Hybrid RAG and Text-to-SQL Agent',
    },
    badge: {
      pt: 'DESTAQUE · ARTEFACT',
      en: 'FEATURED · ARTEFACT',
    },
    shortDesc: {
      pt: 'Sistema para o Empório da Música que combina busca semântica em documentos com consultas SQL a dados estruturados.',
      en: 'AI system for Empório da Música combining semantic document search with SQL queries over structured data.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O agente usa tool calling para escolher entre buscar informações na base vetorial ou consultar o SQLite com SQL.',
      en: 'Tool calling lets the agent choose between searching the vector store and querying SQLite with SQL.',
    },
    context: {
      pt: 'Desenvolvido para um domínio real de negócios, no qual perguntas combinam regras e catálogo em texto livre com dados estruturados de estoque e vendas.',
      en: 'Built for a real business domain where questions combine free-text rules and catalog information with structured inventory and sales data.',
    },
    results: {
      pt: 'Arquitetura híbrida com dados migrados de CSV para SQLite, ferramentas separadas por responsabilidade e documentação das decisões de engenharia.',
      en: 'Hybrid architecture with data migrated from CSV to SQLite, tools separated by responsibility, and documented engineering decisions.',
    },
    stack: ['Python', 'Tool Calling', 'RAG', 'Text-to-SQL', 'SQLite', 'APIs'],
    githubUrl: 'https://github.com/cesaryuri/desafio-ai-engineer-artefact',
    diagram: {
      pt: {
        input: { label: 'Pergunta do Usuário', sub: 'Linguagem Natural' },
        core: { label: 'LLM Tool Router', sub: 'Decisão Dinâmica', accent: true },
        branches: [
          { label: 'RAG / Vetorial', sub: 'Documentos & Contexto' },
          { label: 'Text-to-SQL', sub: 'Consultas no SQLite' },
        ],
        output: { label: 'Resposta Fundamentada', sub: 'Dados + Contexto' },
      },
      en: {
        input: { label: 'User Query', sub: 'Natural Language' },
        core: { label: 'LLM Tool Router', sub: 'Dynamic Routing', accent: true },
        branches: [
          { label: 'RAG / Vector Store', sub: 'Unstructured Docs' },
          { label: 'Text-to-SQL', sub: 'SQLite Queries' },
        ],
        output: { label: 'Grounded Answer', sub: 'Data + Context' },
      },
    },
  },
  {
    id: 'nees-whatsapp-rag',
    code: 'CY-02',
    module: 'mod-01',
    wide: true,
    title: {
      pt: 'Assistente RAG para WhatsApp',
      en: 'WhatsApp RAG Assistant',
    },
    badge: { pt: 'PESQUISA · NEES', en: 'RESEARCH · NEES' },
    shortDesc: {
      pt: 'Assistente multiusuário conectado à API oficial do WhatsApp para responder perguntas com base em documentos.',
      en: 'Multi-user assistant connected to the official WhatsApp API to answer questions using document sources.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O perfil de acesso é controlado pelo estado da conversa e pelas instruções do agente; o Flask atende webhooks concorrentes.',
      en: 'Access profiles are managed through conversation state and agent instructions, while Flask handles concurrent webhooks.',
    },
    context: {
      pt: 'Desenvolvido no contexto da pesquisa vinculada ao NEES para atender usuários e equipes de suporte pelo WhatsApp.',
      en: 'Developed as part of research affiliated with NEES to support end users and support teams through WhatsApp.',
    },
    results: {
      pt: 'Pipeline multiusuário com LangChain, FAISS e Gemini, com suporte a modelos locais via Ollama e avaliação de respostas com DeepEval.',
      en: 'Multi-user pipeline with LangChain, FAISS, and Gemini, plus local-model support through Ollama and response evaluation with DeepEval.',
    },
    stack: ['Python', 'Flask', 'LangChain', 'FAISS', 'Gemini', 'Ollama', 'DeepEval', 'Meta API'],
    diagram: {
      pt: {
        input: { label: 'WhatsApp Meta API', sub: 'Webhooks Multi-usuário' },
        core: { label: 'Flask + State Manager', sub: 'Threads & Perfil', accent: true },
        branches: [
          { label: 'FAISS Vector DB', sub: 'Busca Semântica' },
          { label: 'Memória de Janela', sub: 'Contexto por Usuário' },
        ],
        output: { label: 'Gemini LLM', sub: 'Resposta no WhatsApp' },
      },
      en: {
        input: { label: 'Meta WhatsApp API', sub: 'Multi-user Webhooks' },
        core: { label: 'Flask + State Manager', sub: 'Threads & Profile', accent: true },
        branches: [
          { label: 'FAISS Vector DB', sub: 'Semantic Search' },
          { label: 'Window Memory', sub: 'Per-User Context' },
        ],
        output: { label: 'Gemini LLM', sub: 'WhatsApp Reply' },
      },
    },
  },
  {
    id: 'nees-text-to-sql',
    code: 'CY-04',
    module: 'mod-01',
    title: {
      pt: 'Agente Text-to-SQL para relatórios',
      en: 'Text-to-SQL Reporting Agent',
    },
    badge: { pt: 'PESQUISA · NEES', en: 'RESEARCH · NEES' },
    shortDesc: {
      pt: 'Ferramenta para gestores criarem relatórios de alocação de creches a partir de perguntas em linguagem natural.',
      en: 'Tool for managers to create daycare allocation reports from natural-language questions.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O LangGraph coordena etapas de geração e validação de SQL, mantendo esse fluxo separado do assistente de suporte.',
      en: 'LangGraph coordinates SQL generation and validation, keeping this workflow separate from the support assistant.',
    },
    context: {
      pt: 'Desenvolvido no contexto da pesquisa vinculada ao NEES para consultar dados relacionais de filas escolares sem escrever SQL manualmente.',
      en: 'Developed as part of research affiliated with NEES to query relational school-queue data without writing SQL manually.',
    },
    results: {
      pt: 'Agente Text-to-SQL com interface Streamlit que entrega relatórios estruturados e planilhas Excel geradas com openpyxl.',
      en: 'Text-to-SQL agent with a Streamlit interface that produces structured reports and Excel workbooks using openpyxl.',
    },
    stack: ['Python', 'LangGraph', 'LangChain', 'PostgreSQL', 'Streamlit', 'openpyxl'],
    diagram: {
      pt: {
        input: { label: 'Gestor / Streamlit', sub: 'Pergunta Analítica' },
        core: { label: 'Grafo LangGraph', sub: 'Validação & Estado', accent: true },
        branches: [
          { label: 'Gerador SQL', sub: 'Schema & Views' },
          { label: 'PostgreSQL', sub: 'Execução Segura' },
        ],
        output: { label: 'Relatório Estruturado', sub: 'Indicadores & Tabelas' },
      },
      en: {
        input: { label: 'Manager / Streamlit', sub: 'Analytics Prompt' },
        core: { label: 'LangGraph State', sub: 'Validation Flow', accent: true },
        branches: [
          { label: 'SQL Generator', sub: 'Schema & Views' },
          { label: 'PostgreSQL', sub: 'Safe Execution' },
        ],
        output: { label: 'Structured Report', sub: 'Metrics & Tables' },
      },
    },
  },
];

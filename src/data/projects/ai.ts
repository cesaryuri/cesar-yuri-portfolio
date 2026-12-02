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
      pt: 'Integração com a API oficial do WhatsApp e testes comparativos com Gemini, GPT, Claude e modelos locais. A qualidade das respostas é avaliada com métricas para sistemas RAG.',
      en: 'Integrated with the official WhatsApp API and evaluated across Gemini, GPT, Claude, and local models. RAG response quality is assessed with dedicated metrics.',
    },
    stack: ['Python', 'Flask', 'LangChain', 'FAISS', 'Gemini', 'GPT', 'Claude', 'Hugging Face', 'DeepEval', 'Meta WhatsApp API'],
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
      pt: 'Aplicação de IA generativa que transforma perguntas em linguagem natural em consultas a bancos de dados e relatórios textuais, acessível por uma interface Streamlit.',
      en: 'Generative AI application that turns natural-language questions into database queries and written reports, accessed through a Streamlit interface.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O LangGraph coordena a geração, validação e execução de SQL; os resultados consultados alimentam um modelo que redige o relatório em linguagem natural.',
      en: 'LangGraph coordinates SQL generation, validation, and execution; query results then feed a model that writes the report in natural language.',
    },
    context: {
      pt: 'Desenvolvido no contexto da pesquisa vinculada ao NEES. A aplicação conecta uma interface de usuário ao banco relacional para explorar dados por perguntas, sem exigir que a pessoa escreva SQL manualmente.',
      en: 'Developed as part of research affiliated with NEES. The application connects a user interface to a relational database, enabling data exploration through questions instead of manually written SQL.',
    },
    results: {
      pt: 'As consultas foram avaliadas com Exact Match (EM) e Execution Accuracy (EX). Também medimos a qualidade textual dos relatórios e obtivemos resultados positivos nessa avaliação.',
      en: 'Queries were evaluated with Exact Match (EM) and Execution Accuracy (EX). We also assessed report writing quality and obtained positive results in that evaluation.',
    },
    stack: ['Python', 'LangGraph', 'LangChain', 'PostgreSQL', 'Streamlit', 'Text-to-SQL', 'EM · EX'],
    diagram: {
      pt: {
        input: { label: 'Usuário / Streamlit', sub: 'Pergunta em Linguagem Natural' },
        core: { label: 'Grafo LangGraph', sub: 'Validação & Estado', accent: true },
        branches: [
          { label: 'Gerador SQL', sub: 'Schema & Views' },
          { label: 'PostgreSQL', sub: 'Execução Segura' },
        ],
        output: { label: 'Relatório em Texto', sub: 'Análise gerada pelo modelo na interface' },
      },
      en: {
        input: { label: 'User / Streamlit', sub: 'Natural-Language Question' },
        core: { label: 'LangGraph State', sub: 'Validation Flow', accent: true },
        branches: [
          { label: 'SQL Generator', sub: 'Schema & Views' },
          { label: 'PostgreSQL', sub: 'Safe Execution' },
        ],
        output: { label: 'Written Report', sub: 'Model-generated analysis in the app' },
      },
    },
  },
];

import { ProjectCartridge } from '../../types/portfolio';

export const AI_PROJECTS: ProjectCartridge[] = [
  {
    id: 'artefact-hybrid-agent',
    code: 'CY-01',
    module: 'mod-01',
    featured: true,
    shellColor: 'orange',
    title: {
      pt: 'Agente Híbrido RAG + Text-to-SQL',
      en: 'Hybrid RAG + Text-to-SQL Agent',
    },
    badge: {
      pt: 'DESTAQUE · ARTEFACT',
      en: 'FEATURED · ARTEFACT',
    },
    shortDesc: {
      pt: 'Sistema de IA Generativa para o Empório da Música combinando busca semântica em documentos e consultas SQL estruturadas.',
      en: 'Generative AI system for Empório da Música combining semantic document retrieval with structured SQL database queries.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Orquestração via Tool Calling para o agente decidir dinamicamente quando buscar em base vetorial (RAG) e quando consultar o SQLite via SQL.',
      en: 'Tool Calling orchestration enabling the agent to dynamically decide between vector search (RAG) and structured SQLite queries.',
    },
    context: {
      pt: 'Desenvolvido como solução de engenharia de IA para um domínio real de negócios (Empório da Música), onde perguntas dos usuários misturam regras/catálogo em texto livre e dados tabulares precisos de estoque e vendas.',
      en: 'Built as an AI Engineering solution for a music store domain (Empório da Música), where user queries mix unstructured documentation with structured catalog and inventory data.',
    },
    results: {
      pt: 'Arquitetura híbrida limpa com migração de CSV para SQLite, ferramentas desacopladas por responsabilidade e documentação técnica completa justificando cada escolha.',
      en: 'Clean hybrid architecture migrating raw CSVs to SQLite, decoupled tools by responsibility, and thorough technical documentation justifying each architectural choice.',
    },
    stack: ['Python', 'Tool Calling', 'RAG', 'Text-to-SQL', 'SQLite', 'APIs'],
    githubUrl: 'https://github.com/cesaryuri',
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
      pt: 'Assistente Virtual WhatsApp com RAG',
      en: 'Multi-User WhatsApp RAG Assistant',
    },
    badge: { pt: 'PESQUISA · NEES', en: 'RESEARCH · NEES' },
    shortDesc: {
      pt: 'Assistente multi-usuário integrado à API Oficial do WhatsApp (Meta) para suporte contextualizado em bases documentais.',
      en: 'Multi-user assistant integrated with Meta WhatsApp Cloud API for contextualized support over institutional documentation.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Controle de escopo por perfil gerenciado via estado da conversa e prompt, evitando complexidade artificial no banco vetorial, com concorrência em Flask.',
      en: 'Profile-based access managed via conversation state and prompt instructions rather than over-engineered vector filters, with concurrent Flask webhooks.',
    },
    context: {
      pt: 'Desenvolvido adjunto ao NEES (Núcleo de Excelência em Tecnologias Sociais) para atender usuários finais e equipes de suporte diretamente pelo WhatsApp.',
      en: 'Built affiliated with NEES (Center of Excellence in Social Technologies) to serve end-users and support teams directly on WhatsApp.',
    },
    results: {
      pt: 'Pipeline multi-usuário operacional com memória por janela (LangChain + FAISS + Gemini) e avaliação honesta sem métricas fabricadas.',
      en: 'Working multi-user pipeline with windowed memory (LangChain + FAISS + Gemini) and rigorous, uninflated evaluation.',
    },
    stack: ['Python', 'Flask', 'LangChain', 'FAISS', 'Gemini', 'Meta API'],
    githubUrl: 'https://github.com/cesaryuri',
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
      pt: 'Agente Corporativo Text-to-SQL',
      en: 'Corporate Text-to-SQL Analytics Agent',
    },
    badge: { pt: 'PESQUISA · NEES', en: 'RESEARCH · NEES' },
    shortDesc: {
      pt: 'Ferramenta analítica independente voltada a gestores para gerar relatórios de alocação de creches via linguagem natural.',
      en: 'Dedicated analytics agent enabling managers to generate daycare allocation reports from PostgreSQL via natural language.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'Separação clara de produto (gestores vs. chatbot de suporte) e orquestração multi-etapas com grafos de estado no LangGraph.',
      en: 'Clear product separation (managers vs. support chatbot) orchestrated with stateful multi-step graphs in LangGraph.',
    },
    context: {
      pt: 'Desenvolvido adjunto ao NEES para permitir consultas analíticas confiáveis sobre views e tabelas relacionais de filas escolares sem escrita manual de SQL.',
      en: 'Developed affiliated with NEES to enable reliable analytical queries over school queue views and relational tables without manual SQL.',
    },
    results: {
      pt: 'Pipeline automatizado de tradução NL-to-SQL e geração de relatórios estruturados via interface Streamlit.',
      en: 'Automated NL-to-SQL pipeline and structured report generation delivered through an interactive Streamlit interface.',
    },
    stack: ['Python', 'LangGraph', 'LangChain', 'PostgreSQL', 'Streamlit'],
    githubUrl: 'https://github.com/cesaryuri',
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

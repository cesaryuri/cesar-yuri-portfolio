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
    problem: {
      pt: 'As informações da loja estavam divididas entre seis arquivos CSV (produtos, estoque, promoções e pedidos) e um PDF de políticas comerciais. Enviar CSVs crus ao LLM ou gerar código Pandas em tempo de execução trazia risco de inconsistências e erros em regras de negócio.',
      en: 'Store information was split across six CSV tables (products, inventory, promotions, and orders) and a store-policy PDF. Passing raw CSVs to the LLM or generating runtime Pandas code risked inconsistent calculations and broken business rules.',
    },
    architectureNotes: {
      pt: [
        'Ingestão estruturada: os seis CSVs passam por limpeza na inicialização e são carregados no SQLite com views dedicadas (vw_catalogo_produtos e vw_pedidos_detalhados).',
        'Recuperação semântica (RAG): o PDF de políticas é extraído via pypdf, dividido em trechos de 1.000 caracteres (sobreposição de 200), convertido com text-embedding-3-small e indexado no FAISS (top-5 trechos).',
        'Orquestração: um grafo LangGraph coordena o nó do agente (gpt-5.4-mini) e as ferramentas query_sql e search_store_policies com limite configurável de iterações.',
        'Interface: aplicação Streamlit baseada em protótipo no Figma, com inspeção das ferramentas acionadas, exportação da conversa em Markdown e entrada opcional por voz.',
      ],
      en: [
        'Structured ingestion: six CSV tables are cleaned on startup and loaded into SQLite with dedicated views (vw_catalogo_produtos and vw_pedidos_detalhados).',
        'Semantic retrieval (RAG): the policy PDF is parsed with pypdf, chunked into 1,000-character segments (200-character overlap), embedded with text-embedding-3-small, and indexed in FAISS (top-5 chunks).',
        'Orchestration: a LangGraph workflow coordinates the agent node (gpt-5.4-mini) and the query_sql / search_store_policies tools with a configurable iteration cap.',
        'Interface: Streamlit chat app designed from a Figma prototype, featuring tool-call inspection, Markdown export, and optional voice input.',
      ],
    },
    engineeringHighlights: {
      pt: [
        'Regras de negócio nas views SQL: a não cumulatividade do desconto de 5% no Pix com promoções ativas e o zeramento de estoque de produtos descontinuados são resolvidos na camada SQL, reduzindo junções e cálculos propensos a erro no LLM.',
        'Segurança de consulta: a ferramenta query_sql aplica verificações básicas para restringir a execução a consultas somente leitura.',
        'Escolha do modelo (gpt-5.4-mini): equilíbrio entre precisão na geração de SQL complexo, latência e custo operacional, mantendo embeddings e recuperação vetorial desacoplados.',
      ],
      en: [
        'Business rules in SQL views: non-cumulative 5% Pix discounts with active promotions and zeroing stock for discontinued items are handled in SQL, reducing error-prone joins and calculations by the LLM.',
        'Query guardrail: the query_sql tool enforces basic read-only checks at the application level.',
        'Model choice (gpt-5.4-mini): balanced SQL reasoning accuracy, response latency, and operational cost while keeping embeddings and vector retrieval decoupled.',
      ],
    },
    results: {
      pt: 'Arquitetura híbrida com dados migrados de CSV para SQLite, ferramentas separadas por responsabilidade e documentação das decisões de engenharia.',
      en: 'Hybrid architecture with data migrated from CSV to SQLite, tools separated by responsibility, and documented engineering decisions.',
    },
    resultEvidences: {
      pt: [
        '4 cenários ponta a ponta documentados com transcrições reais e capturas de tela (catálogo e promoções, pedido + políticas híbridas, produto fora de estoque/guardrails e encaminhamento humano).',
        'Respostas híbridas em um único turno combinando consulta SQL no pedido #4 com regras de devolução, troca e garantia recuperadas via FAISS.',
        'Análise exploratória documentada em notebook (notebooks/analise_exploratoria.ipynb) antes da modelagem relacional.',
      ],
      en: [
        '4 end-to-end scenarios documented with real transcripts and screenshots (catalog & promotions, hybrid order + policy query, out-of-stock/guardrails, and human handoff).',
        'Single-turn hybrid answers combining SQL lookup on order #4 with return, exchange, and warranty policies retrieved via FAISS.',
        'Exploratory data analysis documented in a notebook (notebooks/analise_exploratoria.ipynb) prior to relational modeling.',
      ],
    },
    learnings: {
      pt: [
        'Contaminação de contexto em sessões longas: em diálogos extensos após consultar pedidos de clientes, o LLM pode misturar dados de cliente com canais oficiais da loja, o que pode ser evitado com uma ferramenta determinística get_store_info e mascaramento de PII nos resultados SQL.',
        'Roteamento por tarefa: nem toda etapa exige o mesmo modelo; modelos maiores fazem diferença no Text-to-SQL complexo, enquanto embeddings e síntese simples podem rodar em modelos mais leves.',
      ],
      en: [
        'Context contamination in long sessions: after querying customer orders, the LLM can occasionally mix customer details with official store contacts, which can be avoided with a deterministic get_store_info tool and PII masking on SQL results.',
        'Task-specific routing: complex Text-to-SQL benefits from stronger reasoning models, while retrieval and simpler synthesis can be evaluated on lighter models.',
      ],
    },
    stack: ['Python', 'LangGraph', 'Tool Calling', 'RAG', 'Text-to-SQL', 'FAISS', 'SQLite', 'Streamlit', 'APIs'],
    githubUrl: 'https://github.com/cesaryuri/desafio-ai-engineer-artefact',
    externalLinks: [
      {
        label: { pt: 'CENÁRIOS & TRANSCRIÇÕES', en: 'SCENARIOS & TRANSCRIPTS' },
        url: 'https://github.com/cesaryuri/desafio-ai-engineer-artefact/blob/main/examples/exemplos_conversas.md',
      },
    ],
    media: {
      src: '/projects/artefact/app-home.png',
      alt: {
        pt: 'Interface principal do assistente Empório da Música no Streamlit',
        en: 'Main Streamlit interface of the Empório da Música assistant',
      },
      caption: {
        pt: 'Interface principal da aplicação em Streamlit, baseada em protótipo desenvolvido no Figma.',
        en: 'Main Streamlit application interface, built from a Figma prototype.',
      },
    },
    gallery: [
      {
        src: '/projects/artefact/app-conversation.png',
        alt: {
          pt: 'Exemplo de conversa consultando catálogo de violões',
          en: 'Conversation example querying the guitar catalog',
        },
        caption: {
          pt: 'Consulta ao catálogo de produtos com recomendações e checagem de disponibilidade via SQLite.',
          en: 'Product catalog query with recommendations and availability check via SQLite.',
        },
      },
      {
        src: '/projects/artefact/scenario-01-catalog-promotions.png',
        alt: {
          pt: 'Cenário 01: consulta de catálogo, promoções ativas e regra do Pix',
          en: 'Scenario 01: catalog lookup, active promotions, and Pix rule',
        },
        caption: {
          pt: 'Cenário 01: Promoção ativa e regra de não cumulatividade do desconto no Pix.',
          en: 'Scenario 01: Active promotion and non-cumulative Pix discount rule.',
        },
      },
      {
        src: '/projects/artefact/scenario-02-order-and-policies.png',
        alt: {
          pt: 'Cenário 02: consulta híbrida de status do pedido via SQL e políticas via RAG',
          en: 'Scenario 02: hybrid order status lookup via SQL and store policies via RAG',
        },
        caption: {
          pt: 'Cenário 02: Recuperação híbrida com status do pedido via SQL e regras de devolução e garantia via RAG.',
          en: 'Scenario 02: Hybrid retrieval combining order status via SQL with return and warranty policies via RAG.',
        },
      },
      {
        src: '/projects/artefact/scenario-03-out-of-stock-and-guardrails.png',
        alt: {
          pt: 'Cenário 03: produto indisponível, sugestões alternativas e guardrails',
          en: 'Scenario 03: out-of-stock handling, alternatives, and guardrails',
        },
        caption: {
          pt: 'Cenário 03: Tratamento de itens indisponíveis, sugestão de alternativas e guardrails de prompt.',
          en: 'Scenario 03: Out-of-stock handling, alternative suggestions, and prompt guardrails.',
        },
      },
      {
        src: '/projects/artefact/scenario-04-human-handoff.png',
        alt: {
          pt: 'Cenário 04: canais de atendimento e encaminhamento humano',
          en: 'Scenario 04: support channels and human handoff',
        },
        caption: {
          pt: 'Cenário 04: Encaminhamento e consulta aos canais oficiais de atendimento da loja.',
          en: 'Scenario 04: Human handoff and official store support channels.',
        },
      },
    ],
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
    id: 'faq-rag-chatbot',
    code: 'CY-02',
    module: 'mod-01',
    wide: true,
    title: {
      pt: 'Assistente RAG para WhatsApp',
      en: 'WhatsApp RAG Assistant',
    },
    badge: { pt: 'PESQUISA · ARTIGO ENIAC/SBC', en: 'RESEARCH · ENIAC/SBC PAPER' },
    shortDesc: {
      pt: 'Assistente conectado à API oficial do WhatsApp para responder perguntas com base em documentos PDF, adaptando as respostas a diferentes perfis de usuário.',
      en: 'Assistant connected to the official WhatsApp API to answer questions from PDF documents, adapting responses to different user profiles.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O perfil de acesso é controlado pelo estado da conversa e por restrições explícitas no prompt, garantindo respostas restritas ao contexto permitido enquanto o Flask atende os webhooks.',
      en: 'Access profiles are controlled through conversation state and explicit prompt constraints, keeping answers within the allowed context while Flask handles webhooks.',
    },
    context: {
      pt: 'Desenvolvido no contexto da pesquisa vinculada ao NEES para responder dúvidas frequentes (FAQ) com base em documentos PDF de forma contextualizada, respeitando o nível de acesso de cada perfil.',
      en: 'Developed as part of research affiliated with NEES to answer frequently asked questions (FAQ) from PDF documents in a contextualized way, respecting each profile’s access level.',
    },
    architectureNotes: {
      pt: [
        'Base em PDF processada em trechos de 1.000 caracteres (overlap de 200) e indexada localmente em FAISS com reconstrução automática.',
        'Backend em Python e Flask recebendo webhooks da API oficial do WhatsApp, com busca vetorial (k = 5) via LangChain e memória de curto prazo (window memory).',
        'Controle de fluxo baseado em estado condicionando escopo, tom e detalhamento a quatro perfis de acesso anonimizados.',
      ],
      en: [
        'PDF knowledge base split into 1,000-character chunks (200 overlap) and indexed locally in FAISS with automatic rebuild.',
        'Python and Flask backend handling official WhatsApp API webhooks, vector search (k = 5) via LangChain, and short-term window memory.',
        'State-based flow control adapting scope, tone, and detail across four anonymized access profiles.',
      ],
    },
    results: {
      pt: 'Integração funcional com a API oficial do WhatsApp e avaliação comparativa entre 6 LLMs comerciais e open-source (famílias Gemini, GPT, Llama e Gemma via Ollama) usando DeepEval (GEval), além de análise de latência e custo. O trabalho foi publicado no ENIAC/SBC.',
      en: 'Working integration with the official WhatsApp API and comparative evaluation of 6 commercial and open-source LLMs (Gemini, GPT, Llama, and Gemma via Ollama) using DeepEval (GEval), alongside latency and cost analysis. The work was published at ENIAC/SBC.',
    },
    resultEvidences: {
      pt: [
        'Artigo publicado no ENIAC/SBC: "A Comparative Analysis of LLMs in a FAQ Chatbot: A Case Study".',
        'Avaliação em 39 perguntas de FAQ entre 4 perfis anonimizados: modelos comerciais superaram os open-source locais no GEval (DeepEval); GPT-5.2 equilibrou qualidade e latência, e GPT-5-mini teve o menor custo entre os pagos.',
      ],
      en: [
        'Paper published at ENIAC/SBC: "A Comparative Analysis of LLMs in a FAQ Chatbot: A Case Study".',
        'Evaluated across 39 FAQ questions and 4 anonymized profiles: commercial models outperformed local open-source models on GEval (DeepEval); GPT-5.2 balanced quality and latency, while GPT-5-mini had the lowest cost among paid APIs.',
      ],
    },
    stack: ['Python', 'Flask', 'LangChain', 'FAISS', 'Ollama', 'DeepEval', 'Gemini', 'GPT', 'Meta WhatsApp API'],
    externalLinks: [
      {
        label: { pt: 'ARTIGO ENIAC · SBC', en: 'ENIAC · SBC PAPER' },
        url: 'https://sol.sbc.org.br/index.php/eniac/article/view/47010/46767',
      },
    ],
    diagram: {
      pt: {
        input: { label: 'WhatsApp Meta API', sub: 'Webhooks + 4 Perfis' },
        core: { label: 'Flask + LangChain', sub: 'Estado & Prompt por Perfil', accent: true },
        branches: [
          { label: 'FAISS Vector DB', sub: 'PDF · Chunks 1000 · k=5' },
          { label: 'Window Memory', sub: 'Contexto por Usuário' },
        ],
        output: { label: 'Resposta no WhatsApp', sub: 'Avaliação DeepEval · 6 LLMs' },
      },
      en: {
        input: { label: 'Meta WhatsApp API', sub: 'Webhooks + 4 Profiles' },
        core: { label: 'Flask + LangChain', sub: 'State & Profile Prompt', accent: true },
        branches: [
          { label: 'FAISS Vector DB', sub: 'PDF · 1000-char Chunks · k=5' },
          { label: 'Window Memory', sub: 'Per-User Context' },
        ],
        output: { label: 'WhatsApp Reply', sub: 'DeepEval · 6 LLMs Evaluated' },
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
    badge: { pt: 'PESQUISA · ARTIGO ENIAC/SBC', en: 'RESEARCH · ENIAC/SBC PAPER' },
    shortDesc: {
      pt: 'Aplicação de IA generativa que transforma perguntas em linguagem natural em consultas SQL validadas sobre PostgreSQL e relatórios textuais em interface Streamlit.',
      en: 'Generative AI application that turns natural-language questions into validated SQL queries over PostgreSQL and written reports through a Streamlit interface.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'O LangGraph coordena geração, validação SELECT-only via SQLAlchemy e execução no PostgreSQL; os resultados consultados alimentam o modelo que redige a análise em linguagem natural.',
      en: 'LangGraph coordinates SQL generation, SELECT-only validation via SQLAlchemy, and execution on PostgreSQL; query results then feed the model that writes the analysis in natural language.',
    },
    context: {
      pt: 'Desenvolvido no contexto da pesquisa vinculada ao NEES. A aplicação conecta uma interface de usuário a um banco relacional PostgreSQL real para explorar dados por perguntas em português, sem exigir escrita manual de SQL.',
      en: 'Developed as part of research affiliated with NEES. The application connects a user interface to a real PostgreSQL relational database so users can explore data through Portuguese questions without writing SQL manually.',
    },
    architectureNotes: {
      pt: [
        'Grafo de estados em LangGraph com nós de inferência e execução de ferramentas, controlando iterações do agente.',
        'Injeção automática do esquema relacional via LangChain e validação via SQLAlchemy aceitando exclusivamente consultas SELECT (rejeitando DDL/DML).',
        'Execução contra banco PostgreSQL real e síntese dos resultados em linguagem natural na interface Streamlit.',
      ],
      en: [
        'LangGraph state graph with inference and tool-execution nodes and configurable iteration limits.',
        'Automatic relational schema injection via LangChain and SQLAlchemy validation allowing strictly SELECT-only queries (blocking DDL/DML).',
        'Execution against a real PostgreSQL database with natural-language synthesis in the Streamlit interface.',
      ],
    },
    results: {
      pt: 'Cinco LLMs (Gemini 2.5 Flash, Gemini 2.5 Pro, GPT-4o, GPT-5 mini e GPT-5.2) foram avaliados em 22 perguntas originais em português usando Execution Accuracy (EX) e equivalência semântica (EM). O trabalho foi publicado no ENIAC/SBC.',
      en: 'Five LLMs (Gemini 2.5 Flash, Gemini 2.5 Pro, GPT-4o, GPT-5 mini, and GPT-5.2) were evaluated across 22 original Portuguese questions using Execution Accuracy (EX) and semantic equivalence (EM). The work was published at ENIAC/SBC.',
    },
    resultEvidences: {
      pt: [
        'Artigo publicado no ENIAC/SBC: "Comparative Evaluation of Large Language Models in the Text-to-SQL Task in a Real Domain-Specific Database".',
        'Gemini 2.5 Flash liderou em Execution Accuracy (72,7%); Gemini 2.5 Pro e GPT-5.2 lideraram em correção semântica (77,3%), com o GPT-5.2 resolvendo 100% das consultas de alta complexidade.',
      ],
      en: [
        'Paper published at ENIAC/SBC: "Comparative Evaluation of Large Language Models in the Text-to-SQL Task in a Real Domain-Specific Database".',
        'Gemini 2.5 Flash led Execution Accuracy (72.7%); Gemini 2.5 Pro and GPT-5.2 led semantic correctness (77.3%), with GPT-5.2 solving 100% of high-complexity queries.',
      ],
    },
    stack: ['Python', 'LangGraph', 'LangChain', 'SQLAlchemy', 'PostgreSQL', 'Streamlit', 'Text-to-SQL'],
    externalLinks: [
      {
        label: { pt: 'ARTIGO ENIAC · SBC', en: 'ENIAC · SBC PAPER' },
        url: 'https://sol.sbc.org.br/index.php/eniac/article/view/47067/46824',
      },
    ],
    diagram: {
      pt: {
        input: { label: 'Usuário / Streamlit', sub: 'Pergunta em Português' },
        core: { label: 'Grafo LangGraph', sub: 'Inferência & Validação', accent: true },
        branches: [
          { label: 'LangChain Schema', sub: 'Injeção Automática' },
          { label: 'SQLAlchemy Guard', sub: 'SELECT-only · PostgreSQL' },
        ],
        output: { label: 'Relatório & Avaliação', sub: 'EX · EM · 5 LLMs' },
      },
      en: {
        input: { label: 'User / Streamlit', sub: 'Portuguese Question' },
        core: { label: 'LangGraph State', sub: 'Inference & Validation', accent: true },
        branches: [
          { label: 'LangChain Schema', sub: 'Automatic Injection' },
          { label: 'SQLAlchemy Guard', sub: 'SELECT-only · PostgreSQL' },
        ],
        output: { label: 'Report & Evaluation', sub: 'EX · EM · 5 LLMs' },
      },
    },
  },
  {
    id: 'mconf-olist-analysis',
    code: 'CY-12',
    module: 'mod-01',
    title: {
      pt: 'Análise de dados Olist & IBGE (Desafio Mconf)',
      en: 'Olist & IBGE Data Analysis (Mconf Challenge)',
    },
    badge: { pt: 'DADOS · DESAFIO MCONF', en: 'DATA · MCONF CHALLENGE' },
    shortDesc: {
      pt: 'Análise exploratória e diagnóstico de qualidade das bases Olist e IBGE em Python para identificar gargalos de integração, padrões temporais e oportunidades de expansão regional.',
      en: 'Exploratory analysis and data-quality diagnostics over Olist and IBGE datasets in Python to uncover integration bottlenecks, temporal patterns, and regional growth opportunities.',
    },
    decisionTitle: { pt: 'DECISÃO DE ENGENHARIA', en: 'ENGINEERING DECISION' },
    decision: {
      pt: 'A junção das bases Olist e IBGE revelou perda de ~0,73% dos registros por variações na escrita de cidades (ex.: "mogi-guacu" vs "mogi guaçu"); a recomendação técnica foi padronizar a integração usando CEP como chave.',
      en: 'Joining Olist and IBGE tables revealed ~0.73% record loss caused by city-name spelling variations (e.g., "mogi-guacu" vs "mogi guaçu"); the technical recommendation was standardizing integration via postal code (CEP) keys.',
    },
    context: {
      pt: 'Projeto desenvolvido no Google Colab em Python para o desafio técnico da Mconf, cruzando dados públicos de e-commerce da Olist (clientes, pedidos e geolocalização) com dados populacionais do IBGE.',
      en: 'Built in Python on Google Colab for the Mconf technical challenge, cross-referencing Olist public e-commerce datasets (customers, orders, geolocation) with IBGE population data.',
    },
    problem: {
      pt: 'Avaliar a integridade e padronização de bases reais com mais de 1 milhão de registros de geolocalização, identificar inconsistências entre tabelas e transformar os dados em recomendações práticas de expansão de mercado.',
      en: 'Assess data integrity across real datasets with over 1 million geolocation records, detect cross-table inconsistencies, and turn findings into actionable market-expansion recommendations.',
    },
    architectureNotes: {
      pt: [
        'Entendimento & modelagem: análise de cardinalidade e relações entre clientes, pedidos, geolocalização (Olist) e população municipal (IBGE).',
        'Limpeza e qualidade: auditoria de nulos (2.965 pedidos sem data de entrega), duplicidades e 8.011 nomes únicos de cidades frente aos 5.570 municípios oficiais do Brasil.',
        'Exploração & visualização: gráficos com Matplotlib e Seaborn cobrindo concentração estadual, penetração de mercado por cidade, evolução mensal e distribuição por hora do dia.',
      ],
      en: [
        'Data understanding & modeling: cardinality and relationship checks across customers, orders, geolocation (Olist), and municipal population (IBGE).',
        'Cleaning & quality audit: null checks (2,965 orders missing delivery dates), duplicates, and 8,011 unique city strings compared against Brazil’s 5,570 official municipalities.',
        'Exploration & visualization: Matplotlib and Seaborn charts covering state concentration, city-level market penetration, monthly order trends, and hourly demand.',
      ],
    },
    engineeringHighlights: {
      pt: [
        'Diagnóstico de perda na junção (~0,73%) rastreado até falta de normalização textual nos nomes de municípios, embasando a troca para chave por CEP.',
        'Cruzamento com dados populacionais do IBGE para calcular penetração de mercado e priorizar cidades subatendidas fora do eixo Sudeste.',
      ],
      en: [
        'Traced ~0.73% join loss to unnormalized city-name strings, supporting a shift to standardized postal-code (CEP) join keys.',
        'Cross-referenced IBGE population counts to compute market penetration and rank underserved cities outside the Southeast corridor.',
      ],
    },
    results: {
      pt: 'Mapeamento de 99.441 pedidos únicos e 96.096 clientes (~3.300 recorrentes), identificando concentração em São Paulo, pico de vendas na Black Friday e janela principal de compras entre 10h e 22h.',
      en: 'Mapped 99,441 unique orders and 96,096 customers (~3,300 repeat buyers), identifying São Paulo concentration, a Black Friday sales peak, and peak purchasing hours between 10:00 and 22:00.',
    },
    resultEvidences: {
      pt: [
        'Qualidade: 0 nulos na base de clientes; 2.965 pedidos sem data de entrega sinalizando possíveis gargalos logísticos; 8.011 cidades únicas na geolocalização (>1M de linhas) vs 5.570 municípios oficiais.',
        'Expansão regional: baixa penetração no Norte e Nordeste, com destaque para São José de Ribamar (245 mil hab., apenas 14 clientes), Manaus (>2,1M hab.), Marabá, Parauapebas e Juazeiro do Norte.',
        'Notebook completo reproduzível no Google Colab com metodologia em 5 etapas e visualizações.',
      ],
      en: [
        'Data quality: zero nulls in customers; 2,965 orders missing delivery dates pointing to logistics bottlenecks; 8,011 unique geolocation city names (>1M rows) vs 5,570 official municipalities.',
        'Regional growth: low penetration in North and Northeast Brazil, highlighting São José de Ribamar (245k pop., only 14 customers), Manaus (>2.1M pop.), Marabá, Parauapebas, and Juazeiro do Norte.',
        'Full reproducible Google Colab notebook with 5-stage methodology and charts.',
      ],
    },
    learnings: {
      pt: [
        'Chaves textuais como nome de cidade geram perdas silenciosas em joins; identificadores padronizados (CEP/código IBGE) são essenciais antes de análises geográficas.',
        'Evoluções mapeadas: dashboards interativos e modelos preditivos para priorização de expansão regional.',
      ],
      en: [
        'Textual join keys such as city names cause silent record loss; standardized identifiers (CEP / IBGE code) are essential before geospatial analysis.',
        'Mapped next steps: interactive dashboards and predictive models for regional market expansion.',
      ],
    },
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Google Colab', 'EDA'],
    githubUrl: 'https://github.com/cesaryuri/Desafio-Analise-de-Dados-MCONF',
    externalLinks: [
      {
        label: { pt: 'ABRIR NO COLAB', en: 'OPEN IN COLAB' },
        url: 'https://colab.research.google.com/drive/1EPyGNjaqEnnRqpugaYwTmq_7YEUzPR_w',
      },
    ],
    media: {
      src: '/projects/mconf/oportunidades-penetracao.png',
      alt: {
        pt: 'Gráfico de cidades com menor penetração de mercado e maior potencial de expansão',
        en: 'Chart of cities with lowest market penetration and highest expansion potential',
      },
      caption: {
        pt: 'Cidades com maior potencial de crescimento fora do eixo tradicional (cruzamento Olist × IBGE).',
        en: 'Cities with highest growth potential outside the core region (Olist × IBGE cross-analysis).',
      },
    },
    gallery: [
      {
        src: '/projects/mconf/evolucao-mensal-pedidos.png',
        alt: {
          pt: 'Gráfico de evolução mensal do volume de pedidos na base Olist',
          en: 'Line chart of monthly order volume in the Olist dataset',
        },
        caption: {
          pt: 'Evolução mensal de pedidos com crescimento consistente até 2017 e pico na Black Friday.',
          en: 'Monthly order trend showing steady growth through 2017 and a Black Friday peak.',
        },
      },
      {
        src: '/projects/mconf/volume-pedidos-hora.png',
        alt: {
          pt: 'Gráfico de volume de pedidos por hora do dia',
          en: 'Bar chart of order volume by hour of the day',
        },
        caption: {
          pt: 'Distribuição de compras ao longo do dia: maior volume entre 10h e 22h, com pico à tarde.',
          en: 'Hourly order distribution: highest purchasing volume between 10:00 and 22:00, peaking in the afternoon.',
        },
      },
      {
        src: '/projects/mconf/distribuicao-geografica.png',
        alt: {
          pt: 'Top 20 estados com maior volume de clientes na Olist',
          en: 'Top 20 Brazilian states by Olist customer volume',
        },
        caption: {
          pt: 'Top 20 estados por volume de clientes, mostrando forte concentração em São Paulo.',
          en: 'Top 20 states by customer volume, highlighting heavy concentration in São Paulo.',
        },
      },
    ],
    diagram: {
      pt: {
        input: { label: 'Bases Olist + IBGE', sub: '99k Pedidos · >1M Geoloc' },
        core: { label: 'Pipeline Python / Pandas', sub: 'Limpeza & Qualidade', accent: true },
        branches: [
          { label: 'Diagnóstico de Joins', sub: 'Perda 0,73% · Chave CEP' },
          { label: 'EDA & Visualização', sub: 'Matplotlib · Seaborn' },
        ],
        output: { label: 'Insights de Expansão', sub: 'Penetração · Sazonalidade' },
      },
      en: {
        input: { label: 'Olist + IBGE Data', sub: '99k Orders · >1M Geoloc' },
        core: { label: 'Python / Pandas Pipeline', sub: 'Cleaning & Quality', accent: true },
        branches: [
          { label: 'Join Diagnostics', sub: '0.73% Loss · CEP Key' },
          { label: 'EDA & Visualization', sub: 'Matplotlib · Seaborn' },
        ],
        output: { label: 'Expansion Insights', sub: 'Penetration · Seasonality' },
      },
    },
  },
];

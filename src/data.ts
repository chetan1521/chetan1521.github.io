export const profile = {
  name: 'Chetan C',
  role: 'Software Development Engineer',
  email: 'Chetangowda1521@gmail.com',
  phone: '+91 98869 98081',
  phoneHref: 'tel:+919886998081',
  linkedin: 'https://www.linkedin.com/in/chetan-c-1ba71123b/',
  github: 'https://github.com/chetan1521',
}

export const facts = [
  { value: '130+', label: 'enterprise connectors built in one month' },
  { value: '400,000+', label: 'AI requests a day on a model I fine-tuned' },
  { value: '10 million+', label: 'documents searched in under 2 seconds' },
  { value: '0 wrong', label: 'numbers published in 80 AI evaluation runs' },
]

export type Work = {
  title: string
  kind: string
  problem: string
  points: string[]
  stack: string[]
}

export const work: Work[] = [
  {
    title: 'OpenKnowra Studio',
    kind: 'Enterprise AI platform',
    problem:
      'Company knowledge sits in dozens of systems and written procedures. Studio turns it into AI agents people can trust. I work across all four of its modules.',
    points: [
      'Built 130+ read-only connectors in one month, including Databricks Delta Sharing, Azure Data Factory, AWS Glue and ClickHouse.',
      'Unified records from separate systems into one Neo4j knowledge graph, with record matching and incremental updates.',
      'Built a data assistant and chat widget with source-traced answers. One script tag adds it to any website.',
      'Added an agent harness with retries, crash recovery and duplicate-write protection, plus automated evals before release.',
    ],
    stack: ['Node.js', 'TypeScript', 'React', 'Neo4j', 'LLM agents', 'Evals'],
  },
  {
    title: 'Dynamic Browser Agent',
    kind: 'Self-repairing job crawler',
    problem:
      'Every career site is built differently, and scrapers break when a site changes. This agent works out how a site loads its jobs, and repairs itself when that stops working.',
    points: [
      'Opens a career site, intercepts its network traffic, finds the backend API serving the jobs and calls it directly.',
      'Saves each verified API pattern, so repeat crawls of known sites need no AI calls.',
      'Detects a broken or empty API, then finds, tests and maps the new one, with page scraping as a fallback.',
      'Supplied hundreds of thousands of structured job listings to iExchange.ai, a consumer app.',
    ],
    stack: ['Python', 'LangGraph', 'Selenium', 'Claude on Bedrock', 'MongoDB', 'Kafka', 'Docker'],
  },
  {
    title: 'Conversational Data Agent',
    kind: 'Assistant for workforce data',
    problem:
      'Answers about a workforce are spread across databases, graphs and resumes. This assistant lets people ask in plain language and follow up.',
    points: [
      'Cut query-resolution latency by about 60% by replacing custom middleware with one Model Context Protocol (MCP) layer.',
      'Connected Claude to MongoDB, Pinecone, Neo4j, the HCM platform and Amazon S3.',
      'Kept answers grounded with read-only tools, input validation and replies drawn only from tool results.',
    ],
    stack: ['Python', 'MCP', 'Claude', 'FastAPI', 'MongoDB', 'Pinecone', 'Neo4j', 'Docker'],
  },
  {
    title: 'Skill Extraction Service',
    kind: 'In-house fine-tuned model',
    problem:
      'Reading skills from job descriptions with a commercial model was expensive and sent data outside the company. A small in-house model does the job instead.',
    points: [
      'Cut monthly cost by about two-thirds by replacing Gemini with a Llama 3.2 1B model fine-tuned with LoRA.',
      'Handles 400,000+ requests a day on 4 GPUs, with data kept on company servers.',
      "Returns each job's top 7 skills in priority order, with interchangeable skills grouped together.",
    ],
    stack: ['Llama 3.2', 'LoRA', 'Hugging Face', 'Python', 'GPU serving'],
  },
]

export const moreWork = [
  {
    title: 'Document search with cited answers',
    text: 'RAG over 10 million+ documents in under 2 seconds, using hybrid keyword and vector search, cross-encoder reranking and Redis caching.',
  },
  {
    title: 'Workforce demand forecasting',
    text: '12-month hiring forecasts for enterprise clients. Backtests 21 models, including Prophet and LSTM, and picks the best for each job profile.',
  },
  {
    title: 'Skill matching at scale',
    text: 'FAISS semantic search that cut matching from days to minutes for 1 million+ candidate-job pairs.',
  },
  {
    title: 'Faster document translation',
    text: 'Made translation 4.5 times faster on the same GPU by serving TranslateGemma with vLLM.',
  },
]

export const squad = {
  repo: 'https://github.com/chetan1521/nyc-taxi-revenue-databricks',
  steps: [
    { name: 'Raw data', text: 'Taxi file loaded into a pinned Delta table version' },
    { name: 'Profiler', text: 'Compares it with a known good month and flags changes' },
    { name: 'Builder', text: 'Writes one Spark SQL query for the report' },
    { name: 'Verifier', text: 'Recomputes the totals without seeing the builder’s SQL' },
  ],
  results: [
    'Reported revenue for 2.96 million trips on Databricks, matching an earlier DuckDB version to the cent.',
    'Handled all 13 data-change scenarios correctly in local Spark tests, such as dollars silently becoming cents.',
    'Published no wrong numbers in 80 runs across 10 models on Amazon Bedrock, tested on the DuckDB version.',
  ],
  stack: ['Databricks', 'PySpark', 'Delta Lake', 'LangGraph', 'SQL', 'Amazon Bedrock'],
}

export const openSource = [
  {
    title: 'grounded-rag-mcp',
    text: 'An MCP server that gives any LLM app cited answers from your own documents. Includes hybrid search, reranking and a built-in eval harness. Published in Python and TypeScript.',
    links: [
      { label: 'PyPI', url: 'https://pypi.org/project/grounded-rag-mcp/' },
      { label: 'npm', url: 'https://www.npmjs.com/package/grounded-rag-mcp' },
      { label: 'Python code', url: 'https://github.com/chetan1521/grounded-rag-mcp' },
      { label: 'TypeScript code', url: 'https://github.com/chetan1521/grounded-rag-mcp-ts' },
    ],
  },
  {
    title: 'MCP Agent Chatbot',
    text: 'A LangGraph chatbot in which Claude queries live MongoDB data through the Model Context Protocol, with Redis caching repeat questions.',
    links: [{ label: 'Code', url: 'https://github.com/chetan1521/mcp-agent-chatbot' }],
  },
  {
    title: 'MedRAG Paper Assistant',
    text: 'Question answering over PubMed abstracts, combining keyword and vector search with reranking and a Neo4j citation graph.',
    links: [{ label: 'Code', url: 'https://github.com/chetan1521/medrag-paper-assistant' }],
  },
  {
    title: 'Clinical Trial Crawler',
    text: 'A LangGraph browser agent that navigates clinical trial registries without hand-written selectors and returns structured records.',
    links: [{ label: 'Code', url: 'https://github.com/chetan1521/clinical-trial-crawler' }],
  },
]

export const roles = [
  {
    period: 'Jan 2026 – Present',
    title: 'Software Development Engineer',
    points: [
      'Build OpenKnowra Studio, data and browser agents, and the AI services behind enterprise and consumer products.',
      'Consolidated 42,000 job profiles into 1,343 with a LangGraph pipeline of six LLM stages on Amazon Bedrock.',
      'Deliver product integration and migration directly with enterprise customer teams.',
    ],
  },
  {
    period: 'May 2024 – Dec 2025',
    title: 'AI Analyst, Product Quality and Metrics',
    points: [
      'Built the workforce demand forecasting product, with data-quality checks and Power BI reporting.',
      'Mapped automation potential for 220,000+ employees by breaking 7,000+ roles into tasks with LLMs.',
      'Reduced manual taxonomy curation by about 70% with multi-agent pipelines on Vertex AI.',
    ],
  },
  {
    period: 'Jan 2024 – May 2024',
    title: 'Independent Consultant, AI and Data',
    points: ['Analyzed job-market data for clients and built LLM pipelines and Streamlit dashboards that showed skill gaps.'],
  },
]

export const skills = [
  ['Languages', 'Python, TypeScript, JavaScript, SQL, Node.js, React'],
  ['Data engineering', 'PySpark, Delta Lake, Databricks, ETL pipelines, data quality checks, web crawling'],
  ['Databases and search', 'MongoDB, Neo4j, DuckDB, ClickHouse, Redis, Elasticsearch, Pinecone, FAISS'],
  ['AI agents', 'LangGraph, MCP, multi-agent systems, function calling, RAG, agent harness, LLM evals'],
  ['Models', 'Claude, GPT-4, Gemini, Llama, LoRA fine-tuning, Hugging Face, vLLM, time-series forecasting'],
  ['Cloud and delivery', 'AWS Bedrock, Google Vertex AI, Azure OpenAI, Docker, Kafka, FastAPI, CI/CD, Power BI'],
]

export const certifications = [
  { name: 'Google Cloud Gen AI Academy', by: 'Google Cloud and Hack2Skill', url: 'https://certificate.hack2skill.com/user/genai4/2025H2S04GENAI-A400168' },
  { name: 'Prompt Design in Vertex AI', by: 'Google', url: 'https://www.credly.com/badges/732d6482-c17e-4a35-b632-100a1f43aa84/public_url' },
  { name: 'Develop GenAI Apps with Gemini and Streamlit', by: 'Google', url: 'https://www.credly.com/badges/8278e621-bfa1-403d-80c6-0d109edf383b/public_url' },
  { name: 'Build Real World AI Applications with Gemini and Imagen', by: 'Google', url: 'https://www.credly.com/badges/1a82d743-9d15-4630-af97-086ce0e726cf/public_url' },
]

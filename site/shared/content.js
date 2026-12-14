/* Single source of truth for all three portfolio designs. Edit here, every theme updates. */
window.PORTFOLIO = {
  name: "Sivasankaran K",
  short: "Siva",
  role: "AI Engineer",
  roles: ["Generative AI Engineer", "RAG Systems Builder", "Agentic AI (CrewAI)", "Cloud & Kubernetes Deployer"],
  tagline: "I build RAG, multi-agent and document-intelligence systems, and ship them to AWS, Azure, Kubernetes or your own data centre.",
  location: "Chennai, India",
  email: "sivakns29@gmail.com",
  linkedin: "https://www.linkedin.com/in/sivasankaran-k-b67663278",
  github: "https://github.com/Sivasankaran29",
  resume: "../assets/Sivasankaran_K_AI_Engineer_Resume.pdf",
  about: [
    "I'm an AI Engineer at Approlabs. I own AI applications end to end: requirements, data pipelines, LLM integration, APIs, containerization, CI/CD and deployment.",
    "My focus is grounded, production-grade GenAI: retrieval-augmented generation that cites its sources, agent teams that split hard document problems into specialist steps, and delivery pipelines that run the same container on a cloud or on-premise."
  ],
  stats: [
    { value: 95, suffix: "%+", label: "RAG answer accuracy" },
    { value: 30, suffix: " min", label: "lookup time, down from 3-4 hours" },
    { value: 1.5, suffix: "+ yrs", label: "building production AI" },
    { value: 17, suffix: "", label: "public repositories" }
  ],
  expertise: [
    { group: "Generative & Agentic AI", level: "core", items: ["RAG", "LLMs", "Prompt Engineering", "LangChain", "CrewAI", "Agentic AI", "Multi-Agent Systems", "Embeddings", "Vector Databases", "Knowledge Graphs", "NLP & OCR"] },
    { group: "Cloud & Containers", level: "core", items: ["AWS (EC2, S3, Bedrock)", "Azure (Azure OpenAI)", "Docker", "Kubernetes", "Linux", "On-Premise Deployment"] },
    { group: "CI/CD & Delivery", level: "core", items: ["Bitbucket Pipelines", "GitLab CI", "Git", "Automated build, test, release"] },
    { group: "Engineering", level: "core", items: ["Python", "FastAPI", "Flask", "REST APIs", "SQL", "MongoDB", "Streamlit"] },
    { group: "Data & ML", level: "working", items: ["Machine Learning", "Deep Learning", "Time-Series Forecasting", "Sentiment Analysis", "EDA", "Power BI"] }
  ],
  spotlight: ["AWS", "Docker", "Kubernetes", "Bitbucket", "CrewAI", "Agentic AI", "Azure", "LangChain", "FastAPI", "Python"],
  experience: [
    {
      role: "AI Engineer (joined as AI Intern)", org: "Approlabs", period: "June 2025 - Present",
      points: [
        "Own the full lifecycle of AI applications: requirements, data pipelines, LLM integration, APIs, containerization, deployment and monitoring.",
        "Build production RAG pipelines (ingestion, chunking, embeddings, vector retrieval, grounded answers) with 95%+ accuracy, cutting manual search from 3-4 hours to about 30 minutes.",
        "Containerize services with Docker, deploy on Kubernetes and AWS, and automate build, test and release through Bitbucket and GitLab CI/CD."
      ]
    }
  ],
  education: [
    { title: "M.Tech, Artificial Intelligence & Data Science", where: "SRM University", when: "Pursuing (weekend programme)" },
    { title: "B.Tech, Robotics & Automation", where: "Dr. M.G.R. Educational and Research Institute", when: "2020 - 2024, CGPA 7.93" },
    { title: "Advanced Programming & Data Science", where: "IIT-Madras (via GUVI)", when: "2024" }
  ],
  projects: [
    { name: "Industrial Document Extractor", tag: "Agentic AI", desc: "Five specialised LLM agents per page classify documents, extract equipment and hazards, embed content and build a property graph in MongoDB. Runs on Ollama, AWS Bedrock or Azure OpenAI.", stack: ["Python", "Multi-Agent", "MongoDB", "Docker", "Bedrock", "Azure OpenAI"], url: "https://github.com/Sivasankaran29/doc-extractor" },
    { name: "Agentic Document Extraction Framework", tag: "CrewAI", desc: "FastAPI + CrewAI implementation of a 21-algorithm pipeline: routing, classification, OCR and layout, table and figure analysis, hallucination checks and confidence scoring.", stack: ["CrewAI", "FastAPI", "OpenAI", "PyMuPDF"], url: "https://github.com/Sivasankaran29/Bodhi-extraction-phase-1" },
    { name: "CipherIntake", tag: "Security", desc: "Zero-knowledge, post-quantum encrypted client document portal. Browser-side encryption, hash-chained audit logs, tamper-evident receipts.", stack: ["TypeScript", "Next.js", "Cryptography"], url: "https://github.com/Sivasankaran29/cipherintake", live: "https://cipherintake.vercel.app", note: "Concept and architecture by me, UI built with AI-assisted design." },
    { name: "Ledger", tag: "AI Product", desc: "Personal finance adviser: budgeting, SIP planner, emergency-fund plan and a multi-provider LLM advisor with graceful fallback. 31 unit and 70 end-to-end checks.", stack: ["Next.js", "TypeScript", "SQLite/Turso", "LLM"], url: "https://github.com/Sivasankaran29/ledger", live: "https://ledger-brown-seven.vercel.app", note: "Concept and feature design by me, UI built with AI-assisted design." },
    { name: "Domain-Specific Legal Assistant", tag: "LLM", desc: "Indian-law information chatbot with strict domain control, structured JSON output, mandatory disclaimers and refusal handling.", stack: ["FastAPI", "LangChain", "OpenRouter", "Streamlit"], url: "https://github.com/Sivasankaran29/Domain-Specific-LLM-Assistant" },
    { name: "Flipkart RAG Recommender", tag: "RAG", desc: "Review-grounded phone recommender over 5,000+ reviews: hybrid SVD + sentiment ranking, FAISS retrieval and offline Mistral/Gemma via Ollama.", stack: ["FAISS", "Ollama", "Streamlit", "TextBlob"], url: "https://github.com/Sivasankaran29/flipkart-rag-recommender" },
    { name: "Document Retrieval API", tag: "RAG", desc: "Flask REST API that ingests PDFs, chunks and embeds them (multilingual-e5) and serves top-k semantic search from ChromaDB.", stack: ["Flask", "ChromaDB", "sentence-transformers"], url: "https://github.com/Sivasankaran29/document-retrieval-api" },
    { name: "The Latent House", tag: "Game + LLM", desc: "3D multi-model AI narrative RPG with a story-graph engine and pluggable LLM client, packaged as a Windows desktop app.", stack: ["React", "Three.js", "Electron", "TypeScript"], url: "https://github.com/Sivasankaran29/the-latent-house" },
    { name: "SOC Threat Detection Models", tag: "ML", desc: "Random Forest, Logistic Regression and Decision Tree compared on accuracy, compute and memory for SOC decision support.", stack: ["scikit-learn", "Python"], url: "https://github.com/Sivasankaran29/soc-threat-detection-models" },
    { name: "Dominos Purchase Forecasting", tag: "Forecasting", desc: "Time-series sales forecasting (evaluated with MAPE) to generate ingredient purchase orders and cut waste.", stack: ["Time Series", "Pandas", "EDA"], url: "https://github.com/Sivasankaran29/dominos-purchase-forecasting" }
  ],
  caseStudies: [
    {
      id: "bodhi-rag", kind: "Delivered", title: "Bodhi IT: Industry RAG Knowledge Assistant", sector: "Industrial knowledge",
      stack: ["Python", "LangChain", "Vector DB", "LLM", "Docker", "Kubernetes", "AWS", "CI/CD"],
      problem: "Industry teams lost hours hunting for accurate answers across large volumes of technical documents and manuals.",
      approach: "An end-to-end RAG system: document ingestion, semantic chunking, embeddings and vector retrieval, so the LLM answers only from retrieved source content and returns references. Retrieval and prompts were tuned to reduce hallucinations.",
      flow: ["Documents", "Ingest & chunk", "Embed", "Vector DB", "Retrieve", "LLM + prompt", "Answer + sources"],
      delivery: "Exposed as an API, containerized with Docker and deployed on Kubernetes/AWS with automated CI/CD.",
      outcomes: ["95%+ answer accuracy", "Lookup time cut from 3-4 hours to about 30 minutes", "Answers carry source references"]
    },
    {
      id: "yellowchunks", kind: "Delivered", title: "YellowChunks: Intelligent Text Extraction", sector: "Document processing",
      stack: ["Python", "NLP", "OCR", "LLM", "Docker", "AWS", "GitLab CI"],
      problem: "Manual extraction of information from unstructured PDFs and scans was slow and error-prone.",
      approach: "An application that extracts text, splits it into meaningful chunks and structures it for downstream search and RAG use cases.",
      flow: ["PDF / scan", "OCR & parse", "Clean text", "Semantic chunks", "Structured output", "Search / RAG"],
      delivery: "Pipeline, API and deployment built end to end with Docker and GitLab CI/CD.",
      outcomes: ["Less manual effort", "Clean, structured data ready for AI applications"]
    },
    {
      id: "agentic-docs", kind: "Own project", title: "Agentic Document Intelligence with a Knowledge Graph", sector: "Agentic AI",
      stack: ["CrewAI", "FastAPI", "MongoDB", "Ollama", "AWS Bedrock", "Azure OpenAI", "Docker"],
      problem: "Complex industrial PDFs mix text, tables, figures and safety-critical facts. One prompt cannot handle all of it reliably.",
      approach: "Split the problem across specialist agents: a router, classifier, entity and equipment extractor, hazard and criticality assessor and summariser run per page in parallel. Outputs are fused, validated, embedded and stored as nodes and edges in a MongoDB property graph for relationship discovery.",
      flow: ["PDF upload", "Page extractor", "5 agents in parallel", "Fusion & validation", "Embeddings", "MongoDB property graph"],
      delivery: "Provider-agnostic: local models with Ollama for on-premise, AWS Bedrock or Azure OpenAI in the cloud. Docker-based deployment.",
      outcomes: ["Structured, queryable knowledge from unstructured manuals", "Same code path on laptop, cloud or air-gapped site"]
    },
    {
      id: "deploy-anywhere", kind: "Architecture study", title: "Deploy Anywhere: One AI Container, Cloud or On-Premise", sector: "Cloud & DevOps",
      stack: ["Docker", "Kubernetes", "Bitbucket Pipelines", "AWS", "Azure", "Helm-ready manifests"],
      problem: "Enterprise customers want the same AI service in AWS, in Azure, or inside their own network. Rebuilding per target is slow and error-prone.",
      approach: "Build once, promote everywhere. A Bitbucket pipeline tests and builds a versioned Docker image, pushes it to a registry (ECR, ACR or a private registry) and applies the same Kubernetes manifests to EKS, AKS or an on-premise cluster. Environment differences live in config and secrets, not in code. Local models via Ollama replace hosted LLMs when data cannot leave the building.",
      flow: ["Git push", "Bitbucket pipeline", "Test & scan", "Docker image", "Registry (ECR / ACR / private)", "Kubernetes (EKS / AKS / on-prem)", "Health checks & rollback"],
      delivery: "This portfolio ships the same way: Dockerfile, docker-compose, Kubernetes manifests and a Bitbucket pipeline are included in the repository.",
      outcomes: ["One artefact, three deployment targets", "Repeatable releases with rollback", "Data-residency friendly with on-premise models"]
    },
    {
      id: "ops-copilot", kind: "Architecture study", title: "Agentic Maintenance Copilot for Industrial Plants", sector: "Agentic AI",
      stack: ["CrewAI", "RAG", "Knowledge Graph", "FastAPI", "Kubernetes"],
      problem: "Operators facing an alarm need the right procedure, the affected component and past breakdown history in seconds, and a wrong answer on a safety-critical machine is expensive.",
      approach: "A crew of agents: a Router decides the question type; a Retriever pulls manual passages and graph neighbours; a Diagnoser ranks likely causes using breakdown history; a Safety Guard checks every step against hazard rules; a Writer produces a short, cited, operator-friendly answer. Low-confidence answers escalate to a human instead of guessing.",
      flow: ["Operator question", "Router agent", "Retriever (text + graph)", "Diagnoser agent", "Safety guard", "Writer + citations", "Human escalation if unsure"],
      delivery: "Stateless agents behind a FastAPI gateway, horizontally scaled on Kubernetes, with prompts and thresholds in config.",
      outcomes: ["Cited, actionable answers", "Safety checks before advice", "Clear escalation path"]
    },
    {
      id: "llmops", kind: "Architecture study", title: "LLMOps: Measuring and Monitoring RAG in Production", sector: "Quality & reliability",
      stack: ["Evaluation sets", "Python", "Docker", "CI/CD", "Observability"],
      problem: "A RAG demo that works on five questions fails quietly on the five hundred that matter. Quality drifts as documents and models change.",
      approach: "A golden question set with reference answers runs in CI on every change to prompts, chunking or models. Metrics: retrieval hit-rate, answer correctness, groundedness (does the answer match the cited source), latency and cost per query. Production logs feed new failures back into the golden set.",
      flow: ["Golden question set", "CI evaluation run", "Retrieval & answer metrics", "Quality gate", "Deploy", "Production traces", "New failures into set"],
      delivery: "Evaluation runs as a pipeline step, so a regression blocks the release like any failing test.",
      outcomes: ["Regressions caught before release", "Measurable quality, not impressions", "Cost and latency tracked per change"]
    },
    {
      id: "zero-knowledge", kind: "Own project", title: "CipherIntake: Zero-Knowledge Document Collection", sector: "Security & compliance",
      stack: ["TypeScript", "Next.js", "WebCrypto", "Post-Quantum Crypto"],
      problem: "Accounting, legal and healthcare teams collect sensitive client documents over channels that expose them to the vendor and to breaches.",
      approach: "Everything sensitive is encrypted in the browser before upload with hybrid NIST post-quantum cryptography. The server stores ciphertext, opaque IDs and hash-chained, PII-free audit logs, and never sees plaintext or the firm's private keys. Completion produces tamper-evident cryptographic receipts.",
      flow: ["Client browser", "Encrypt (hybrid PQC)", "Ciphertext upload", "Hash-chained audit log", "Firm decrypts", "Signed receipt"],
      delivery: "Live demo on Vercel. Concept and architecture by me, UI built with AI-assisted design.",
      outcomes: ["Server cannot read client data", "Verifiable compliance trail"]
    }
  ],
  deployStages: [
    { name: "Code", tool: "Bitbucket", detail: "Pull request, review, merge" },
    { name: "Build", tool: "Docker", detail: "Versioned, scanned image" },
    { name: "Ship", tool: "AWS ECR / Azure ACR", detail: "Registry push" },
    { name: "Run", tool: "Kubernetes", detail: "EKS, AKS or on-prem" },
    { name: "Serve", tool: "Cloud or On-Prem", detail: "Same container, any target" }
  ]
};

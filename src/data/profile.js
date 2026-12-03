// Canonical portfolio content.
// Sources: S-Prep/resume/source/projects/*.md, resume/about-me.md and resume/main/ai-ml.json.
// Keep every metric and claim traceable to those files.

export const person = {
  name: 'Bada Ravi Kiran Reddy', shortName: 'Ravi Kiran', role: 'AI/ML Engineer',
  title: 'AI/ML Engineering Intern at BLP Industry.AI',
  sub: 'I build agentic AI systems and ML workflows that turn models, tools and data into grounded decisions.',
  email: 'badaravikiranreddy@gmail.com', photo: '/profile-sm.jpg',
  links: { github: 'https://github.com/Ravikiranreddybada', linkedin: 'https://linkedin.com/in/badaravikiranreddy', portfolio: 'https://ravikiranreddy.online' },
}

export const about = [
  'I am a B.Tech CSE (AI & ML) student at NIIT University and an AI/ML Engineering Intern at BLP Industry.AI. My focus is agentic AI, grounded tool use and practical ML workflows.',
  'My work spans the full path from model and data contracts to agent orchestration, APIs, evaluations, deployment and the interface a user actually trusts.',
  'I design for evidence. Forecasts carry uncertainty, agent answers trace to tools, write actions require confirmation and releases pass evaluation gates.',
]

export const proof = [
  { value: '22', label: 'tools across 5 authenticated MCP servers in Sahay' },
  { value: '36 / 36', label: 'Kairos copilot eval cases for correctness, grounding and security' },
  { value: '82.8%', label: 'held-out coverage on 80% conformal intervals in Kairos (synthetic benchmark)' },
  { value: '123', label: 'Sahay integration and system tests' },
  { value: '141', label: 'counterfactual evaluation runs for Sahay' },
]
export const experience = {
  company: 'BLP Industry.AI', role: 'AI/ML Engineering Intern', place: 'Bengaluru, India (on-site)', dates: 'Jul 2026 - Present',
  note: 'Production engineering across data pipelines, grounded AI assistants and deployable ML systems.',
  projects: [
    {
      id: 'bial', client: 'Bengaluru International Airport', name: 'Terminal operations and video analytics',
      stack: ['Python', 'FastAPI', 'Kafka', 'TimescaleDB', 'MongoDB', 'DeepStream', 'YOLO', 'MediaMTX', 'Docker'],
      points: [
        'Engineered a streaming ML data pipeline from model inference through Kafka to TimescaleDB, exposing operational metrics through FastAPI and WebSockets.',
        'Designed the ROI-sync service that ingests BIAL\'s Solace AODB feed into MongoDB and dynamically subdivides check-in zones per airline from live desk allocations, enabling per-airline wait-time SLAs and processing-rate KPIs.',
        'Built deterministic replay for synchronized event and model inputs, enabling regression checks that caught 3 silent defects before deployment.',
      ],
    },
    {
      id: 'plant-assistant', client: 'Industrial AI', name: 'Evidence-grounded plant assistant',
      stack: ['Python', 'FastAPI', 'BigQuery', 'Firestore', 'Gemini', 'Groq', 'React 19', 'Three.js', 'Cloud Run'],
      points: [
        'Analysed 8 months of 15-minute telemetry and structured audit findings as evidence that an AI assistant can query and explain.',
        'Developed a Plant Assistant with a Gemini 2.5 Flash to Flash-Lite to Groq fallback chain, server-side tools over audit evidence, and Gemini Live voice mode so every stated figure remains grounded in verified data.',
        'Shipped the production twin on Google Cloud: a non-root Dockerised FastAPI and WebSocket service on Cloud Run with Firestore, serving a React 19 and React Three Fiber app on Firebase Hosting behind a hardened CSP.',
      ],
    },
  ],
}

export const work = [
  {
    id: 'kairos', name: 'Kairos', kind: 'Supply-chain decision intelligence',
    blurb: 'Probabilistic demand forecasts become inventory policy, stress-tested decisions and grounded answers for planners.',
    metrics: [
      { value: '0.324', label: 'WAPE for champion LightGBM vs 0.53 seasonal naive' },
      { value: '82.8%', label: 'coverage on 80% conformal prediction intervals' },
      { value: '105', label: 'tests with ruff and mypy clean' },
    ],
    details: [
      'Backtests five forecasting models by demand segment, then applies conformal intervals, WLS reconciliation and SHAP explanations.',
      'Optimises safety stock, reorder point and EOQ, with a Monte Carlo supply twin and four-eyes approval ledger.',
      'Runs a LangGraph copilot with 13 typed tools, hybrid RAG, guarded text-to-SQL and numeric grounding verification.',
    ],
    note: 'Forecast metrics come from the reproducible synthetic benchmark dataset.',
    stack: ['Python', 'LightGBM', 'SHAP', 'LangGraph', 'DuckDB', 'MCP', 'FastAPI', 'Kubernetes'],
    github: 'https://github.com/Ravikiranreddybada/kairos', live: 'https://kairos-web-mu.vercel.app',
  },
  {
    id: 'sahay', name: 'Sahay', kind: 'Grounded multi-agent healthcare assistant',
    blurb: 'A safety-first care assistant for orders, reports, claims, vaccination and family records, designed to serve 1 lakh daily users.',
    metrics: [
      { value: '22', label: 'tools across 5 authenticated MCP servers' },
      { value: '141', label: 'counterfactual fairness evaluation runs' },
      { value: '₹2.3', label: 'cost per conversation' },
    ],
    details: [
      'Uses an 11-node LangGraph runtime with durable checkpoints, bounded loops and human confirmation for every write.',
      'Adds deterministic multilingual emergency triage, a 9-criterion verifier and a 13-rule OWASP LLM threat pack.',
      'Gates delivery with 78 golden and 24 held-out cases, OpenTelemetry GenAI tracing and 123 tests.',
    ],
    note: 'Scale is an architecture target: designed to serve 1 lakh daily users.',
    stack: ['LangGraph', 'MCP', 'FastAPI', 'PostgreSQL', 'Redis', 'OpenTelemetry', 'Terraform', 'Next.js'],
    github: 'https://github.com/Ravikiranreddybada/sahay', live: 'https://sahay-web-nu.vercel.app',
  },
]

export const skills = [
  { group: 'Agents and LLMs', items: ['LangGraph', 'LangChain', 'MCP', 'Tool calling', 'Hybrid RAG', 'LLM evaluation', 'Claude API', 'Gemini'] },
  { group: 'ML and data', items: ['scikit-learn', 'LightGBM', 'PyTorch', 'TensorFlow', 'pandas', 'NumPy', 'SHAP', 'statsmodels', 'OpenCV'] },
  { group: 'Data and backend', items: ['Python', 'SQL', 'FastAPI', 'Kafka', 'PostgreSQL', 'TimescaleDB', 'MongoDB', 'Redis', 'Firestore', 'DuckDB'] },
  { group: 'Frontend and 3D', items: ['TypeScript', 'JavaScript', 'React 19', 'Next.js', 'Three.js', 'React Three Fiber', 'Tailwind CSS'] },
  { group: 'MLOps and cloud', items: ['Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'MLflow', 'OpenTelemetry', 'GCP', 'AWS'] },
  { group: 'Engineering tools', items: ['Git', 'Claude Code', 'OpenAI Codex', 'Cursor', 'Ollama', 'Prometheus', 'Grafana'] },
]

export const education = { school: 'NIIT University', place: 'Neemrana, Rajasthan', degree: 'B.Tech, Computer Science and Engineering (AI & ML)', dates: '2023 - 2027' }
export const achievements = [
  { title: '2nd place out of 96', text: 'Abstruse cryptic hunt and CTF, siNUsoid vX, NIIT University, 2026' },
  { title: 'AWS Certified Cloud Practitioner', text: 'Amazon Web Services, Jun 2025' },
]

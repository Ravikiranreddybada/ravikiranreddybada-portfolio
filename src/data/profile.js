// Canonical portfolio content.
// Sources: S-Prep/resume/source/projects/*.md, resume/about-me.md and resume/main/ai-ml.json.
// Keep every metric and claim traceable to those files.

export const person = {
  name: 'Bada Ravi Kiran Reddy', nameLines: ['Bada Ravi Kiran', 'Reddy'], role: 'AI/ML Engineer',
  title: 'AI/ML Engineering Intern at BLP Industry.AI',
  sub: 'I build agentic AI and real-time ML systems for airports, vehicle fleets, supply chains and healthcare. Each one shows the evidence behind its answer.',
  roles: ['Agentic AI and ML systems', 'Real-time video pipelines', 'Grounded LLM tool use', 'Evaluation before release'],
  email: 'badaravikiranreddy@gmail.com', photo: '/profile-sm.jpg',
  links: { github: 'https://github.com/Ravikiranreddybada', linkedin: 'https://linkedin.com/in/badaravikiranreddy', portfolio: 'https://ravikiranreddy.online' },
}

export const about = [
  'I like the part after the demo, when a model has to work with real cameras, late events and people who need a correct answer.',
  'I am a B.Tech CSE (AI & ML) student at NIIT University and an AI/ML Engineering Intern at BLP Industry.AI. I work on the full path: data contracts, models, agents, APIs, evaluation, deployment and the screen the operator uses.',
  'Forecasts carry uncertainty. Agent answers trace to a tool call. Write actions wait for a person. Releases pass an evaluation gate.',
]

export const proof = [
  { id: 'tools', value: '27', label: 'agent tools across 5 authenticated MCP servers', from: 'Sahay' },
  { id: 'evals', value: '42', label: 'golden cases gate every copilot change in CI', from: 'Kairos' },
  { id: 'fair', value: '141', label: 'counterfactual runs check for biased decisions', from: 'Sahay' },
  { id: 'tests', value: '233', label: 'tests, with ruff and mypy clean', from: 'Kairos' },
]

// The two client projects have equal rank. Keep metrics, cards, points and stack at equal
// counts: scripts/check-content.mjs fails the build when they differ.
export const experience = {
  company: 'BLP Industry.AI', role: 'AI/ML Engineering Intern', place: 'Bengaluru, India', dates: 'Jul 2026 - Present',
  projects: [
    {
      id: 'bial', scene: 'airport', tone: 'g', client: 'Bengaluru International Airport', name: 'Real-time terminal analytics',
      summary: 'Camera video becomes live occupancy, queue and wait-time data for terminal operations.',
      metrics: [
        { value: '113', label: 'airport cameras' },
        { value: '302', label: 'regions, 25 zones' },
        { value: '3', label: 'defects caught' },
      ],
      cards: [
        'Live pipeline: DeepStream, Kafka, TimescaleDB',
        'Per-airline queue zones from live desk allocations',
        'Camera sandbox and replay for regression tests',
      ],
      points: [
        'Engineered the real-time pipeline: RTSP video runs through DeepStream detection and tracking, Kafka carries the events, and TimescaleDB stores them for live and history APIs.',
        'Built the wait-time path from queue counts, exit events and active counters, with severity tiers and rearm rules that turn measurements into alerts.',
        'Designed the ROI service that reads the Solace AODB feed and divides check-in areas per airline from live desk allocations.',
        'Built a sandbox that mirrors the camera network and replays a synchronized production day. It caught 3 silent defects before deployment.',
      ],
      stack: ['Python', 'FastAPI', 'Kafka', 'TimescaleDB', 'DeepStream', 'YOLO', 'MongoDB', 'Docker'],
    },
    {
      id: 'airtel', scene: 'fleet', tone: 'b', client: 'Airtel', name: 'Fleet and driver monitoring',
      summary: 'Camera and GPS data become scoped vehicle views, trip replay and one clear alert per violation.',
      metrics: [
        { value: '350', label: 'labeled eval photos' },
        { value: '6', label: 'tested use cases' },
        { value: '4', label: 'manager scopes' },
      ],
      cards: [
        'Live pipeline: MediaMTX, Gemini, PostgreSQL',
        'One alert per violation from an episode state machine',
        'Labeled photo test bench with human review',
      ],
      points: [
        'Designed and built the fleet platform end to end, from camera and GPS ingest to role-scoped vehicle views, trip replay and operational alerts.',
        'Built the FastAPI driver monitoring service that samples camera frames, sends structured Gemini vision requests and validates every returned verdict.',
        'Implemented the PostgreSQL episode engine that checks confidence, GPS fix, speed and consecutive frames, then fires one alert per violation.',
        'Built a vision test bench with 350 labeled photos across six use cases, with editable prompts, saved answers and human review.',
      ],
      stack: ['Python', 'FastAPI', 'Gemini API', 'PostgreSQL', 'MediaMTX', 'WebRTC', 'Next.js', 'Docker'],
    },
  ],
}

// The order here is the order on the site and in the GitHub profile.
export const work = [
  {
    id: 'reachinbox', scene: 'mail', tone: 'g', name: 'ReachInbox', kind: 'Durable email scheduler',
    blurb: 'Email campaigns survive restarts, respect every sending limit and show live status on a dashboard.',
    metrics: [
      { value: '~250', label: 'emails/s, load test' },
      { value: '0', label: 'repeats in 2,000' },
      { value: '4', label: 'hourly quota scopes' },
    ],
    details: [
      'Stores campaigns in PostgreSQL before it adds BullMQ delayed jobs. A leader-elected reconciler restores jobs that Redis lost.',
      'Coordinates workers with compare-and-set claims, Redis delivery receipts and one Lua script for sender spacing and hourly caps. Emails over a cap wait and are not dropped.',
      'Adds a Next.js dashboard with live updates, Elasticsearch search, Google and Slack OAuth, unsubscribe handling and Prometheus metrics.',
    ],
    note: 'Local load test: 4 worker replicas and an SMTP stub. The live demo sends to Ethereal test inboxes.',
    cards: ['Jobs come back after a Redis or worker failure', 'One Lua script holds spacing and hourly caps', 'Live dashboard, search and Slack alerts'],
    cardNote: 'Metrics: local load test, SMTP stub',
    stack: ['TypeScript', 'BullMQ', 'Redis', 'PostgreSQL', 'Node.js', 'Express', 'Lua', 'Prisma', 'Elasticsearch', 'Server-Sent Events', 'Next.js', 'Docker', 'GitHub Actions', 'Vitest', 'Prometheus'],
    github: 'https://github.com/Ravikiranreddybada/reachinbox-scheduler', live: 'https://reachinbox.129-203-68-36.sslip.io',
  },
  {
    id: 'sahay', scene: 'care', tone: 'a', name: 'Sahay', kind: 'Multi-tenant healthcare AI',
    blurb: 'One agent engine serves a hospital, a clinic, a lab and an insurer. Every write waits for a person.',
    metrics: [
      { value: '27', label: 'agent tools' },
      { value: '141', label: 'counterfactual runs' },
      { value: '4', label: 'demo organisations' },
    ],
    details: [
      'Runs four fictional organisations on one LangGraph engine. Each has its own agents, documents, reports and admin console.',
      'Adds multilingual emergency triage from rules that need no LLM, a 9-criterion verifier and a 13-rule threat pack.',
      'Gates delivery with 78 golden and 24 held-out cases on the offline engine, OpenTelemetry tracing and 900+ backend tests.',
    ],
    note: 'Designed to serve 1 lakh daily users. This is an architecture target.',
    cards: ['Multilingual emergency rules, no LLM needed', 'A person confirms before every write', '78 golden and 24 held-out evaluation cases'],
    cardNote: 'Designed to serve 1 lakh users daily',
    stack: ['LangGraph', 'MCP', 'FastAPI', 'PostgreSQL', 'Redis', 'OpenTelemetry', 'Terraform', 'Next.js'],
    github: 'https://github.com/Ravikiranreddybada/sahay', live: 'https://sahay-web-nu.vercel.app',
  },
  {
    id: 'kairos', scene: 'forecast', tone: 'v', name: 'Kairos', kind: 'Supply-chain decision intelligence',
    blurb: 'Demand forecasts become inventory policy, stress-tested decisions and grounded answers for planners.',
    metrics: [
      { value: '0.324', label: 'WAPE vs 0.53 naive' },
      { value: '83.0%', label: 'interval coverage' },
      { value: '16', label: 'typed agent tools' },
    ],
    details: [
      'Backtests six forecasting candidates by demand segment, then adds conformal intervals, WLS reconciliation and SHAP explanations.',
      'Optimises safety stock, reorder point and EOQ, with a Monte Carlo supply twin and a four-eyes approval ledger.',
      'Runs a LangGraph copilot with 16 typed tools, hybrid RAG, guarded text-to-SQL and a numeric grounding verifier.',
    ],
    note: 'Forecast metrics come from a reproducible synthetic benchmark.',
    cards: ['Six forecasting candidates, one promotion gate', 'Monte Carlo supply twin and approval ledger', 'Copilot checks every number against its source'],
    cardNote: 'Metrics: synthetic benchmark',
    stack: ['Python', 'LightGBM', 'SHAP', 'LangGraph', 'DuckDB', 'MCP', 'FastAPI', 'Kubernetes'],
    github: 'https://github.com/Ravikiranreddybada/kairos', live: 'https://kairos-web-mu.vercel.app',
  },
]

export const agentSteps = [
  { name: 'GUARD', tone: 'r', short: 'block bad input', title: 'Stop bad input first', text: 'The guard checks each message for prompt injection and private data. In Sahay, emergency rules in English, Hinglish and Devanagari need no LLM. A model check can only raise the urgency.' },
  { name: 'PLAN', tone: 'b', short: 'route and pick tools', title: 'Choose the path and the tools', text: 'A LangGraph router classifies the request and selects typed tools. Loops have a limit, so the agent cannot run without end.' },
  { name: 'CONFIRM', tone: 'a', short: 'person approves writes', title: 'A person approves every write', text: 'The graph stops before an action that changes data. It continues only after the user confirms, and an idempotency key prevents a double action.' },
  { name: 'ACT', tone: 'v', short: 'typed MCP tools', title: 'Call typed tools', text: 'Sahay serves 27 tools from 5 authenticated MCP servers. The server adds the user ID, so one user cannot read the data of another user.' },
  { name: 'VERIFY', tone: 'g', short: 'check every number', title: 'Check the answer against its source', text: 'In Kairos, a verifier traces every figure to a tool call and a model run. Sahay scores each answer on 9 criteria, such as fake citations and invented numbers. An answer that fails is written again.' },
  { name: 'ANSWER', tone: 'g', short: 'with its evidence', title: 'Reply with the evidence', text: 'The user gets the answer together with the evidence behind it. If every model is down, Sahay still returns a safe fallback reply.' },
]

export const skills = [
  { group: 'Agents and LLMs', items: ['LangGraph', 'LangChain', 'MCP', 'Tool calling', 'Hybrid RAG', 'LLM evaluation', 'Claude API', 'Gemini'] },
  { group: 'ML and data', items: ['scikit-learn', 'LightGBM', 'PyTorch', 'TensorFlow', 'pandas', 'NumPy', 'SHAP', 'statsmodels'] },
  { group: 'Data and backend', items: ['Python', 'SQL', 'FastAPI', 'Kafka', 'PostgreSQL', 'TimescaleDB', 'MongoDB', 'Redis', 'Firestore', 'DuckDB', 'Node.js', 'Express', 'BullMQ', 'Lua', 'Prisma', 'Elasticsearch', 'Server-Sent Events'] },
  { group: 'Video and vision', items: ['DeepStream', 'YOLO', 'MediaMTX', 'WebRTC', 'OpenCV'] },
  { group: 'Frontend and 3D', items: ['TypeScript', 'JavaScript', 'React 19', 'Next.js', 'Three.js', 'React Three Fiber', 'Tailwind CSS'] },
  { group: 'MLOps and cloud', items: ['Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'MLflow', 'OpenTelemetry', 'GCP', 'AWS'] },
  { group: 'Engineering tools', items: ['Git', 'Claude Code', 'OpenAI Codex', 'Cursor', 'Ollama', 'Prometheus', 'Grafana', 'Vitest'] },
]

// Project stacks use some longer names than the skills list.
const alias = { 'Gemini API': 'Gemini' }
export const stackNames = (stack) => stack.map((t) => alias[t] ?? t)

export const education = { school: 'NIIT University', place: 'Neemrana, Rajasthan', degree: 'B.Tech, Computer Science and Engineering (AI & ML)', dates: '2023 - 2027' }
export const achievements = [
  { title: '2nd place, solo entry', text: 'Predictive Precision, a machine learning hackathon' },
  { title: '2nd place out of 96', text: 'Abstruse cryptic hunt and CTF, siNUsoid vX, NIIT University, 2026' },
  { title: 'AWS Certified Cloud Practitioner', text: 'Amazon Web Services, Jun 2025' },
]

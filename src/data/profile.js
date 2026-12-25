// Canonical portfolio content.
// Sources: S-Prep/resume/source/projects/*.md, resume/about-me.md and resume/main/ai-ml.json.
// Keep every metric and claim traceable to those files.

export const person = {
  name: 'Bada Ravi Kiran Reddy', display: 'Ravi Kiran Reddy Bada', role: 'AI/ML Engineer',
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

export const experience = { company: 'BLP Industry.AI', role: 'AI/ML Engineering Intern', place: 'Bengaluru, India', dates: 'Jul 2026 - Present' }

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
  { group: 'Video and vision', items: ['NVIDIA Cosmos', 'SAM 3', 'DeepStream', 'YOLO', 'MediaMTX', 'WebRTC', 'OpenCV'] },
  { group: 'Frontend and 3D', items: ['TypeScript', 'JavaScript', 'React 19', 'Next.js', 'Three.js', 'React Three Fiber', 'Tailwind CSS'] },
  { group: 'MLOps and cloud', items: ['Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'MLflow', 'OpenTelemetry', 'GCP', 'AWS'] },
  { group: 'Engineering tools', items: ['Git', 'Claude Code', 'OpenAI Codex', 'Cursor', 'Ollama', 'Prometheus', 'Grafana', 'Vitest'] },
]

// Project stacks use some longer names than the skills list.
const alias = { 'Gemini API': 'Gemini', React: 'React 19', 'NVIDIA Cosmos 3 Nano': 'NVIDIA Cosmos', FSDP: 'PyTorch' }
export const stackNames = (stack) => [...new Set(stack.map((t) => alias[t] ?? t))]

export const education = { school: 'NIIT University', place: 'Neemrana, Rajasthan', degree: 'B.Tech, Computer Science and Engineering (AI & ML)', dates: '2023 - 2027' }
export const achievements = [
  { title: '2nd place, solo entry', text: 'Predictive Precision, a machine learning hackathon' },
  { title: '2nd place out of 96', text: 'Abstruse cryptic hunt and CTF, siNUsoid vX, NIIT University, 2026' },
  { title: 'AWS Certified Cloud Practitioner', text: 'Amazon Web Services, Jun 2025' },
]

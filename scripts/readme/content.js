// Text for the profile README. Project text is shared with the website.
import { achievements, education } from '../../src/data/profile.js'
import { more as allMore, office as allOffice, personal as allPersonal, small } from '../../src/data/projects.js'

export { headline, sections, small } from '../../src/data/projects.js'

// The pictures shrink on the profile page, so their words are short and large.
const statLabels = {
  cosmos: ['right main cause, before and after', 'NVIDIA H100 GPUs in one run', 'of video searched for stops'],
  supmail: ['emails tried twice, local load test', 'workers race, only one wins', 'tests pass in CI'],
  sahay: ['demo organisations', 'AI agents in the platform', 'search recall@5 in an offline test'],
}
const shorter = (p) => (p.numbers ? { ...p, numbers: p.numbers.map(([value], i) => [value, statLabels[p.id][i]]) } : p)
export const office = allOffice.map(shorter)
export const personal = allPersonal.map(shorter)

const rowWords = {
  sydney: { text: '3D twin of the cooling plant, with replay and an AI assistant.' },
  airtel: { text: 'Safety AI that alerts the responsible manager about unsafe driving.', label: 'safety alerts' },
  kairos: { text: 'Forecasts sales and order size. AI explains each number. Synthetic data.', label: 'less error than a simple guess' },
}
export const more = allMore.map((p) => ({ ...p, ...rowWords[p.id] }))

export const toolGroups = [
  { group: 'Agents', items: ['LangGraph', 'MCP', 'Hybrid RAG', 'LLM evaluation', 'Claude API'] },
  { group: 'ML', items: ['PyTorch', 'LightGBM', 'scikit-learn', 'SHAP'] },
  { group: 'Backend', items: ['Python', 'FastAPI', 'Kafka', 'PostgreSQL', 'Redis'] },
  { group: 'Vision', items: ['NVIDIA Cosmos', 'SAM 3', 'DeepStream', 'YOLO'] },
  { group: 'Frontend', items: ['TypeScript', 'React', 'Next.js', 'Three.js'] },
  { group: 'Cloud', items: ['Docker', 'Kubernetes', 'GCP', 'AWS'] },
]

// Small tools and achievements get the same large colour cards as the other projects.
const card = (id, tone, section, value, label, name, tag, text) => ({ id, tone, section, value, label, name, tag, text })
const toolLooks = {
  FileCheck: ['yellow', '13', 'file types', 'Fixes a photo or document to meet an official rule. Demo payments.'],
  Frame: ['lilac', '4:6', 'clean portrait', 'Any photo to a portrait under 2 MB, on your own device.'],
}
export const toolCards = small.map((t) => card(t.name.toLowerCase(), toolLooks[t.name][0], 'own', toolLooks[t.name][1], toolLooks[t.name][2], t.name, 'Small tool', toolLooks[t.name][3]))

const [, , aws] = achievements
export const awardCards = [
  card('award-ml', 'yellow', 'work', '2nd', 'place, solo entry', 'Predictive Precision', 'Hackathon', 'A machine learning hackathon.'),
  card('award-ctf', 'pink', 'work', '2nd', 'out of 96', 'Abstruse', 'Hunt and CTF', 'Cryptic hunt and CTF, NIIT University, 2026.'),
  card('award-aws', 'sky', 'work', 'AWS', 'certified', 'Cloud Practitioner', 'Certificate', `${aws.text}.`),
  card('education', 'mint', 'work', 'B.Tech', education.dates, education.school, 'Study', 'B.Tech CSE (AI & ML), Neemrana.'),
]

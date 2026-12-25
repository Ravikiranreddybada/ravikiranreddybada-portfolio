// Text for the profile README. Project text is shared with the website.
import { achievements, education, skills } from '../../src/data/profile.js'
import { small } from '../../src/data/projects.js'

export { headline, more, office, personal, sections, small } from '../../src/data/projects.js'
export const toolGroups = skills

// Small tools and achievements get the same large colour cards as the other projects.
const card = (id, tone, section, value, label, name, tag, text) => ({ id, tone, section, value, label, name, tag, text })
const toolLooks = { FileCheck: ['yellow', '13', 'file types'], Frame: ['lilac', '4:6', 'clean portrait'] }
export const toolCards = small.map((t) => card(t.name.toLowerCase(), toolLooks[t.name][0], 'own', toolLooks[t.name][1], toolLooks[t.name][2], t.name, 'Small tool', t.text))

const [ml, ctf, aws] = achievements
export const awardCards = [
  card('award-ml', 'yellow', 'work', '2nd', 'place, solo entry', 'Predictive Precision', 'Hackathon', `${ml.text}.`),
  card('award-ctf', 'pink', 'work', '2nd', 'out of 96', 'Abstruse', 'Hunt and CTF', `${ctf.text}.`),
  card('award-aws', 'sky', 'work', 'AWS', 'certified', 'Cloud Practitioner', 'Certificate', `${aws.title}, ${aws.text}.`),
  card('education', 'mint', 'work', 'B.Tech', education.dates, education.school, 'Study', `${education.degree}, ${education.place}.`),
]

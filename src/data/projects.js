// Project text and numbers for the website and for the profile README.
// Sources: S-Prep/resume/source/projects/*.md. Keep every number traceable to those files.

export const headline = 'I build AI products, from messy data to the last pixel.'

// Each section has its own colour. Its band, its project titles and its tags all use it.
export const sections = {
  work: { tone: 'sky', title: 'At work', tag: 'Office project', side: ['AI/ML Engineering Intern', 'BLP Industry.AI, since July 2026'] },
  own: { tone: 'mint', title: 'On my own', tag: 'My own project', side: ['My ideas, my code.', 'Both are live, so try them.'] },
}

// The four main projects. Each one gets a large drawing.
export const office = [
  {
    id: 'airport', name: 'Airport client', kind: 'Queue management system',
    tagline: 'Turns airport cameras into one answer: how long will people wait?',
    what: 'Terminal teams see how long each queue is and how long people wait. They get an alert when a queue gets too long.',
    how: 'I built the API layer and the complete dashboard software. I also built an editor to set the camera zones (ROI) on the screen, so a zone can change without a code change.',
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
    drawing: 'People wait in a queue in front of five counters. Three counters are open.',
  },
  {
    id: 'cosmos', name: 'Cosmos fine-tuning', kind: 'Video AI for industrial robots',
    tagline: 'A robot stops. The model watches the video and names the cause.',
    numbers: [
      ['31% → 69%', "accuracy after I fine-tuned NVIDIA's frontier model to name why industrial robots stop"],
    ],
    what: 'A camera watches a robot cell. The system finds each stop, cuts a short video of it and names the cause. The aim is to show where machine time is lost, with no need to watch hours of video.',
    how: 'First I track the robot arm. Then SAM 3 clips out each stop. Then I fine-tune the model on these clips.',
    stack: ['Python', 'PyTorch', 'NVIDIA Cosmos 3', 'SAM 3'],
    note: 'Work in progress. The score is before and after fine-tuning, on a small test set.',
    drawing: 'Six video frames of a robot arm. It moves in the first three and holds the same pose in the last three.',
  },
]

export const personal = [
  {
    id: 'supmail', name: 'SupMail', kind: 'Free cold-email outreach app',
    tagline: 'Send campaigns from your own mailboxes. Get every reply in one inbox.',
    numbers: [
      ['0 of 2,000', 'emails tried twice in a local load test'],
      ['25 → 1', 'workers race for one email, and one wins'],
      ['408', 'automated tests pass in CI'],
    ],
    what: 'You connect your mailboxes, write a campaign with several steps and handle all replies in one shared inbox. AI can draft an answer, but a person approves it before it goes out.',
    how: 'The hard part is a crash in the middle of a send. PostgreSQL stores each email, one worker claims it, and a receipt records that the mail server took it. If the result is not clear, SupMail does not send again by itself. It asks you.',
    stack: ['TypeScript', 'Node.js', 'Next.js', 'PostgreSQL', 'Redis', 'BullMQ', 'Elasticsearch', 'Docker'],
    note: 'The load test used 4 workers and a stand-in mail server. The live demo sends to test inboxes.',
    live: 'https://reachinbox.129-203-68-36.sslip.io', github: 'https://github.com/Ravikiranreddybada/reachinbox-scheduler',
    drawing: 'Twenty-five lines race to one email. One line gets through and the others stop.',
  },
  {
    id: 'sahay', name: 'Sahay', kind: 'Healthcare AI platform',
    tagline: 'One AI engine for a hospital, a clinic, a lab and an insurer.',
    numbers: [
      ['4', 'demo organisations on one engine'],
      ['10', 'AI agents available to each organisation'],
      ['0.58 → 0.94', 'document search recall@5, offline test'],
    ],
    what: 'Patients ask about medicines, lab reports, claims and bookings in English, Hindi or Hinglish. Each organisation has its own assistant, documents and console. A booking waits until the patient says yes.',
    how: 'One LangGraph engine serves all four and calls tools through MCP. The model never decides if two medicines are safe together: a database check does. Then nine checks look for invented numbers and false citations before the patient sees the answer.',
    stack: ['Python', 'LangGraph', 'MCP', 'FastAPI', 'PostgreSQL', 'Redis', 'OpenTelemetry', 'Next.js'],
    note: 'All organisations and patients are invented. The search test has 81 questions. The public demo uses a simpler search.',
    live: 'https://sahay-web-nu.vercel.app', github: 'https://github.com/Ravikiranreddybada/sahay',
    drawing: 'Four organisations share one engine. The write waits for a tick from a person.',
  },
]

// Smaller projects. Each one gets one still row.
export const more = [
  { id: 'plant', tone: 'sky', name: 'Airport plant twin', section: 'work', value: '3D', label: 'Three.js and React Three Fiber', plant: true, text: 'A 3D twin of an airport cooling plant, with data replay and an AI assistant.', stack: ['Three.js', 'React Three Fiber', 'React', 'TypeScript', 'Python'] },
  { id: 'airtel', tone: 'pink', name: 'Airtel', section: 'work', value: 'Live', label: 'map, video and driver safety alerts', text: 'Safety AI for a vehicle fleet. No seatbelt, phone use or a blocked camera sends an alert to the responsible manager, with a picture, place and speed.', stack: ['Python', 'FastAPI', 'Next.js'] },
  { id: 'kairos', tone: 'lilac', name: 'Kairos', section: 'own', value: '39%', label: 'less forecast error than a simple seasonal guess', text: 'Predicts what a store will sell and how much to order. An AI assistant explains each number. Tested on synthetic data.', live: 'https://kairos-web-mu.vercel.app', github: 'https://github.com/Ravikiranreddybada/kairos', stack: ['Python', 'LightGBM', 'SHAP', 'LangGraph', 'DuckDB', 'MCP', 'FastAPI', 'Kubernetes'] },
]

export const small = [
  { name: 'FileCheck', text: 'Upload a photo or document, see what to fix, and get a file that meets the official rule. 13 file types. Demo with simulated payments.', live: 'https://filecheck-india.vercel.app', github: 'https://github.com/Ravikiranreddybada/filecheck', stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'OpenCV', 'MCP', 'Docker'] },
  { name: 'Frame', text: 'Turns any photo into a clean 4:6 portrait under 2 MB. The photo never leaves your device.', live: 'https://frame-photo-tool.vercel.app', github: 'https://github.com/Ravikiranreddybada/frame-photo-tool' },
]

export const email = 'stgupta9935@gmail.com'
export const linkedin = 'https://linkedin.com/in/shashwatgupta9935'
export const github = 'https://github.com/gupta-shashwat'
export const resume = '/assets/Shashwat_Gupta_Resume.pdf'

export const stats = [
  ['10,000+', 'interviews a month, screened by AI workflows I built'],
  ['98%', 'PDF extraction accuracy, up from 70%'],
  ['50 to 70%', 'of company revenue from the platform I built'],
  ['$575', 'a month saved on GPU spend'],
]

export const projects = [
  {
    tone: 'ai',
    meta: 'Creatium · Python · FastAPI',
    title: 'Audiobook production platform',
    text: 'Backend infrastructure and AI services for the platform that turns book PDFs into synced audiobooks: extraction, speech, alignment and checks.',
    flow: ['PDF', 'Extraction agent', 'Text to speech', 'Forced alignment', 'Pronunciation check', 'Audiobook'],
    hot: [1, 4],
    nums: [['50 to 70%', 'of company revenue'], ['98%', 'extraction accuracy'], ['70%', 'faster turnaround']],
    tags: ['RabbitMQ', 'KEDA', 'Mistral OCR', 'Gemini', 'Claude', 'Whisper', 'wav2vec2'],
  },
  {
    tone: 'be',
    meta: 'Creatium · Next.js · FastAPI',
    title: 'Creatium Coach',
    link: 'https://creatium.com',
    text: 'An AI coaching platform where experts turn their own material into coaching sessions. Built the Creator Portal and its backend, organisation workspaces with roles and invites, and the admin portal.',
    flow: ['Creator', 'Creator Portal', 'AI session drafting', 'Publish', 'Learner sessions', 'AI coach'],
    hot: [1, 2],
    nums: [['3 weeks', 'design handoff to production'], ['35', 'backend endpoints'], ['0.21 ms', 'listing query, down from 408 ms']],
    tags: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Cloud Run'],
  },
  {
    tone: 'cl',
    meta: 'Creatium · FastAPI · React',
    title: 'Sentinel cost platform',
    text: 'A multi-cloud cost dashboard: daily billing from every provider in one store, checked against the invoices, with Kubernetes cost split per workload.',
    flow: ['Cloud bills', 'Normalised store', 'Invoice check', 'Cost per workload', 'Alerts', 'Dashboard'],
    hot: [2, 3],
    nums: [['8 days', 'to the production pilot'], ['5', 'cloud providers'], ['To the cent', 'match with invoices']],
    tags: ['FastAPI', 'React', 'PostgreSQL', 'MongoDB', 'OpenCost', 'Google SSO'],
  },
  {
    tone: 'ai',
    meta: 'Creatium · Python · Serverless GPU',
    title: 'Pronunciation checker for AI narration',
    text: 'A GPU service that checks AI-generated narration against the book text and flags mispronounced words down to the phoneme, so reviewers only listen where it matters.',
    flow: ['Audio and script', 'Forced alignment', 'Phoneme scoring', 'Free decode', 'Whisper re-scoring', 'Flagged words'],
    hot: [2, 4],
    nums: [['100%', 'recall on labelled mispronunciations, up from 52%'], ['~10%', 'sentence-level false positives'], ['189k', 'words in its proper-noun lexicon']],
    tags: ['wav2vec2', 'Whisper', 'espeak G2P', 'Cerebrium', 'Scale to zero'],
  },
  {
    tone: 'be',
    meta: 'Neusort · Node.js · WebRTC',
    title: 'Live AI interview platform',
    text: 'Real-time interviews between candidates, interviewers and AI bots, with automated screening and scoring.',
    flow: ['Candidate', 'Interviewer', 'AI bot', 'Mediasoup SFU', 'Speech to text', 'Scoring'],
    hot: [3, 5],
    nums: [['10,000+', 'interviews a month'], ['<100 ms', 'media latency'], ['3-way', 'live sessions with AI bots']],
    tags: ['Socket.io', 'Mediasoup', 'Azure VMs', 'GitHub Actions', 'AI scoring'],
  },
]

type Card = { stat: string; title: string; text: string; wide?: boolean }

export const areas: { id: string; tone: string; label: string; title: string; cards: Card[] }[] = [
  {
    id: 'ai', tone: 'ai', label: 'AI work', title: 'LLM agents, document and speech AI',
    cards: [
      { stat: '70% → 98%', title: 'Self-correcting extraction agent', text: 'Vision-LLM page planning, tool calls that crop and repair figures, and a reviewer agent that fixes output before release.', wide: true },
      { stat: '52% → 100%', title: 'Mispronunciation detection', text: 'Recall on human-labelled narration, false positives near 10%. Forced alignment, phoneme scoring, Whisper re-scoring.' },
      { stat: '8 h → 1 h', title: 'Less human review', text: 'Review time per 100-page book once the new extraction service replaced the old one.' },
      { stat: '3 vendors', title: 'LLM fallbacks', text: 'Calls fall back across Gemini, Claude and GPT, so jobs keep running through a provider outage.' },
      { stat: '3 OCR engines', title: 'Benchmarked before building', text: 'Compared three OCR providers on real books, then built on Mistral OCR from the results.' },
    ],
  },
  {
    id: 'backend', tone: 'be', label: 'Backend work', title: 'APIs, workers and real-time services',
    cards: [
      { stat: '<100 ms', title: 'Real-time media backend', text: 'Node.js and Socket.io signalling with a Mediasoup SFU for live sessions between candidates, interviewers and AI bots.', wide: true },
      { stat: '60 pages', title: 'Parallel document pipeline', text: 'FastAPI and RabbitMQ workers process 60 pages of a book at once, with fast and normal priority tiers.' },
      { stat: '35 endpoints', title: 'Creator Portal', text: 'Built end to end for Creatium Coach, Next.js frontend and FastAPI backend, from design handoff to production.' },
      { stat: '70% faster', title: 'Automated audiobook pipeline', text: 'PDF ingestion, text to speech and text-audio sync with no manual steps, behind a multi-provider TTS layer.' },
      { stat: '50 MB+', title: 'Chunked audio uploads', text: 'Large narration files upload as stateless chunks, so a dropped connection costs one chunk, not the file.' },
    ],
  },
  {
    id: 'cloud', tone: 'cl', label: 'Cloud work', title: 'Kubernetes, delivery and cost',
    cards: [
      { stat: 'Azure → Kubernetes', title: 'Platform migration', text: 'Moved backend, frontend and archive to Kubernetes on Linode across dev, staging and production, with Helm, ArgoCD and OpenTelemetry. Later led the cluster version upgrade in a 3-person cloud team.', wide: true },
      { stat: '5 min', title: 'Jobs under load', text: 'PDF extraction jobs finish within 5 minutes, with KEDA scaling workers on queue depth.' },
      { stat: '$575/mo', title: 'Scale-to-zero GPUs', text: 'Moved the pronunciation checker to serverless GPUs that cost nothing while idle.' },
      { stat: '100%', title: 'Cost per workload', text: 'OpenCost splits Linode node costs per namespace and workload, adding up to the whole invoice.' },
      { stat: '~50%', title: 'Cheaper image generation', text: 'Image jobs moved to the OpenAI Batch API, with a multi-vendor fallback chain behind it.' },
      { stat: '5 providers', title: 'Multi-cloud cost pilot', text: 'Delivered the production pilot that reconciles daily spend from 5 providers against their invoices.' },
      { stat: 'Auto recovery', title: 'Fault-tolerant media servers', text: 'Demand-based Azure VM scaling, GitHub Actions deploys and automatic media worker recovery behind 10,000+ interviews a month at Neusort.', wide: true },
    ],
  },
]

export const jobs = [
  { role: 'AI Engineer II', org: 'Creatium Inc. · Remote', text: 'Backend infrastructure and AI services for an audiobook platform, the Creatium Coach Creator Portal, and the 3-person cloud team.', when: 'Mar 2025 to now' },
  { role: 'Founding Engineer (Software Developer Intern)', org: 'Neusort · Lucknow', text: 'Real-time backend, AI interview workflows and the media servers behind 10,000+ interviews a month.', when: 'Dec 2023 to Mar 2025' },
]

export const toolkit = {
  Languages: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
  AI: ['LLM agents and tool calling', 'MCP', 'LangGraph', 'LLM evaluation', 'OCR', 'Whisper', 'wav2vec2', 'YOLO fine-tuning'],
  Backend: ['FastAPI', 'Node.js', 'REST', 'WebSocket', 'WebRTC', 'RabbitMQ', 'Redis'],
  Cloud: ['Kubernetes', 'Helm', 'ArgoCD', 'KEDA', 'Docker', 'Terraform', 'GitHub Actions', 'GCP', 'AWS', 'Azure'],
  Data: ['PostgreSQL', 'MongoDB', 'OpenSearch'],
}

export const education = [
  ['9.18', 'CGPA, B.Tech Computer Science and Engineering, Amity University Lucknow, 2021 to 2025'],
  ['AI-102', 'Microsoft Certified: Azure AI Engineer Associate, 2025'],
]

export const site = {
  name: 'M.M. Golam Hafiz',
  role: 'Research Assistant (AI/ML)',
  affiliation: 'Advanced Machine Intelligence Research Lab (AMIR Lab)',
  location: 'Dhaka, Bangladesh',
  description:
    'Research in trustworthy medical AI, computational pathology, personalized federated learning, uncertainty quantification, and cross-site robustness.',
  statement:
    'I study reliable learning systems for medical imaging, computational pathology, distributed data, and biological prediction under uncertainty and dataset shift.',
  url: 'https://rafa404.github.io',
  github: 'https://github.com/rafa404',
  linkedin: 'https://linkedin.com/in/hafizrafi',
  scholar: 'https://scholar.google.com/citations?hl=en&user=ia5NgssAAAAJ',
  researchGate: 'https://www.researchgate.net/profile/Mm-Hafiz',
  email: 'rafihafiz2016@gmail.com',
  cv: '/documents/mm-golam-hafiz-academic-cv.pdf',
} as const;

export const researchAreas = [
  {
    id: 'medical-imaging',
    title: 'Trustworthy Medical AI',
    description: 'Reliability-aware segmentation and classification across histopathology, MRI, and gastrointestinal imaging.',
  },
  {
    id: 'federated-learning',
    title: 'Personalized Federated Learning',
    description: 'Graph-guided, prototype-based, and client-local adaptation under heterogeneous non-IID data.',
  },
  {
    id: 'uncertainty',
    title: 'Uncertainty & Verification',
    description: 'Calibration, selective prediction, boundary reliability, and adaptive verification under uncertainty.',
  },
  {
    id: 'domain-generalization',
    title: 'Domain Generalization',
    description: 'Cross-site robustness, domain-shift evaluation, and independent cross-dataset validation.',
  },
] as const;

export const researchInterests = [
  'Trustworthy and Reliable AI',
  'Medical Image Analysis',
  'Computer Vision',
  'Computational Pathology',
  'Federated and Personalized Learning',
  'Uncertainty Quantification',
  'Calibration and Selective Prediction',
  'Domain Generalization',
  'Cross-Dataset Robustness',
  'Physics-Aware Machine Learning',
  'Generative and Diffusion-Based Modeling',
  'Graph-Based and Structured Learning',
  'Biological Foundation Models',
] as const;

export const experience = [
  {
    period: 'Feb 2026 — present',
    role: 'Research Assistant (AI/ML)',
    organization: 'Advanced Machine Intelligence Research Lab (AMIR Lab)',
    detail: 'Research at American International University-Bangladesh on trustworthy medical AI, personalized federated learning, uncertainty-aware verification, domain generalization, and diffusion modelling under Prof. Dr. Muhammad Firoz Mridha.',
  },
  {
    period: 'Mar 2026 — Jun 2026',
    role: 'Full Stack Web Developer',
    organization: 'Agni Systems PLC',
    detail: 'Built and maintained production website features using PHP, HTML, CSS, JavaScript, and Bootstrap.',
  },
  {
    period: 'Sep 2024 — Jan 2025',
    role: 'AI Trainer / AI Response Evaluator',
    organization: 'Outlier AI',
    detail: 'Evaluated model responses for correctness, completeness, groundedness, reasoning quality, and instruction following.',
  },
] as const;

export const education = [
  {
    period: '2022 — 2026',
    degree: 'B.Sc. in Computer Science and Engineering',
    institution: 'American International University-Bangladesh',
    result: 'CGPA 3.50 / 4.00',
  },
  {
    period: '2020',
    degree: 'Higher Secondary Certificate, Science',
    institution: 'Hajera Taju Degree College',
    result: 'GPA 5.00 / 5.00',
  },
] as const;

export const expertise = [
  ['Programming & frameworks', 'Python, PyTorch, TensorFlow, Keras, Hugging Face Transformers'],
  ['Medical imaging', 'Image classification and segmentation, U-Net architectures, Vision Transformers, transfer learning'],
  ['Federated & graph learning', 'FedAvg, personalized FL, GraphSAGE, topology-aware aggregation, prototype-guided personalization'],
  ['Evaluation', 'Ablation studies, cross-dataset evaluation, paired statistical testing, calibration, explainability'],
  ['Generative & diffusion modelling', 'Diffusion models, conditional diffusion, flow matching, synthetic tabular data generation, constraint-guided generation'],
] as const;

export const collaborators = [
  {
    name: 'Prof. Dr. Muhammad Firoz Mridha',
    role: 'Professor & Head, Undergraduate Program',
    institution: 'Department of Computer Science, AIUB',
    relation: 'Research supervisor',
    focus: 'Trustworthy AI, medical image analysis, and intelligent systems',
    image: '/collaborators/muhammad-firoz-mridha.webp',
    imagePosition: '50% 42%',
    source: 'https://aiub.edu/faculty-list/faculty-profile?q=firoz.mridha',
    profiles: [
      { label: 'Scholar', href: 'https://scholar.google.com/citations?hl=en&sortby=pubdate&user=KmgAshMAAAAJ&view_op=list_works' },
      { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/M-Ph-D' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dr-m-f-mridha-2a73b143' },
    ],
  },
  {
    name: 'Prof. Mohammad Ali Moni',
    role: 'Professor',
    institution: 'Artificial Intelligence and Cyber Futures Centre, Charles Sturt University',
    relation: 'Research collaborator',
    focus: 'Machine learning, digital health, computer vision, and bioinformatics',
    image: '/collaborators/mohammad-ali-moni.webp',
    imagePosition: '50% 0%',
    source: 'https://researchoutput.csu.edu.au/en/persons/mohammad-ali-moni/',
    profiles: [
      { label: 'Scholar', href: 'https://scholar.google.com/citations?hl=en&user=JnwcUwkAAAAJ' },
      { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Mohammad-Ali-Moni' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohammad-ali-moni-35059819' },
    ],
  },
  {
    name: 'Dipta Justin Gomes',
    role: 'Assistant Professor',
    institution: 'Department of Computer Science, AIUB',
    relation: 'Research collaborator',
    focus: 'Medical imaging, federated learning, and explainable AI',
    image: '/collaborators/dipta-justin-gomes.webp',
    imagePosition: '50% 0%',
    source: 'https://sites.google.com/view/diptajgomes/home',
    profiles: [
      { label: 'Scholar', href: 'https://scholar.google.com/citations?hl=en&user=BYv-NDYAAAAJ' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dipta-gomes-53b87910a' },
      { label: 'Website', href: 'https://sites.google.com/view/diptajgomes/home' },
    ],
  },
  {
    name: 'Md. Rakibul Islam',
    role: 'Doctoral Student',
    institution: 'Mälardalen University, Sweden',
    relation: 'Research collaborator',
    focus: 'Explainable AI, machine learning, computer vision, and predictive maintenance',
    image: '/collaborators/md-rakibul-islam.webp',
    imagePosition: '50% 28%',
    source: 'https://www.es.mdu.se/staff/4861-Md_Rakibul_Islam_',
    profiles: [
      { label: 'Scholar', href: 'https://scholar.google.com/citations?hl=en&user=sYkwoJQAAAAJ' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ab-rakib' },
      { label: 'University', href: 'https://www.es.mdu.se/staff/4861-Md_Rakibul_Islam_' },
    ],
  },
  {
    name: 'Muhammad Muhtasim Shahriar',
    role: 'Research Intern',
    institution: 'NeuronTree.AI',
    relation: 'Research collaborator',
    focus: 'Medical imaging, federated learning, and clinical AI evaluation',
    image: '/collaborators/muhammad-muhtasim-shahriar.webp',
    imagePosition: '50% 40%',
    source: 'https://neurontree.ai/research-intern/',
    profiles: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhtasim-shahriar' },
      { label: 'Team profile', href: 'https://neurontree.ai/research-intern/' },
    ],
  },
  {
    name: 'Safia Akter Simi',
    initials: 'SAS',
    role: 'B.Sc. CSE Student & Researcher',
    institution: 'American International University-Bangladesh',
    relation: 'Research collaborator',
    focus: 'Diffusion modelling, structured learning, and reliable AI',
    profiles: [
      { label: 'Publications', href: 'https://arxiv.org/search/?query=Safia+Akter+Simi&searchtype=author' },
    ],
  },
] as const;

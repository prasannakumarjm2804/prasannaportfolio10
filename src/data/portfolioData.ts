export interface ProjectEntry {
  id: string;
  num: string;
  badge: string;
  category: 'rd' | 'cloud' | 'sih' | 'consult' | 'personal';
  title: string;
  summary: string;
  details: string[];
  stack: string[];
  demoUrl?: string;
}

export interface TimelineEntry {
  year: string;
  schoolOrOrg: string;
  title: string;
  result: string;
  side: 'left' | 'right';
}

export interface CertificationEntry {
  icon: string;
  title: string;
  issuer: string;
  year: string;
  focus: string;
}

export interface AchievementEntry {
  rank: string;
  title: string;
  event: string;
}

export const PROFILE = {
  name: 'Prasanna Kumar J M',
  shortLogo: 'PK · FOLIO',
  role: 'Software Developer',
  location: 'Bhavani, Erode, Tamil Nadu',
  availability: 'OPEN TO REMOTE & ON-SITE INTERNSHIPS',
  email: 'prasannakumarjm2804@gmail.com',
  phone: '6369509006',
  dob: '28 April 2005',
  nationality: 'Indian',
  relocate: 'Yes',
  languages: 'Tamil · English',
  socials: {
    linkedin: 'https://www.linkedin.com/in/prasannakumar-j-m-282756321/',
    github: 'https://github.com/prasannakumarjm2804',
    leetcode: 'https://leetcode.com/u/FEWsD3Edge/',
    portfolio: 'https://prasannaportfolio10.vercel.app/',
    driveCerts: 'https://drive.google.com/drive/folders/1nmzfFNSJZSZqUtjBEKgskYRpZ38hnoG2?usp=sharing',
  },
  subtitles: [
    'Software Developer',
    'MERN Stack Developer',
    'AWS Serverless & Cloud',
    'Oracle Java SE 17 Certified',
    'OCI Gen AI Professional',
    'Deep Learning & BCI',
    'M.Sc. Software Systems',
  ],
};

export const CURRENT_PROJECT = {
  badge: 'R&D · IN PROGRESS · 2026',
  title: 'SSVEP Brain-Computer Interface',
  summary:
    'Deep learning system decoding Steady-State Visual Evoked Potentials — designing neural networks in TensorFlow/Keras to interpret EEG signals for real-time brain-to-device control.',
  highlights: [
    'EEG signal preprocessing & spectral feature extraction optimization.',
    'Deep neural network classification for reliable real-time brain signal decoding.',
  ],
  stack: ['Python', 'TensorFlow', 'Keras', 'Deep Learning', 'EEG'],
};

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'ssvep-bci',
    num: '01',
    badge: 'R&D · 2026',
    category: 'rd',
    title: 'SSVEP Brain Computer Interface',
    summary:
      'Deep learning system decoding Steady-State Visual Evoked Potentials — designed neural networks to interpret EEG signals, enabling real-time brain-to-device control.',
    details: [
      'Signal preprocessing, noise filtering, and feature extraction optimization.',
      'Neural network models trained in TensorFlow/Keras for reliable EEG classification.',
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'Deep Learning'],
  },
  {
    id: 'aws-serverless',
    num: '02',
    badge: 'CLOUD · 2025',
    category: 'cloud',
    title: 'AWS Serverless — Event Management',
    summary:
      'Serverless Student Event Management Website built with AWS IAM, Lambda, API Gateway, and Amazon DynamoDB for instant scale.',
    details: [
      'Stateless AWS Lambda handlers exposed cleanly via Amazon API Gateway.',
      'Least-privilege AWS IAM roles and low-latency DynamoDB registration storage.',
    ],
    stack: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'IAM'],
  },
  {
    id: 'agriconnect',
    num: '03',
    badge: 'SIH · 2025',
    category: 'sih',
    title: 'AgriConnect — Direct Market Access',
    summary:
      'Smart India Hackathon platform connecting farmers directly to buyers — product listing, price transparency, and real-time interaction without middlemen.',
    details: [
      'Direct buyer-farmer marketplace built on the MERN stack.',
      'Transparent price discovery and streamlined produce inventory management.',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    demoUrl: 'https://agriconnect-eight-self.vercel.app/',
  },
  {
    id: 'ambika-boutique',
    num: '04',
    badge: 'CONSULTANCY · 2025',
    category: 'consult',
    title: "Ambika's Boutique Shop",
    summary:
      'Full-stack MERN e-commerce platform featuring integrated browser camera virtual try-on, secure authentication, and product management.',
    details: [
      'Live camera virtual try-on feature to help shoppers preview outfit fit.',
      'Responsive storefront with secure user auth and full catalog CRUD.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Camera API'],
  },
  {
    id: 'scheme-seva',
    num: '05',
    badge: 'PERSONAL · 2025',
    category: 'personal',
    title: 'Scheme Seva — Eligibility Engine',
    summary:
      'MERN stack web app with an AI-powered recommendation engine matching citizens with relevant Indian government schemes based on eligibility.',
    details: [
      'AI-powered recommendation engine for personalized scheme matching.',
      'Secure authentication, dynamic data fetching, and responsive UI.',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'AI Recommendation'],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    year: '2020',
    schoolOrOrg: 'Mothers Matric Higher Secondary School, Bhavani',
    title: 'SSLC — 10th Standard',
    result: '81% — Distinction',
    side: 'left',
  },
  {
    year: '2022',
    schoolOrOrg: 'Mothers Matric Higher Secondary School, Bhavani',
    title: 'HSC — 12th Standard',
    result: '69% — First Class',
    side: 'right',
  },
  {
    year: '2022–NOW',
    schoolOrOrg: 'Kongu Engineering College, Perundurai',
    title: 'M.Sc. Software Systems',
    result: 'CGPA: 7.26 (till 7th Semester) — Expected 2027',
    side: 'left',
  },
  {
    year: '2024',
    schoolOrOrg: 'Corizo — Bangalore (WFH)',
    title: 'Full Stack Developer Intern',
    result: 'MERN stack feature delivery in remote team',
    side: 'right',
  },
  {
    year: '2024–25',
    schoolOrOrg: 'TATA & Deloitte · Forage Simulations',
    title: 'GenAI Analytics, Forensics & Cyber',
    result: 'EDA, risk profiling & cybersecurity assessments',
    side: 'left',
  },
];

export const SKILLS_CORE = [
  'Java · C · C++',
  'JavaScript · React',
  'Node.js · Express.js',
  'MongoDB · MySQL · PostgreSQL',
  'AWS Lambda · API Gateway · DynamoDB',
  'TensorFlow · Keras · Deep Learning',
  'Oracle Cloud · Gen AI',
  'Oracle APEX',
  'Git · Postman · Power BI',
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    icon: '☕',
    title: 'Oracle Certified Java SE 17 Professional',
    issuer: 'Oracle',
    year: '2025',
    focus: 'Core Java, OOP design, exception handling & modern Java features',
  },
  {
    icon: '🤖',
    title: 'OCI 2025 Certified Generative AI Professional',
    issuer: 'Oracle Cloud Infrastructure',
    year: '2025',
    focus: 'GenAI model deployment on OCI & prompt engineering',
  },
  {
    icon: '🧠',
    title: 'Fundamentals of Deep Learning',
    issuer: 'NVIDIA',
    year: '2025',
    focus: 'Neural networks, CNNs, model training & optimization',
  },
  {
    icon: '⚡',
    title: 'Oracle APEX Certified',
    issuer: 'Oracle',
    year: '2025',
    focus: 'Low-code database-driven enterprise application development',
  },
];

export const ACHIEVEMENTS: AchievementEntry[] = [
  { rank: '1ST', title: 'UI/UX Design', event: 'Quantum Fest — Kongu Engineering College' },
  { rank: '2ND', title: 'Project Presentation', event: 'Spring Fest — Technical Symposium' },
  { rank: '★', title: 'Best Student — AWS Training POC', event: 'Cloud Training Program Recognition' },
  { rank: '●', title: 'Hackwave 3.0 — Presented', event: 'n8n Team Workflow Automation Demo' },
  { rank: '2ND', title: 'Video & Poster Editing', event: 'Quantum Fest — Kongu Engineering College' },
];

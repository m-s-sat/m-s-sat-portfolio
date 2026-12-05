export type NavLink = {
  id: string;
  label: string;
};

export const navLinks: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
];

export const techStack = [
  'React',
  'Next.js',
  'Node.js',
  'C++',
  'Kubernetes',
  'Docker',
  'AWS',
  'PostgreSQL',
  'Jenkins',
  'Terraform',
];

export const heroStats = [
  { label: 'Based in', value: 'Patna, India · Remote' },
  { label: 'Focus', value: 'Full-stack · AI · DevOps' },
  { label: 'Currently', value: 'SWE @ Judix Technologies' },
];

export const aboutStats = [
  { value: 1.5, label: 'Years shipping' },
  { value: 8, suffix: '+', label: 'Technologies' },
  { value: 6, label: 'Shipped projects' },
  { value: 3, label: 'Hackathon' },
];

export type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  location: string;
  current?: boolean;
  bullets: string[];
  tags: string[];
  dashed?: boolean;
};

export const experience: ExperienceEntry[] = [
  {
    role: 'Software Engineer',
    org: 'Judix Technologies Pvt. Ltd.',
    period: 'Aug 2025 - Present',
    location: 'Remote',
    current: true,
    bullets: [
      'Built the search and answer layer over 36,000+ Supreme Court judgments, combining keyword and vector search with reranking so every answer comes back with the cases it cites.',
      'Built the Razorpay subscription system for a free tier and two paid tiers, handling mid-cycle upgrades and down-grades with prorated billing and safe retries on duplicate webhooks.',
      'Set up staging and production on Google Cloud Run with Docker, so every push builds and deploys automatically.',
      'Standardized 20 feature modules onto shared types, common constants, and one LLM calling pattern.',
    ],
    tags: ['Next.js', 'Node.js', 'Redux.js', 'PostgreSQL', 'MongoDB', 'Cloud Run', 'Docker', 'Qdrant','Redis'],
  },
  {
    role: 'Software Engineer, Intern',
    org: 'Judix Technologies Pvt. Ltd.',
    period: 'May 2025 - Jul 2025',
    location: 'Remote',
    bullets: [
      'Built and shipped the Judix marketing site in Next.js, owning the frontend end to end.',
      'Debugged retrieval failures in the RAG pipeline and wired frontend components to backend search APIs.',
    ],
    tags: ['Next.js', 'Redux.js', 'Python'],
  },
  {
    role: 'B.Tech, Civil & Environmental Engineering',
    org: 'Indian Institute of Technology, Patna',
    period: '2024 - Present',
    location: '',
    bullets: [],
    tags: [],
    dashed: true,
  },
];

export type ProjectStat = {
  value: string;
  label: string;
};

export type Project = {
  number: string;
  date: string;
  title: string;
  description: string;
  stats: ProjectStat[];
  tags: string[];
  link: { label: string; href: string };
  /** System architecture diagram, shown whole on a cream panel. */
  image: string;
};

export const projects: Project[] = [
  {
    number: '01',
    date: 'May 2026',
    title: 'Telo · Real-Time Messaging',
    description:
      'A real-time chat and calling platform with receipts, presence, media and WebRTC voice and video calls. Four TypeScript microservices on a Terraform-built GKE cluster, shipped to staging or production by branch.',
    stats: [
      { value: '4', label: 'microservices on GKE' },
      { value: 'WebRTC', label: 'voice and video calls' },
      { value: '2 envs', label: 'staging, then production' },
    ],
    tags: ['TypeScript', 'WebRTC', 'Kafka', 'GKE', 'Terraform'],
    link: { label: 'GitHub', href: 'https://github.com/telo-chat' },
    image: '/telo/architecture.png',
  },
  {
    number: '02',
    date: 'Apr 2026',
    title: 'Sentinel AI · Rapid Crisis Detection',
    description:
      'Real-time crisis detection for hotels and venues. IoT telemetry and camera snapshots are triaged by Gemini, deduplicated, and turned into staff alerts and automated SMS evacuation messages.',
    stats: [
      { value: '9', label: 'containers, 6 services' },
      { value: '3-tier', label: 'confidence routing' },
      { value: '15', label: 'sensor channels per device' },
    ],
    tags: ['Gemini', 'LangChain', 'Redis', 'TypeScript', 'Docker'],
    link: { label: 'GitHub', href: 'https://github.com/m-s-sat/rapid-crisis' },
    image: '/rapid-crisis/architecture.png',
  },
  {
    number: '03',
    date: 'Aug 2026',
    title: 'Because.ai · KPI Explanation Engine',
    description:
      "An engine that detects, explains and fact-checks business-metric moves before anyone asks, and abstains when the evidence doesn't hold up. Built with a team of three for the Accenture Innovation Challenge 2026.",
    stats: [
      { value: '8', label: 'pipeline stages, 2 LLM calls' },
      { value: '79 ms', label: 'for every number, no LLM' },
      { value: '$0', label: 'per run, local models' },
    ],
    tags: ['RAG', 'pgvector', 'Ollama', 'TypeScript', 'Next.js'],
    link: { label: 'GitHub', href: 'https://github.com/Because-ai' },
    image: '/because-ai/architecture.png',
  },
  {
    number: '04',
    date: 'Feb 2026',
    title: 'India Road-Network Router',
    description:
      'Shortest paths over a national-scale OpenStreetMap graph, served by a memory-mapped C++ engine that runs 715 MB of road data inside a free 512 MB container.',
    stats: [
      { value: '17 M', label: 'road nodes, 35 M edges' },
      { value: '512 MB', label: 'free container it fits in' },
      { value: '150×', label: 'faster load: binary vs CSV' },
    ],
    tags: ['C++17', 'mmap / CSR', 'Node.js', 'Next.js', 'Leaflet'],
    link: { label: 'GitHub', href: 'https://github.com/m-s-sat/map' },
    image: '/map/architecture.png',
  },
  {
    number: '05',
    date: 'Jun 2025',
    title: 'Full-Stack E-Commerce Platform',
    description:
      'A storefront and admin console with server-side catalogue queries, cart and checkout, and Stripe payments marked paid only when a signed webhook confirms them, never because the browser said so.',
    stats: [
      { value: '27', label: 'API endpoints, 7 resources' },
      { value: 'Stripe', label: 'payments confirmed by webhook' },
      { value: '310k', label: 'PBKDF2 iterations per password' },
    ],
    tags: ['React', 'Redux Toolkit', 'Express', 'MongoDB', 'Stripe'],
    link: { label: 'GitHub', href: 'https://github.com/m-s-sat/react-ecommerce' },
    image: '/ecommerce/architecture.png',
  },
  {
    number: '06',
    date: 'Sep 2025',
    title: 'GitOps CI/CD on AWS EKS',
    description:
      'Terraform builds a three-AZ VPC and EKS cluster; the stage branch only plans and main applies. Every build must clear unit tests, Checkstyle and a SonarQube quality gate before an image ships.',
    stats: [
      { value: '3 AZs', label: 'VPC and EKS 1.28 via Terraform' },
      { value: '4 gates', label: 'tests through to the quality gate' },
      { value: 'main', label: 'the only branch that applies' },
    ],
    tags: ['Terraform', 'AWS EKS', 'GitHub Actions', 'Jenkins', 'SonarQube'],
    link: { label: 'GitHub', href: 'https://github.com/m-s-sat/iac-vprofile' },
    image: '/gitops/architecture.png',
  },
];

export type SkillGroup = {
  title: string;
  index: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  { title: 'Languages', index: '01', items: ['C++', 'JavaScript', 'TypeScript', 'Python'] },
  { title: 'Frontend', index: '02', items: ['React.js', 'Next.js', 'Redux.js', 'HTML', 'CSS'] },
  { title: 'Backend & Data', index: '03', items: ['Node.js', 'Express.js', 'PostgresSQL','MongoDB','Redis','Qdrant'] },
  { title: 'AI & Search', index: '04', items: ['RAG', 'reranking', 'vector search', 'LLM APIs(Gemini)'] },
  { title: 'Cloud and DevOps', index: '05', items: ['GCP (Cloud Run)','AWS (ECR, EKS)', 'Docker','Kubernetes','GitHub Actions','Git'] },
];

export const achievements = [
  {
    rank: '2',
    suffix: 'nd',
    title: 'Runner Up · UPES CSA 4.0 Hackathon',
    detail: 'National-level problem-solving competition · 2024',
  },
  {
    rank: '9',
    suffix: 'th',
    title: 'Rank · AI Agent Hackathon',
    detail: 'Full-stack frontend and backend services · 2025',
  },
  {
    rank: '8.0',
    suffix: '',
    title: 'Semifinalist · Flipkart GRiD 8.0',
    detail: 'National engineering challenge · 2026',
  },
  {
    rank: '200+',
    suffix: '',
    title: 'Problems Solved on LeetCode',
    detail: 'Data Structure and Algorithms'
  }
];

export const contactInfo = {
  email: 'mrinalsatyarthi2005@gmail.com',
  phone: '+91 76450 54550',
  altEmail: 'mrinal_2401ce60@iitp.ac.in',
  github: 'https://github.com/m-s-sat',
  linkedin: 'https://www.linkedin.com/in/mrinal-satyarthi/',
  x: 'https://x.com/MrinalSatyarth1',
  fiverr: 'https://www.fiverr.com/s/vb8dY3r',
  resume: '/resume',
};

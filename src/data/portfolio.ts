/**
 * Central portfolio data for M. Atif Imran.
 * Keep personal facts, project details, and links grounded in the supplied resume and brief.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'M. Atif Imran',
  displayName: 'Atif Imran',
  firstName: 'ATIF IMRAN',
  seriesTag: 'THE SERIES',
  originalLabel: 'AN ATIF ORIGINAL',
  role: 'Software Engineer',
  tagline: ['Software Engineer', 'Backend', 'Cloud & AI'],
  intro:
    'Computer Science graduate from UMT Lahore with industry and freelance experience building scalable backend APIs, cloud pipelines, AI apps, and live client websites.',
  location: 'Lahore, Punjab',
  country: 'Pakistan',
  email: 'atifimran5555@gmail.com',
  phone: '+92 325 4305577',
  links: {
    linkedin: 'https://www.linkedin.com/in/atif-imran-531326286/',
    github: 'https://github.com/helloatif',
    whatsapp: 'https://wa.me/923254305577',
  },
  resumePdf: '/assets/Atif_Imran_Resume.pdf',
  resumeDownloadName: 'M_Atif_Imran_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Atif Imran',
  },
  interests: ['System Design', 'Cloud Computing', 'Applied AI / NLP'],
};

export const education = [
  {
    school: 'University of Management and Technology (UMT)',
    place: 'Lahore',
    degree: 'Bachelor of Science — Computer Science',
    period: 'October 2022 – November 2026',
    score: 'CGPA 3.21',
  },
];

export const experience = [
  {
    company: 'EhtishamWaterTanker',
    role: 'Software Engineer (Freelance)',
    place: 'Riyadh, Saudi Arabia (Remote)',
    period: 'November 2026 · 1 mo',
    liveUrl: 'https://ehtishamwatertanker.com',
    points: [
      'Designed and developed a responsive website tailored to the client’s service business.',
      'Deployed on Cloudflare with global caching and SSL security.',
      'Planned and managed Google Ads campaigns to drive targeted traffic and local leads.',
    ],
  },
  {
    company: 'BilalWaterTanker',
    role: 'Software Engineer (Freelance)',
    place: 'Riyadh, Saudi Arabia (Remote)',
    period: 'October 2026 – November 2026 · 2 mos',
    liveUrl: 'https://bilalwatertanker.com',
    points: [
      'Developed a responsive client website using HTML, CSS, and JavaScript.',
      'Launched on Cloudflare with SSL encryption and fast content delivery.',
      'Planned and managed Google Ads campaigns to generate targeted inbound leads.',
    ],
  },
  {
    company: 'Software & IT Services',
    role: 'Business Developer & QA Analyst',
    place: 'Lahore, Pakistan',
    period: 'February 2025 – March 2026 · 1 yr 2 mos',
    points: [
      'Tested software deliverables, verified bugs, and scoped B2B client requirements before transitioning to full-time Final Year Project development in March 2026.',
    ],
  },
];

export type Metric = { value: string; label: string };
export type LiveSite = { label: string; url: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  liveUrl?: string;
  additionalRepoLinks?: LiveSite[];
  additionalLiveUrls?: LiveSite[];
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'teamflow',
    title: 'TeamFlow',
    year: '2026',
    genre: 'Backend Architecture • SaaS • DevOps',
    logline: 'Multi-tenant task-management API with layered architecture, JWT/RBAC, Redis, and Docker.',
    stack: ['Node.js', 'Express.js', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'Redis', 'Docker', 'Vitest'],
    build: [
      'Structured the backend in layers: Routes → Controllers → Services → Repositories → Prisma.',
      'Implemented JWT access and refresh tokens, OWNER/ADMIN/MEMBER permissions, and auditable activity logs.',
      'Added Redis caching, real-time notifications, Zod validation, OpenAPI/Swagger documentation, and Vitest integration tests.',
    ],
    features: [
      'Multi-tenant project management API',
      'Granular OWNER, ADMIN, and MEMBER roles',
      'Redis caching and real-time notifications',
      'Zod validation and OpenAPI/Swagger documentation',
      'Vitest integration tests',
    ],
    metrics: [
      { value: '5 layers', label: 'decoupled backend architecture' },
      { value: '3 roles', label: 'granular access control' },
    ],
    github: 'https://github.com/helloatif/Teamflow/blob/docs-and-production/README.md',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
  {
    id: 'langinsnap',
    title: 'LanginSnap (SpeakUp)',
    year: '2025–2026',
    genre: 'Applied AI / NLP • EdTech • Mobile',
    logline: 'Urdu and Punjabi learning app with AI grammar feedback, voice features, and gamification.',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Firebase Firestore', 'Supabase', 'XLM-RoBERTa', 'STT/TTS'],
    build: [
      'Built an Urdu and Punjabi language-learning app with grammar feedback powered by Hugging Face XLM-RoBERTa.',
      'Integrated voice learning with speech-to-text and text-to-speech, plus XP and leaderboards.',
      'Added fallback error handling for AI model integration.',
    ],
    features: [
      'Shortlisted in the Top 32 of 400+ projects at the 4th AIEF International AI Championship (FAST-NUCES)',
      'Showcased at PINTECH Expo 2026',
      'Selected for official patent / IP evaluation',
      'Voice learning, XP, and leaderboards',
    ],
    metrics: [
      { value: 'Top 32', label: 'of 400+ AIEF entries' },
      { value: '2026', label: 'PINTECH Expo exhibitor' },
      { value: 'IP', label: 'patent evaluation in progress' },
    ],
    github: 'https://github.com/helloatif/Ai-Language-Learning-App/blob/main/README.md',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'alwaysly-customer-care',
    title: 'Alwaysly Customer Care',
    year: '2026',
    genre: 'Full-Stack Web • Brand & UI Engineering',
    logline: 'Corporate website showcasing Alwaysly Customer Care’s multi-channel services and brand story.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Responsive UI', 'Netlify'],
    build: [
      'Built a multi-section corporate site presenting Alwaysly’s mission, five-step onboarding workflow, and customer experience services.',
      'Created responsive layouts and clear conversion paths, then deployed the static site on Netlify.',
    ],
    features: [
      'Inbound and outbound support',
      'Live chat and email/ticket support',
      'Five-step onboarding workflow',
      'Responsive layouts and conversion paths',
    ],
    metrics: [{ value: '5 steps', label: 'customer onboarding workflow' }],
    liveUrl: 'https://alwaysly.netlify.app',
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'devsecops-cloud-client-sites',
    title: 'DevSecOps & Cloud Pipelines',
    year: '2025–2026',
    genre: 'Cloud Native • DevSecOps • Production Web',
    logline: 'Automated Kubernetes and AWS pipelines plus Cloudflare-hosted Saudi client websites.',
    stack: ['Docker', 'Kubernetes', 'AWS EC2', 'Terraform', 'GitHub Actions', 'Cloudflare', 'HTML/CSS/JS'],
    build: [
      'Built Kubernetes Deployment and Service manifests and GitHub Actions CI/CD workflows for devsecops-workshop and Full-Stack-3D-Web-Application-Cloud-Pipeline.',
      'Built and launched BilalWaterTanker and EhtishamWaterTanker business sites on Cloudflare, with Google Ads integration.',
    ],
    features: [
      'Docker and Kubernetes deployment workflows',
      'AWS and Terraform pipeline automation',
      'GitHub Actions CI/CD',
      'Cloudflare-hosted Saudi client sites',
      'Google Ads campaign integration',
    ],
    metrics: [
      { value: '2 sites', label: 'Saudi businesses launched' },
      { value: 'CI/CD', label: 'automated deployment workflows' },
    ],
    github: 'https://github.com/helloatif/devsecops-workshop/blob/main/README.md',
    additionalRepoLinks: [
      {
        label: '3D Web Pipeline',
        url: 'https://github.com/helloatif/Full-Stack-3D-Web-Application-Cloud-Pipeline/blob/main/README.md',
      },
    ],
    liveUrl: 'https://ehtishamwatertanker.com',
    additionalLiveUrls: [{ label: 'BilalWaterTanker', url: 'https://bilalwatertanker.com' }],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'flow',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'patent-evaluation',
    title: 'Patent Consideration',
    org: 'LanginSnap AI',
    detail: 'Official patent / IP evaluation is in progress for the AI language-learning app.',
    laurel: 'IP Evaluation',
  },
  {
    id: 'pintech-expo',
    title: '2026 Exhibitor',
    org: 'PINTECH Expo',
    detail: 'Showcased LanginSnap at the Punjab Innovation & Technology Expo in Lahore.',
    laurel: 'Technology Expo',
  },
  {
    id: 'aief-finalist',
    title: 'Top 32 National Finalist',
    org: '4th AIEF International AI Championship',
    detail: 'LanginSnap was selected among the top 32 from 400+ project entries at FAST-NUCES Lahore.',
    laurel: 'Top 32 of 400+',
  },
  {
    id: 'international-delivery',
    title: 'International Delivery',
    org: 'Freelance & Live Web',
    detail: 'Built and launched client websites for businesses in Saudi Arabia and Alwaysly Customer Care.',
    laurel: 'Client Projects',
  },
];

export type Certification = { issuer: string; name: string; credentialUrl?: string };

export const certifications: Certification[] = [
  {
    issuer: 'ICFCS · UMT Lahore',
    name: 'DevSecOps Workshop Certification — International Conference on Frontiers in Computer Science (ICFCS 2025), Dec 2025 · ICFCS2025-17NOV',
  },
  {
    issuer: 'Databiqs',
    name: 'Next Gen Tech Talent Session — Certificate of Participation, Oct 2026',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Python is the primary language',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'TypeScript', mono: 'Ts' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'SQL', mono: 'SQL' },
      { name: 'C++', mono: 'C+' },
      { name: 'Dart', mono: 'Da' },
      { name: 'HTML / CSS', mono: 'H/C' },
    ],
  },
  {
    id: 'frontend-mobile',
    title: 'Frontend & Mobile',
    subtitle: 'Web interfaces and mobile apps',
    skills: [
      { name: 'React.js', mono: 'Re' },
      { name: 'Vite', mono: 'Vi' },
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'GSAP', mono: 'Gs' },
      { name: 'Three.js', mono: '3D' },
      { name: 'Flutter', mono: 'Fl' },
      { name: 'Riverpod', mono: 'Rp' },
    ],
  },
  {
    id: 'backend-apis',
    title: 'Backend & APIs',
    subtitle: 'Services, APIs, and access control',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'REST APIs', mono: 'API' },
      { name: 'JWT Auth', mono: 'Jw' },
      { name: 'RBAC', mono: 'Rb' },
      { name: 'Zod', mono: 'Zd' },
      { name: 'OpenAPI / Swagger', mono: 'OA' },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    subtitle: 'Infrastructure and delivery',
    skills: [
      { name: 'Docker', mono: 'Dk' },
      { name: 'Kubernetes', mono: 'Ku' },
      { name: 'AWS', mono: 'Aw', note: 'EC2 · IAM · S3' },
      { name: 'Terraform', mono: 'Tf' },
      { name: 'GitHub Actions', mono: 'GA' },
      { name: 'Cloudflare', mono: 'Cf' },
      { name: 'Linux', mono: 'Lx' },
      { name: 'Nginx', mono: 'Ng' },
    ],
  },
  {
    id: 'data-caching',
    title: 'Data & Caching',
    subtitle: 'Databases, ORM, and cache',
    skills: [
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'MySQL', mono: 'My' },
      { name: 'Prisma ORM', mono: 'Pr' },
      { name: 'Supabase', mono: 'Sb' },
      { name: 'Firestore', mono: 'Fs', note: 'Firebase' },
      { name: 'Redis', mono: 'Rd' },
    ],
  },
  {
    id: 'ai-delivery',
    title: 'AI & Delivery',
    subtitle: 'Applied AI, quality, and delivery',
    skills: [
      { name: 'Hugging Face', mono: 'HF', note: 'XLM-RoBERTa' },
      { name: 'STT / TTS', mono: 'Vo' },
      { name: 'Vitest', mono: 'Vt' },
      { name: 'QA Testing', mono: 'QA' },
      { name: 'System Design', mono: 'SD' },
      { name: 'Google Ads', mono: 'Ads' },
      { name: 'Git', mono: 'Gt' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  Python: ['LanginSnap AI'],
  TypeScript: ['TeamFlow'],
  'JavaScript': ['Alwaysly Customer Care', 'Saudi client websites'],
  'C++': ['UMT Computer Science'],
  Dart: ['LanginSnap AI'],
  'HTML / CSS': ['Alwaysly Customer Care', 'Saudi client websites'],
  'React.js': ['Full-Stack & 3D Web'],
  Vite: ['Full-Stack & 3D Web'],
  'Tailwind CSS': ['Full-Stack & 3D Web'],
  GSAP: ['Full-Stack & 3D Web'],
  'Three.js': ['Full-Stack & 3D Web'],
  Flutter: ['LanginSnap AI'],
  Riverpod: ['LanginSnap AI'],
  'Node.js': ['TeamFlow'],
  'Express.js': ['TeamFlow'],
  FastAPI: ['Backend API development'],
  'REST APIs': ['TeamFlow'],
  'JWT Auth': ['TeamFlow'],
  RBAC: ['TeamFlow'],
  Zod: ['TeamFlow'],
  'OpenAPI / Swagger': ['TeamFlow'],
  Docker: ['TeamFlow', 'DevSecOps cloud pipelines'],
  Kubernetes: ['DevSecOps cloud pipelines'],
  AWS: ['DevSecOps cloud pipelines'],
  Terraform: ['DevSecOps cloud pipelines'],
  'GitHub Actions': ['DevSecOps cloud pipelines'],
  Cloudflare: ['BilalWaterTanker', 'EhtishamWaterTanker'],
  Linux: ['Cloud pipeline work'],
  Nginx: ['Cloud pipeline work'],
  PostgreSQL: ['TeamFlow'],
  'Prisma ORM': ['TeamFlow'],
  Supabase: ['LanginSnap AI'],
  Firestore: ['LanginSnap AI'],
  Redis: ['TeamFlow'],
  'Hugging Face': ['LanginSnap AI · XLM-RoBERTa'],
  'STT / TTS': ['LanginSnap AI'],
  Vitest: ['TeamFlow'],
  'QA Testing': ['Business Developer & QA Analyst'],
  'System Design': ['TeamFlow backend architecture'],
  'Google Ads': ['Saudi client websites'],
  Git: ['GitHub Actions and project repositories'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Computer Science Foundations',
    period: '2022 – 2026',
    synopsis: 'BS Computer Science at UMT Lahore, with a 3.21 CGPA and foundations in software engineering.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Foundations',
        description: 'Studied Computer Science at UMT Lahore, focusing on software engineering and systems.',
        tags: ['BS Computer Science', 'UMT Lahore'],
        runtime: 'Oct 2022 – Nov 2026',
        palette: violet,
      },
    ],
  },
  {
    number: 2,
    title: 'Industry Experience',
    period: 'Feb 2025 – Mar 2026',
    synopsis: 'More than a year in business development and QA, testing software and scoping client requirements.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Client Scoping',
        description: 'Scoped B2B client requirements across software and IT services projects.',
        tags: ['B2B', 'Requirements'],
        runtime: 'Feb 2025 – Mar 2026',
        palette: amber,
      },
      {
        code: 'S02 E02',
        title: 'Quality Assurance',
        description: 'Tested software deliverables and verified reported bugs before handoff.',
        tags: ['QA', 'Testing'],
        runtime: 'Feb 2025 – Mar 2026',
        palette: ocean,
      },
      {
        code: 'S02 E03',
        title: 'Final Year Project',
        description: 'Transitioned to full-time Final Year Project development in March 2026.',
        tags: ['FYP', 'Development'],
        runtime: 'Mar 2026',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'DevSecOps & Cloud',
    period: '2025 – 2026',
    synopsis: 'DevSecOps certification and automated Docker, Kubernetes, Terraform, and AWS deployment workflows.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Workshop',
        description: 'Completed the ICFCS 2025 DevSecOps Workshop at UMT Lahore.',
        tags: ['ICFCS 2025', 'DevSecOps'],
        runtime: 'Dec 2025',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'The Orchestrator',
        description: 'Built Docker and Kubernetes deployment workflows with GitHub Actions.',
        tags: ['Docker', 'Kubernetes', 'CI/CD'],
        runtime: '2025 – 2026',
        palette: jade,
      },
      {
        code: 'S03 E03',
        title: 'Cloud Pipelines',
        description: 'Automated AWS and Terraform deployments for cloud-native project pipelines.',
        tags: ['AWS', 'Terraform'],
        runtime: '2025 – 2026',
        palette: violet,
      },
    ],
  },
  {
    number: 4,
    title: 'AI Innovation',
    period: '2025 – 2026',
    synopsis: 'Built LanginSnap with Flutter and XLM-RoBERTa; reached AIEF Top 32, PINTECH Expo, and patent evaluation.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Language App',
        description: 'Built LanginSnap with Flutter and XLM-RoBERTa grammar feedback.',
        tags: ['Flutter', 'XLM-RoBERTa'],
        runtime: '2025 – 2026',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'The Finalist',
        description: 'Reached Top 32 from 400+ entries at the 4th AIEF AI Championship.',
        tags: ['Top 32', 'AIEF'],
        runtime: '2026',
        palette: amber,
      },
      {
        code: 'S04 E03',
        title: 'The Showcase',
        description: 'Exhibited at PINTECH Expo; selected for official patent / IP evaluation.',
        tags: ['PINTECH', 'IP Evaluation'],
        runtime: '2026',
        palette: violet,
      },
    ],
  },
  {
    number: 5,
    title: 'Backend & Global Freelance',
    period: 'Now streaming',
    synopsis: 'Architecting TeamFlow backend systems and delivering live client websites in Saudi Arabia and beyond.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Building TeamFlow APIs and shipping responsive client sites with cloud delivery.',
        tags: ['TeamFlow', 'Freelance'],
        runtime: '2026',
        palette: jade,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary Languages', title: 'Python & TypeScript', detail: 'Backend and application development', palette: amber },
  { label: 'Backend API', title: 'TeamFlow', detail: 'Multi-tenant project management', palette: ocean },
  { label: 'AI / NLP', title: 'LanginSnap', detail: 'Top 32 AIEF • PINTECH Expo', palette: crimson },
  { label: 'IP Evaluation', title: 'Patent Consideration', detail: 'LanginSnap official evaluation in progress', palette: violet },
  { label: 'Certified', title: 'DevSecOps', detail: 'ICFCS 2025 workshop certification', palette: jade },
  { label: 'Industry', title: 'QA & BD', detail: 'More than one year of experience', palette: amber },
  { label: 'Freelance', title: 'Saudi Client Sites', detail: 'Cloudflare hosting • Google Ads', palette: ocean },
  { label: 'Corporate Web', title: 'Alwaysly', detail: 'Responsive customer care platform', palette: crimson },
  { label: 'Orchestration', title: 'Docker & Kubernetes', detail: 'Containerized CI/CD orchestration', palette: jade },
  { label: 'Full-Stack', title: '3D Web', detail: 'React • Three.js • Vite performance', palette: violet },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'BS Computer Science',
    lines: ['University of Management and Technology, Lahore', 'October 2022 – November 2026'],
    chips: ['CGPA 3.21'],
  },
  {
    kicker: 'Skills',
    title: 'Backend. Cloud. AI.',
    lines: ['Python, TypeScript, Node.js, Express.js, FastAPI', 'Docker, Kubernetes, AWS, PostgreSQL, Redis'],
    chips: ['Python', 'TypeScript', 'AWS', 'AI / NLP'],
  },
  {
    kicker: 'Experience',
    title: 'Industry & Freelance',
    lines: ['Business development and QA experience', 'Freelance websites delivered for clients in Saudi Arabia'],
  },
  {
    kicker: 'Projects',
    title: 'Four Originals',
    lines: ['TeamFlow — multi-tenant backend API', 'LanginSnap — AI language-learning app', 'Alwaysly and Saudi client websites'],
  },
  {
    kicker: 'Achievements',
    title: 'National Recognition',
    lines: ['Top 32 of 400+ AIEF entries', 'PINTECH Expo 2026 exhibitor', 'LanginSnap selected for patent / IP evaluation'],
  },
  {
    kicker: 'Certified',
    title: 'DevSecOps & Tech',
    lines: ['DevSecOps Workshop Certification — ICFCS 2025', 'Next Gen Tech Talent Session — Databiqs'],
  },
  {
    kicker: 'Current mission',
    title: 'Building What’s Next',
    lines: ['Backend systems, cloud pipelines, applied AI, and client products'],
  },
];

export type ProfileId = 'atif' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'atif',
    name: 'Atif',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & experience', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Projects', card: 'My Projects', meta: `${projects.length} Projects • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: '10 portfolio highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Achievements', card: 'Achievements', meta: `${achievements.length} Highlights • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};

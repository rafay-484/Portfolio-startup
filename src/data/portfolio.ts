/** Central content for Siteloom, a web engineering, cloud, and digital growth studio. */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Siteloom',
  displayName: 'Siteloom',
  firstName: 'SITELOOM',
  seriesTag: 'DIGITAL STUDIO',
  originalLabel: 'A SITELOOM ORIGINAL',
  role: 'Web Engineering • Cloud Infrastructure • Digital Growth',
  tagline: ['Web Engineering', 'Cloud & DevOps', 'Digital Growth'],
  intro:
    'We design, build, and deploy fast, conversion-ready websites and cloud-backed systems—combining full-stack engineering, reliable DevOps, and targeted lead generation.',
  location: 'Lahore, Pakistan (Serving Global Clients)',
  email: 'atifimran5555@gmail.com',
  phone: '+92 325 4305577',
  links: {
    whatsapp: 'https://wa.me/923254305577',
  },
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Siteloom co-founders M. Atif Imran and Rafay Ahmad',
  },
};

export type Founder = {
  name: string;
  role: string;
  focus: string;
  image: string;
  imageAlt: string;
  links: { label: string; url: string }[];
};

export const founders: Founder[] = [
  {
    name: 'M. Atif Imran',
    role: 'Co-Founder & Lead Full-Stack / AI Engineer',
    focus:
      'Custom responsive web development, Python and Node.js APIs, UI/UX engineering, and Google Ads growth campaigns.',
    image: '/assets/cofounder-atif.webp',
    imageAlt: 'M. Atif Imran, Siteloom co-founder',
    links: [
      { label: 'GitHub', url: 'https://github.com/helloatif' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/atif-imran-531326286/' },
    ],
  },
  {
    name: 'Rafay Ahmad',
    role: 'Co-Founder & Lead Cloud / DevOps Engineer',
    focus:
      'Linux administration, Docker and Kubernetes, Terraform on AWS and Azure, CI/CD, and Prometheus/Grafana monitoring.',
    image: '/assets/cofounder-rafay.webp',
    imageAlt: 'Rafay Ahmad, Siteloom co-founder',
    links: [
      { label: 'GitHub', url: 'https://github.com/rafay-484' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rafay-ahmad-devops' },
    ],
  },
];

export type Metric = { value: string; label: string };
export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  client: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  liveUrl?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'ehtisham-water-tanker',
    title: 'EhtishamWaterTanker',
    year: 'LIVE',
    genre: 'Custom Web • Cloudflare • Google Ads',
    client: 'Riyadh, Saudi Arabia',
    logline:
      'Responsive service website on Cloudflare with SSL, supported by targeted Google Ads campaigns.',
    stack: ['Responsive Web', 'Cloudflare', 'SSL', 'Google Ads'],
    build: [
      'Designed and built a fast, mobile-first business website tailored to local service inquiries in Riyadh.',
      'Deployed on Cloudflare with SSL encryption, global CDN caching, and DDoS protection.',
      'Planned and managed Google Ads search campaigns to drive high-intent customer calls and leads.',
    ],
    features: [
      'Mobile-first service business website',
      'Cloudflare hosting, SSL, and global CDN',
      'DDoS protection',
      'Targeted Google Ads search campaigns',
    ],
    metrics: [],
    liveUrl: 'https://ehtishamwatertanker.com',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'bilal-water-tanker',
    title: 'BilalWaterTanker',
    year: 'LIVE',
    genre: 'Web Development • Cloudflare • Paid Search',
    client: 'Riyadh, Saudi Arabia',
    logline:
      'Fast, responsive HTML/CSS/JS website secured on Cloudflare and supported by Google Ads.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Cloudflare', 'Google Ads'],
    build: [
      'Engineered a clean, responsive website using semantic HTML, modern CSS, and vanilla JavaScript.',
      'Configured live Cloudflare hosting with SSL and performance optimizations for fast mobile loading.',
      'Executed targeted Google Ads campaigns to capture local commercial and residential leads.',
    ],
    features: [
      'Semantic HTML, modern CSS, and JavaScript',
      'Responsive, fast-loading experience',
      'Cloudflare hosting and SSL',
      'Targeted local paid search',
    ],
    metrics: [],
    liveUrl: 'https://bilalwatertanker.com',
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'alwaysly-customer-care',
    title: 'Alwaysly Customer Care',
    year: 'LIVE',
    genre: 'Corporate Web • UI/UX Engineering • Netlify',
    client: 'Alwaysly Customer Care Limited',
    logline:
      'Corporate site presenting Alwaysly’s omnichannel customer experience services and workflows.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Responsive UI', 'Netlify'],
    build: [
      'Built a modern corporate presence detailing Alwaysly’s mission, five-step client onboarding model, and support channels.',
      'Presented Inbound, Outbound, Live Chat, and Email/Ticket support services in clear customer journeys.',
      'Designed responsive layouts and conversion funnels, then deployed on Netlify.',
    ],
    features: [
      'Company mission and brand story',
      'Five-step client onboarding model',
      'Inbound, Outbound, Live Chat, and Email/Ticket support',
      'Responsive conversion-focused layout',
    ],
    metrics: [],
    liveUrl: 'https://alwaysly.netlify.app',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'web-frontend',
    title: 'Web & Frontend',
    subtitle: 'Interfaces built for speed and conversion',
    skills: [
      { name: 'React.js', mono: 'Re' },
      { name: 'TypeScript', mono: 'Ts' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'HTML5 / CSS3', mono: 'H/C' },
      { name: 'Vite', mono: 'Vi' },
      { name: 'GSAP', mono: 'Gs' },
    ],
  },
  {
    id: 'backend-data',
    title: 'Backend & Databases',
    subtitle: 'APIs, application logic, and data',
    skills: [
      { name: 'Python', mono: 'Py' },
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'Redis', mono: 'Rd' },
    ],
  },
  {
    id: 'cloud-hosting',
    title: 'Cloud & Hosting',
    subtitle: 'Cloud infrastructure and edge delivery',
    skills: [
      { name: 'AWS', mono: 'Aw' },
      { name: 'Microsoft Azure', mono: 'Az' },
      { name: 'Cloudflare', mono: 'Cf' },
      { name: 'Netlify', mono: 'Ne' },
      { name: 'Linux', mono: 'Lx' },
      { name: 'Nginx', mono: 'Ng' },
    ],
  },
  {
    id: 'devops-security',
    title: 'DevOps & Security',
    subtitle: 'Reliable, automated delivery',
    skills: [
      { name: 'Docker', mono: 'Dk' },
      { name: 'Kubernetes', mono: 'Ku' },
      { name: 'Terraform', mono: 'Tf' },
      { name: 'GitHub Actions', mono: 'GA' },
      { name: 'Azure DevOps', mono: 'Az' },
      { name: 'SSL / TLS', mono: 'TLS' },
    ],
  },
  {
    id: 'observability-growth',
    title: 'Observability & Growth',
    subtitle: 'Monitor systems and grow qualified traffic',
    skills: [
      { name: 'Prometheus', mono: 'Pr' },
      { name: 'Grafana', mono: 'Gr' },
      { name: 'Google Ads', mono: 'Ads' },
      { name: 'Performance SEO', mono: 'SEO' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  React: ['Responsive client web platforms'],
  'React.js': ['Responsive client web platforms'],
  TypeScript: ['Full-stack engineering'],
  JavaScript: ['BilalWaterTanker', 'Alwaysly Customer Care'],
  'HTML5 / CSS3': ['BilalWaterTanker', 'Alwaysly Customer Care'],
  Vite: ['Modern frontend delivery'],
  GSAP: ['Interactive web experiences'],
  Python: ['Backend API engineering'],
  FastAPI: ['Backend API engineering'],
  'Node.js': ['Backend API engineering'],
  'Express.js': ['Backend API engineering'],
  PostgreSQL: ['Backend data platforms'],
  Redis: ['Backend data platforms'],
  AWS: ['Cloud infrastructure'],
  'Microsoft Azure': ['Cloud infrastructure'],
  Cloudflare: ['EhtishamWaterTanker', 'BilalWaterTanker'],
  Netlify: ['Alwaysly Customer Care'],
  Linux: ['Cloud and server operations'],
  Nginx: ['Cloud and server operations'],
  Docker: ['Containerized delivery'],
  Kubernetes: ['Containerized delivery'],
  Terraform: ['Infrastructure as code'],
  'GitHub Actions': ['Automated CI/CD'],
  'Azure DevOps': ['Automated CI/CD'],
  'SSL / TLS': ['Secure website delivery'],
  Prometheus: ['Infrastructure monitoring'],
  Grafana: ['Infrastructure monitoring'],
  'Google Ads': ['Client lead generation'],
  'Performance SEO': ['Digital growth'],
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

const deliveryStages = [
  {
    title: 'Discovery & Strategy',
    description: 'Scope business goals, audience intent, and the right technical architecture.',
    tags: ['Goals', 'Audience', 'Architecture'],
    palette: crimson,
  },
  {
    title: 'Design & Full-Stack Build',
    description: 'Craft responsive, high-converting web interfaces and dependable APIs.',
    tags: ['UI/UX', 'Frontend', 'APIs'],
    palette: amber,
  },
  {
    title: 'Cloud, CDN & SSL',
    description: 'Launch on Cloudflare, AWS, or Azure with secure, automated CI/CD.',
    tags: ['Cloud', 'CDN', 'SSL'],
    palette: ocean,
  },
  {
    title: 'Monitoring & Security',
    description: 'Harden infrastructure with TLS, container security, and live alerts.',
    tags: ['Security', 'Monitoring', 'Alerts'],
    palette: violet,
  },
  {
    title: 'Traffic & Lead Scaling',
    description: 'Use data-driven Google Ads to bring in qualified leads and customers.',
    tags: ['Google Ads', 'Analytics', 'Growth'],
    palette: jade,
  },
];

export const seasons: Season[] = deliveryStages.map((stage, index) => ({
  number: index + 1,
  title: stage.title,
  period: 'Our delivery process',
  synopsis: stage.description,
  episodes: [
    {
      code: `S${String(index + 1).padStart(2, '0')} E01`,
      title: stage.title,
      description: stage.description,
      tags: stage.tags,
      runtime: `Stage ${index + 1} of 5`,
      palette: stage.palette,
    },
  ],
}));

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = deliveryStages.map((stage, index) => ({
  kicker: `Process · ${String(index + 1).padStart(2, '0')}`,
  title: stage.title,
  lines: [stage.description],
  chips: stage.tags,
}));

export type SectionId = 'about' | 'journey' | 'originals' | 'skills';

export const sectionOrder: SectionId[] = ['about', 'journey', 'originals', 'skills'];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'Co-Founders', card: 'Meet the Founders', meta: 'Full-stack engineering • Cloud & DevOps', palette: violet },
  journey: { nav: 'Our Process', card: 'How We Work', meta: '5 delivery stages', palette: amber },
  originals: { nav: 'Client Work', card: 'Featured Work', meta: `${projects.length} live client projects`, palette: crimson },
  skills: { nav: 'Capabilities', card: 'What We Do', meta: `${skillCategories.length} service capabilities`, palette: ocean },
};

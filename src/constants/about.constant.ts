import type { CuriosityHorizon, PathStage, ResumeEntry } from '@/types';

export const EDUCATION_ENTRIES: ResumeEntry[] = [
  {
    title: 'Advanced Certification, Applied Quantum Computing and AI',
    organization: 'Indian Institute of Technology, Delhi',
    from: 'Oct 2026',
    to: 'Apr 2027',
  },
  {
    title: 'Bachelor of Technology - BTech, Computer Science & Engineering',
    organization: 'Indian Institute of Information Technology, Nagpur',
    from: 'Jul 2021',
    to: 'Jul 2025',
  },
];

export const EXPERIENCE_ENTRIES: ResumeEntry[] = [
  {
    title: 'SWE (L3)',
    organization: 'Joveo',
    employmentType: 'Full-time',
    location: 'Bengaluru, Karnataka, India · Remote',
    from: 'Jul 2026',
    to: 'Present',
    highlights: [
      'Helped scale AI interview, scheduling, and screening features from 6 to 79 across 6 distinct ATS platforms.',
      'Supported PostgreSQL/Kafka syncs across 111K+ applications and 19.4K+ jobs with 98.5% run completion.',
      'Migrated 22 customer accounts from Java to Node.js across 4 ATS platforms using validated, phased cutovers.',
      'Designed and built 7 ATS integrations in Node.js/TypeScript leveraging SOAP, REST APIs, OAuth, and webhooks.',
      'Built an idempotent PostgreSQL write-request queue featuring status tracking and asynchronous follow-up syncs.',
      'Streamed large Workday reports in time slices via async generators, persisting data incrementally to storage.',
      'Added per-customer AWS Batch queue routing through NAT gateways to support IP-whitelisted vendor APIs.',
      'Extended existing Java/Spring Boot services to deliver ATS data to multiple CRM sources in batch and real time.',
    ],
  },
  {
    title: 'Backend Intern',
    organization: 'Joveo',
    employmentType: 'Internship',
    location: 'Bengaluru, Karnataka, India · Remote',
    from: 'Dec 2025',
    to: 'Jul 2026',
    highlights: [
      'Extended Java/Spring Boot ATS monorepo via JSONata configurations to overcome upstream data retrieval limitations.',
      'Integrated Greenhouse, Ashby, Avionte, Bullhorn, Cornerstone, and SAP via REST APIs and JSONata configs.',
      'Developed on-demand retrieval APIs and custom data models for Workday and SmartRecruiters integrations.',
      'Extended cross-team API service for application/talent write-backs, ATS stage updates, and data synchronization.',
      'Enhanced JSONata-driven data-fetching microservice and shared utility library for reusable cross-service ATS logic.',
      'Improved centralized logging and alerting in shared libraries for monitoring, incident detection, and on-call response.',
    ],
  },
  {
    title: 'SWE Intern',
    organization: 'SMS DATATECH CORPORATION',
    employmentType: 'Internship',
    location: 'Tokyo, Japan · On-site',
    from: 'Jan 2025',
    to: 'Jun 2025',
    highlights: [
      'Developed AI-powered OCR for extracting targeted data from Japanese-language PDFs with customized processing.',
      'Built Kafka-Python producer/consumer pipelines, reducing data processing time from 40+ minutes to 5 minutes.',
      'Improved dashboard performance through code refactoring and query tuning, achieving 3-5x faster data retrieval.',
      'Led end-to-end development of client dashboards, analytics, REST APIs, and data models for workflows.',
      'Engineered a server health monitoring dashboard with real-time backend API integration for operational visibility.',
      'Automated scheduled web extraction via Django and Scrapy crawlers for reliable client-specific datasets.',
    ],
  },
];

export const PATH_STAGES: PathStage[] = [
  {
    index: '01',
    title: 'Computer Science & Engineering',
    phase: 'Foundations',
    note: 'Algorithms, systems architecture, and building strong computational fundamentals.',
    coords: { x: 48, y: 56 },
  },
  {
    index: '02',
    title: 'Full-Stack Web Development',
    phase: 'Systems',
    note: 'Designing interactive interfaces, clean APIs, and responsive client-server workflows.',
    coords: { x: 132, y: 49 },
  },
  {
    index: '03',
    title: 'DevOps & Infrastructure Fundamentals',
    phase: 'Runtime',
    note: 'Linux tooling, containers, automated testing, and reproducible deployments.',
    coords: { x: 216, y: 43 },
  },
  {
    index: '04',
    title: 'Artificial Intelligence & Machine Learning',
    phase: 'Learning',
    note: 'Statistical modeling, optimization dynamics, and generalization from data.',
    coords: { x: 300, y: 36 },
  },
  {
    index: '05',
    title: 'Deep Learning & Computer Vision',
    phase: 'Perception',
    note: 'Gradient flow, neural architectures, and extracting structure from visual signals.',
    coords: { x: 384, y: 29 },
  },
  {
    index: '06',
    title: 'Large Language Models & AI Agents',
    phase: 'Reasoning',
    note: 'Tool-augmented workflows, memory organization, and structured reasoning traces.',
    coords: { x: 468, y: 22 },
  },
  {
    index: '07',
    title: 'Applied Quantum Computing & AI (Currently Learning)',
    phase: 'Active',
    note: 'Connecting linear algebra and neural intuition with quantum circuits and statevectors.',
    coords: { x: 552, y: 16 },
  },
];

export const CURIOSITY_HORIZONS: CuriosityHorizon[] = [
  {
    index: '01',
    title: 'Cognitive & Computational Neuroscience',
    note: 'Exploring how biological circuits encode predictions and learn with remarkable efficiency.',
    diagramColor: 'var(--wave-violet)',
    coords: { x: 48, y: 42 },
  },
  {
    index: '02',
    title: 'Physics-Based AI',
    note: 'Embedding conservation laws and differential geometry into neural world models.',
    diagramColor: 'var(--wave-gold)',
    coords: { x: 112, y: 28 },
  },
  {
    index: '03',
    title: 'Robotics & Embodied Intelligence',
    note: 'Closing the loop between state estimation, motion planning, and physical control.',
    diagramColor: 'var(--wave-lime)',
    coords: { x: 184, y: 54 },
  },
  {
    index: '04',
    title: 'Vision-Language-Action Models',
    note: 'Turning multimodal perception and semantic reasoning into continuous robot actions.',
    diagramColor: 'var(--wave-lime)',
    coords: { x: 248, y: 34 },
  },
  {
    index: '05',
    title: 'Quantum Algorithms & Hardware',
    note: 'Studying amplitude interference, circuit expressivity, and noise-resilient qubits.',
    diagramColor: 'var(--wave-rose)',
    coords: { x: 312, y: 58 },
  },
  {
    index: '06',
    title: 'Quantum Cryptography',
    note: 'Understanding information-theoretic security built on entanglement and measurement.',
    diagramColor: 'var(--wave-rose)',
    coords: { x: 368, y: 30 },
  },
  {
    index: '07',
    title: 'Quantum Mechanics',
    note: 'Building intuition for unitary evolution, Hilbert spaces, and operator algebra.',
    diagramColor: 'var(--wave-gold)',
    coords: { x: 430, y: 52 },
  },
  {
    index: '08',
    title: 'Computational Astrophysics',
    note: 'Simulating N-body dynamics and numerical integrators across cosmic scales.',
    diagramColor: 'var(--wave-orange)',
    coords: { x: 492, y: 26 },
  },
  {
    index: '09',
    title: 'Space Exploration & Rocketry',
    note: 'Exploring orbital transfers, Δv budgets, and autonomous spacecraft guidance.',
    diagramColor: 'var(--wave-orange)',
    coords: { x: 552, y: 46 },
  },
];

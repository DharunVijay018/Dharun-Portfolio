export interface AssetSpec {
  path: string;
  filename: string;
  alt: string;
  caption: string;
  recommendedSize: string;
  aspectRatio: string;
  fit?: 'cover' | 'contain';
  objectPosition?: string;
  maxWidthPx?: number;
}

export type SkillLevelTag =
  | 'Foundational'
  | 'Learning'
  | 'Academic Fundamentals'
  | 'Tooling & Workflow'
  | 'Used in Project';

export interface SkillItem {
  name: string;
  detail: string;
  tag: SkillLevelTag;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface CapabilityGroup {
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  classification: string;
  priorityBadge: string;
  statusLabel: string;
  summary: string;
  overview: string;
  verifiedFeatures: string[];
  capabilityGroups?: CapabilityGroup[];
  techStack: string[];
  isPrivate: boolean;
  isInDevelopment?: boolean;
  securityNote?: string;
  demoUrl: string | null;
  repoUrl: string | null;
  coverAsset?: AssetSpec;
  galleryAssets: AssetSpec[];
}

export const SITE_CONFIG = {
  brandTitle: 'Dharun Vijay M | Software Developer Portfolio',
  domainPlaceholder: '[INSERT CONFIRMED CUSTOM DOMAIN]',
  lastUpdated: 'December 2026',
} as const;

export const PROFILE_DATA = {
  name: 'Dharun Vijay M',
  displayName: 'DHARUN VIJAY',
  shortMonogram: 'DV',
  designation: 'Computer Science & Engineering · Software Developer',
  headline: 'Building software through curiosity, experimentation and execution.',
  heroIntro:
    "I'm a 2nd-year Computer Science and Engineering student at Sri Sairam Engineering College, Chennai, building practical web applications and desktop systems.",
  aboutParagraphs: [
    'I am Dharun Vijay M, a 2nd-year Computer Science and Engineering student at Sri Sairam Engineering College, Chennai, focused on programming, software development, and building independent projects from the ground up.',
    'Alongside academic coursework in Python, C, Data Structures, and Database Management Systems, I build full-stack web applications and local Windows automation tools to strengthen real engineering fundamentals.',
  ],
  education: {
    name: 'Dharun Vijay M',
    currentYear: '2nd Year',
    department: 'Computer Science and Engineering',
    college: 'Sri Sairam Engineering College, Chennai',
    degree: 'Bachelor of Engineering (B.E.)',
  },
  contact: {
    email: 'dharunvijay1618@gmail.com',
    phone: '+91 9976719509',
    phoneHref: 'tel:+919976719509',
    githubUrl: 'https://github.com/DharunVijay018',
    githubHandle: 'DharunVijay018',
    linkedinUrl: 'https://linkedin.com/in/dharun-vijay-m-6056a937a',
    linkedinLabel: 'dharun-vijay-m',
  },
  heroTurntableCutoutAsset: {
    path: '/assets/profile/dharun-hero-turntable-cutout.png',
    filename: 'dharun-hero-turntable-cutout.png',
    alt: 'Studio portrait of Dharun Vijay M standing on a circular vinyl turntable platform',
    caption: 'Dharun Vijay M — Studio Turntable Portrait',
    recommendedSize: '823 × 1024 px',
    aspectRatio: '823 / 1024',
    fit: 'contain',
    objectPosition: '50% 50%',
  } satisfies AssetSpec,
  heroCutoutAsset: {
    path: '/assets/profile/dharun-3d-hero-cutout.png',
    filename: 'dharun-3d-hero-cutout.png',
    alt: '3D illustrated avatar of Dharun Vijay M in a grey suit and striped tie',
    caption: 'Dharun Vijay M — 3D Illustrated Avatar',
    recommendedSize: '433 × 1003 px',
    aspectRatio: '433 / 1003',
    fit: 'contain',
    objectPosition: '50% 50%',
  } satisfies AssetSpec,
  heroLoopVideoPath: '/assets/branding/hero-loop.mp4',
} as const;

export interface LearningEntry {
  id: string;
  tag: string;
  title: string;
  detail: string;
  highlights: string[];
}

export const LEARNINGS_DATA: LearningEntry[] = [
  {
    id: 'frontend-foundations',
    tag: 'FRONTEND & UI CRAFT',
    title: 'Semantic HTML to Interactive TypeScript Apps',
    detail:
      'Progressed from structuring clean semantic HTML and CSS layouts into building component-driven React, TypeScript, and Tailwind CSS applications with smooth motion and responsive precision.',
    highlights: ['Semantic HTML5', 'React & TypeScript', 'Tailwind CSS', 'Motion Architecture'],
  },
  {
    id: 'cs-core',
    tag: 'ACADEMIC FUNDAMENTALS',
    title: 'Algorithms, C Programming & Relational Data',
    detail:
      'Coursework at Sri Sairam Engineering College in Data Structures, C, Python, and Database Management Systems forms the foundation behind every system design choice I make.',
    highlights: ['C & Python', 'Data Structures', 'Database Management Systems', 'REST Architecture'],
  },
  {
    id: 'systems-execution',
    tag: 'PRACTICAL ENGINEERING',
    title: 'Full-Stack Persistence & Local Windows Systems',
    detail:
      'Applied FastAPI, Flask, Supabase, SQLite, PostgreSQL, and local speech/automation bridges while shipping independent projects like TT Academy Manager, FutureMe Vault, and J.A.R.V.I.S.',
    highlights: ['FastAPI & Flask', 'Supabase & PostgreSQL', 'SQLite & Persistence', 'Windows Automation'],
  },
];

export const TABLE_TENNIS_DATA = {
  label: 'TABLE TENNIS',
  headline: 'Focus Built Through Sport',
  statement: 'National-level table tennis player with 10 years of experience.',
  actionAsset: {
    path: '/assets/table-tennis/dharun-table-tennis-action.jpg',
    filename: 'dharun-table-tennis-action.jpg',
    alt: 'Dharun Vijay M playing competitive table tennis at the table',
    caption: 'Dharun Vijay M — National-Level Table Tennis',
    recommendedSize: '1024 × 918 px',
    aspectRatio: '1024 / 918',
    fit: 'contain',
    objectPosition: '50% 50%',
  } satisfies AssetSpec,
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages used for problem-solving, coursework, and project implementation.',
    items: [
      {
        name: 'Python',
        detail: 'Foundational knowledge and practical project experience.',
        tag: 'Foundational',
      },
      {
        name: 'C',
        detail: 'Academic programming fundamentals and structured problem-solving.',
        tag: 'Academic Fundamentals',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Building foundational web structure while actively expanding UI engineering skills.',
    items: [
      {
        name: 'HTML',
        detail: 'Currently learning semantic markup and developing frontend skills.',
        tag: 'Learning',
      },
    ],
  },
  {
    id: 'cs-fundamentals',
    title: 'Computer Science Fundamentals',
    description: 'Core undergraduate theoretical and systems coursework.',
    items: [
      {
        name: 'Database Management Systems',
        detail: 'Academic fundamentals in relational data modeling and querying.',
        tag: 'Academic Fundamentals',
      },
      {
        name: 'Data Structures',
        detail: 'Academic fundamentals in organizing and manipulating data.',
        tag: 'Academic Fundamentals',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    description: 'Daily workflow tools used to write, version, and manage independent projects.',
    items: [
      {
        name: 'Git & GitHub',
        detail: 'Basic practical project version control and repository workflow.',
        tag: 'Tooling & Workflow',
      },
      {
        name: 'VS Code',
        detail: 'Primary code editor for coursework and independent development.',
        tag: 'Tooling & Workflow',
      },
      {
        name: 'Antigravity',
        detail: 'Development environment used for project building and iteration.',
        tag: 'Tooling & Workflow',
      },
    ],
  },
  {
    id: 'integrations',
    title: 'Practical Integrations (J.A.R.V.I.S.)',
    description:
      'APIs, local storage, voice pipelines, and desktop capabilities integrated in personal project work.',
    items: [
      {
        name: 'Python',
        detail: 'Core backend orchestration for assistant modules.',
        tag: 'Used in Project',
      },
      {
        name: 'SQLite',
        detail: 'Local structured memory persistence.',
        tag: 'Used in Project',
      },
      {
        name: 'Groq API',
        detail: 'Conversational intelligence integration.',
        tag: 'Used in Project',
      },
      {
        name: 'Speech-to-Text',
        detail: 'Voice input recognition pipeline.',
        tag: 'Used in Project',
      },
      {
        name: 'Text-to-Speech (Fish Audio)',
        detail: 'Spoken response synthesis integration.',
        tag: 'Used in Project',
      },
      {
        name: 'Windows Automation',
        detail: 'Permission-controlled desktop task execution.',
        tag: 'Used in Project',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tt-academy-manager',
    title: 'TT Academy Manager',
    classification: 'Full-Stack Web Platform',
    priorityBadge: 'Live · Primary Demonstration',
    statusLabel: 'Live',
    summary: 'A full-stack table tennis academy management platform.',
    overview:
      'Designed as my primary live web demonstration, TT Academy Manager provides a centralized platform for managing academy players, daily attendance analytics, fee payments, expenses, club league fixtures, and academy-wide announcements.',
    verifiedFeatures: [
      'Admin registration and approval workflow',
      'Player management',
      'Attendance tracking and analytics',
      'Fee payments and expense tracking',
      'Club league fixtures and score updates',
      'Academy announcements and WhatsApp sharing',
    ],
    techStack: [
      'React',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
      'Axios',
      'Resend',
    ],
    isPrivate: false,
    demoUrl: 'https://ttacademymanager.vercel.app/',
    repoUrl: null,
    coverAsset: {
      path: '/assets/projects/tt-academy-manager/ttam-cover.png',
      filename: 'ttam-cover.png',
      alt: 'TT Academy Manager primary brand and platform cover graphic',
      caption: 'TT Academy Manager — Platform Cover',
      recommendedSize: '1728 × 2304 px',
      aspectRatio: '1728 / 2304',
      fit: 'contain',
    },
    galleryAssets: [
      {
        path: '/assets/projects/tt-academy-manager/ttam-dashboard.png',
        filename: 'ttam-dashboard.png',
        alt: 'TT Academy Manager main dashboard interface screenshot',
        caption: 'Admin Home Dashboard',
        recommendedSize: '1360 × 633 px',
        aspectRatio: '1360 / 633',
        fit: 'contain',
      },
      {
        path: '/assets/projects/tt-academy-manager/ttam-feature-01.png',
        filename: 'ttam-feature-01.png',
        alt: 'TT Academy Manager player records, finance, attendance, and league screens collage',
        caption: 'Players, Finance & Club League',
        recommendedSize: '1021 × 577 px',
        aspectRatio: '1021 / 577',
        fit: 'contain',
      },
      {
        path: '/assets/projects/tt-academy-manager/ttam-feature-02.png',
        filename: 'ttam-feature-02.png',
        alt: 'TT Academy Manager academy announcements and branding settings collage',
        caption: 'Announcements & Branding Control',
        recommendedSize: '604 × 592 px',
        aspectRatio: '604 / 592',
        fit: 'contain',
      },
    ],
  },
  {
    id: 'jarvis',
    title: 'J.A.R.V.I.S.',
    classification: 'Private Systems Showcase · Windows Desktop AI Assistant',
    priorityBadge: 'Private Local System',
    statusLabel: 'Local Windows Desktop',
    summary:
      'A personal Windows desktop AI assistant built with Python, local SQLite memory, voice interaction, browser/desktop automation, and a three-level permission system.',
    overview:
      'J.A.R.V.I.S. runs locally on Windows as a personal desktop assistant rather than a public web application. It pairs a three-panel HUD interface with a Groq-powered multi-step AI agent, offline wake-word detection, speech recognition and synthesis, Playwright browser automation, document authoring, and safety-gated Windows controls.',
    verifiedFeatures: [],
    capabilityGroups: [
      {
        category: 'AI and Architecture',
        items: [
          'Python-based local desktop application',
          'Three-panel HUD interface',
          'Groq-powered multi-step AI agent',
          'Tool execution and model routing',
          'Persistent SQLite memory',
        ],
      },
      {
        category: 'Voice Interaction',
        items: [
          'Offline wake-word detection using openwakeword',
          'Speech activity detection',
          'Groq Whisper speech recognition',
          'Fish Audio text-to-speech',
        ],
      },
      {
        category: 'Automation',
        items: [
          'Playwright browser automation',
          'Permission-controlled Windows desktop automation',
          'Document creation for Word, PDF, Excel and PowerPoint',
          'Task and reminder management',
        ],
      },
      {
        category: 'Safety',
        items: [
          'Three-level permission system',
          'Emergency stop',
          'Validated and restricted tool execution',
          'Protected file operations',
          'Local data storage and backup mechanisms',
        ],
      },
    ],
    techStack: [
      'Python',
      'SQLite',
      'Groq APIs',
      'Groq Whisper STT',
      'Fish Audio',
      'Playwright',
      'openwakeword',
      'Windows Automation',
    ],
    isPrivate: true,
    securityNote:
      'Private Project — Runs locally on Windows with no public web demo. Private source repository, credentials, local databases, backups, and configuration are excluded. Automated tests verify core software modules, while physical audio and hardware-dependent behavior depends on the local Windows environment.',
    demoUrl: null,
    repoUrl: null,
    coverAsset: {
      path: '/assets/projects/jarvis/jarvis-cover.png',
      filename: 'jarvis-cover.png',
      alt: 'J.A.R.V.I.S. personal assistant interface cover screenshot',
      caption: 'Primary Interface — J.A.R.V.I.S.',
      recommendedSize: '759 × 376 px',
      aspectRatio: '759 / 376',
      fit: 'contain',
    },
    galleryAssets: [
      {
        path: '/assets/projects/jarvis/jarvis-dashboard.png',
        filename: 'jarvis-dashboard.png',
        alt: 'J.A.R.V.I.S. three-panel HUD system overview and telemetry screenshot',
        caption: 'Three-Panel HUD Telemetry',
        recommendedSize: '1331 × 621 px',
        aspectRatio: '1331 / 621',
        fit: 'contain',
      },
      {
        path: '/assets/projects/jarvis/jarvis-voice-interface.png',
        filename: 'jarvis-voice-interface.png',
        alt: 'J.A.R.V.I.S. voice command and local wake-word interface screenshot',
        caption: 'Voice & Wake-Word Console',
        recommendedSize: '647 × 285 px',
        aspectRatio: '647 / 285',
        fit: 'contain',
      },
      {
        path: '/assets/projects/jarvis/jarvis-demo-thumbnail.png',
        filename: 'jarvis-demo-thumbnail.png',
        alt: 'J.A.R.V.I.S. system status, reminders, and mission task panels collage',
        caption: 'System Status & Task Panels',
        recommendedSize: '589 × 588 px',
        aspectRatio: '589 / 588',
        fit: 'contain',
      },
    ],
  },
  {
    id: 'futureme-vault',
    title: 'FutureMe Vault',
    classification: 'Digital Time-Capsule Application',
    priorityBadge: 'Live · Full-Stack App',
    statusLabel: 'Live',
    summary:
      'A digital time-capsule application for letters, goals, predictions and memories that unlock at scheduled future dates.',
    overview:
      'Connected to Supabase for authentication, database persistence, and media storage, FutureMe Vault allows users to create capsules with image attachments, monitor unlock countdowns, and enforce server-side pre-unlock content protection until the scheduled opening timestamp.',
    verifiedFeatures: [
      'Authentication',
      'Capsule creation',
      'Future unlock countdown',
      'Vault archive and capsule details',
      'Image attachments',
      'Scheduled capsule unlocking',
      'Server-side pre-unlock content protection',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    isPrivate: false,
    demoUrl: 'https://futureme-vault-seven.vercel.app/',
    repoUrl: null,
    coverAsset: {
      path: '/assets/projects/futureme-vault/futureme-cover.png',
      filename: 'futureme-cover.png',
      alt: 'FutureMe Vault cover graphic',
      caption: 'FutureMe Vault — Cover',
      recommendedSize: '607 × 400 px',
      aspectRatio: '607 / 400',
      fit: 'contain',
    },
    galleryAssets: [
      {
        path: '/assets/projects/futureme-vault/futureme-dashboard.png',
        filename: 'futureme-dashboard.png',
        alt: 'FutureMe Vault dashboard and landing view combined screenshot',
        caption: 'Sanctuary & Capsule Overview',
        recommendedSize: '1920 × 1080 px',
        aspectRatio: '16 / 9',
        fit: 'contain',
      },
      {
        path: '/assets/projects/futureme-vault/futureme-feature-01.png',
        filename: 'futureme-feature-01.png',
        alt: 'FutureMe Vault capsule creation and archives combined view',
        caption: 'Capsule Creation & Archives',
        recommendedSize: '612 × 621 px',
        aspectRatio: '612 / 621',
        fit: 'contain',
      },
    ],
  },
  {
    id: 'checkmate',
    title: 'CheckMate',
    classification: 'Recurring Checklist & Daily Routine Application',
    priorityBadge: 'Live · Early-Stage Project',
    statusLabel: 'Live',
    summary:
      'An early-stage recurring checklist and daily routine management application.',
    overview:
      'Built as an early-stage beginner project, CheckMate helps organize recurring checklists and stay consistent with daily routines using custom schedules, categories, streak tracking, and browser reminders.',
    verifiedFeatures: [
      'Daily, weekly, monthly and custom recurring tasks',
      'Checklist template management',
      'Categories and priorities',
      'Calendar view',
      'Streak tracking and statistics',
      'Guest mode',
      'Google authentication',
      'Browser and sound notifications',
      'Theme persistence',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Motion',
      'Firebase Authentication',
      'Cloud Firestore',
    ],
    isPrivate: false,
    demoUrl: 'https://checkmate-final.vercel.app/',
    repoUrl: null,
    coverAsset: {
      path: '/assets/projects/checkmate/checkmate-interface.png',
      filename: 'checkmate-interface.png',
      alt: 'CheckMate landing and daily checklist dashboard interface collage',
      caption: 'CheckMate — Interface Overview',
      recommendedSize: '1080 × 1080 px',
      aspectRatio: '1 / 1',
      fit: 'contain',
    },
    galleryAssets: [
      {
        path: '/assets/projects/checkmate/checkmate-feature-01.png',
        filename: 'checkmate-feature-01.png',
        alt: 'CheckMate calendar overview, recurring routines, and performance statistics collage',
        caption: 'Routines, Calendar & Streaks',
        recommendedSize: '1920 × 1080 px',
        aspectRatio: '16 / 9',
        fit: 'contain',
      },
      {
        path: '/assets/projects/checkmate/checkmate-cover.png',
        filename: 'checkmate-cover.png',
        alt: 'CheckMate application badge and calendar icon graphic',
        caption: 'CheckMate App Graphic',
        recommendedSize: '343 × 393 px',
        aspectRatio: '343 / 393',
        fit: 'contain',
        maxWidthPx: 343,
      },
    ],
  },
  {
    id: 'agripassport',
    title: 'Agripassport',
    classification: 'Currently in Development',
    priorityBadge: 'In Progress · Work in Progress',
    statusLabel: 'In Progress',
    summary: 'An ongoing website project currently in active development.',
    overview:
      'Agripassport is a website project I am currently working on. It has not been developed into a completed application yet; verified details, features, technology stack, screenshots, and links will be documented here once implemented.',
    verifiedFeatures: [],
    techStack: [],
    isPrivate: false,
    isInDevelopment: true,
    demoUrl: null,
    repoUrl: null,
    galleryAssets: [],
  },
];

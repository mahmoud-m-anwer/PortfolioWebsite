export type ProjectCategory = 'all' | 'dotnet' | 'web' | 'mobile-embedded';

export interface GalleryShot {
  src: string;
  caption: string;
  isRealCapture?: boolean;
}

export interface PortfolioProject {
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  coverImage: string;
  visualTypeLabel: string;
  isRealScreenshot: boolean;
  gallery: GalleryShot[];
  featured?: boolean;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  icon: 'server' | 'layout' | 'code' | 'cpu';
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  badgeCode: string;
  period: string;
  hoursOrGrade: string;
  modules: string[];
}

export const PROFILE_INFO = {
  fullName: 'Mahmoud Mohamed Anwer',
  role: 'Junior Software Developer',
  focus: '.NET (ASP.NET Core MVC, EF Core, SQL Server) & Angular',
  location: 'Giza, Egypt',
  university: 'New Cairo Technological University',
  faculty: 'Faculty of Industry & Energy Technology — ICT Program',
  email: 'mahmoud.m2022m@gmail.com',
  phone: '+20 100 577 3090',
  githubUrl: 'https://github.com/mahmoud-m-anwer',
  linkedinUrl: 'https://www.linkedin.com/in/mahmoud-mohamed-145816294',
  cvFile: 'Mahmoud_Mohamed_Anwer_CV.pdf',
  heroImage: 'images/hero-desk.jpg',
  summary:
    'Junior Software Developer and ICT engineering student trained across 200+ hours at ITI in .NET Web Development and the MEAN Stack. I build relational SQL Server web apps, Windows .NET 10 desktop tools, Angular SPAs, and hardware-integrated systems.',
  metrics: [
    { value: '200+', label: 'ITI Training Hours' },
    { value: '10', label: 'Public Repositories' },
    { value: '6', label: 'Verified Certificates' },
    { value: '.NET 10', label: '& Angular 20 Stack' }
  ],
  aboutParagraphs: [
    'I am an undergraduate ICT student at New Cairo Technological University combining academic foundations in algorithms, databases, operating systems, and embedded hardware with hands-on software engineering.',
    'Across intensive Information Technology Institute (ITI) tracks in Web Development using .NET (144 hrs) and MEAN Stack Development (60 hrs), I have delivered relational SQL Server & SQLite applications, Angular SPAs, Android apps, and microcontroller prototypes.',
    'I focus on turning complex workflows into clean, reliable software—combining solid architectural fundamentals with modern AI workflow automation.'
  ]
};

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects (9)' },
  { id: 'dotnet', label: '.NET & Desktop (5)' },
  { id: 'web', label: 'Web & Full-Stack (2)' },
  { id: 'mobile-embedded', label: 'Mobile & Embedded (2)' }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    title: 'Smart File Organizer',
    category: 'dotnet',
    categoryLabel: '.NET 10 WPF Desktop',
    summary:
      'Safety-first Windows desktop app that previews, classifies, organizes, and cleans files with read-only default mode, EN/AR UI, and SQLite undo history.',
    highlights: [
      'Hand-written WPF MVVM architecture with SQLite operation tracking',
      'Non-destructive preview workflow & Windows Recycle Bin safe cleanup'
    ],
    stack: ['C#', '.NET 10', 'WPF', 'MVVM', 'SQLite', 'EN/AR Localization'],
    repoUrl: 'https://github.com/mahmoud-m-anwer/SmartFileOrganizer',
    coverImage: 'images/projects/sfo-home.jpg',
    visualTypeLabel: 'Live App Screenshot',
    isRealScreenshot: true,
    featured: true,
    gallery: [
      { src: 'images/projects/sfo-home.jpg', caption: 'Smart File Organizer — Home Dashboard (Read-Only Safety Mode)', isRealCapture: true },
      { src: 'images/projects/sfo-organize.jpg', caption: 'Smart Organize — Rule-Based Preview & Approval Workflow', isRealCapture: true },
      { src: 'images/projects/sfo-cleanup.jpg', caption: 'Storage Cleanup — Safe Recycle Bin Inspection View', isRealCapture: true }
    ]
  },
  {
    title: 'CineVerse Movie Platform',
    category: 'web',
    categoryLabel: 'Angular 20 Web App',
    summary:
      'Responsive movie, series, anime & cartoon discovery SPA powered by the TMDB REST API with live search, category filtering, sorting, and favorites.',
    highlights: [
      'Reactive favorites state with RxJS BehaviorSubject & localStorage',
      'Safe content filtering, dynamic routing & embedded trailer details'
    ],
    stack: ['Angular 20', 'TypeScript', 'RxJS', 'TMDB API', 'Bootstrap'],
    repoUrl: 'https://github.com/mahmoud-m-anwer/CineVerse-website',
    coverImage: 'images/projects/cineverse-home.jpg',
    visualTypeLabel: 'Live App Screenshot',
    isRealScreenshot: true,
    featured: true,
    gallery: [
      { src: 'images/projects/cineverse-home.jpg', caption: 'CineVerse — Live Angular Home View with Real TMDB Movie & Anime Posters', isRealCapture: true },
      { src: 'images/projects/cineverse-movies.jpg', caption: 'CineVerse — Category & Rating Filter View (/movies)', isRealCapture: true }
    ]
  },
  {
    title: 'Safi — AI Audio Cleaner',
    category: 'dotnet',
    categoryLabel: '.NET 10 + AI Separation',
    summary:
      'Offline Windows desktop app separating background music from human speech in videos using local AI separation (Demucs) and FFmpeg stream processing.',
    highlights: [
      'GPU-accelerated local speech isolation & instant stream-copy mute mode',
      'Layered .NET 10 solution (Safi.Core, Safi.Infrastructure, Safi.App)'
    ],
    stack: ['.NET 10', 'WPF', 'C#', 'FFmpeg', 'AI Audio Engine'],
    repoUrl: 'https://github.com/mahmoud-m-anwer/Safi',
    coverImage: 'images/projects/safi-ar.jpg',
    visualTypeLabel: 'Live App Screenshot',
    isRealScreenshot: true,
    featured: true,
    gallery: [
      { src: 'images/projects/safi-ar.jpg', caption: 'Safi — Native Arabic RTL Desktop Interface (.NET 10 WPF)', isRealCapture: true },
      { src: 'images/projects/safi-en.jpg', caption: 'Safi — English LTR Interface & Quality Controls', isRealCapture: true }
    ]
  },
  {
    title: 'Clinic Management System',
    category: 'dotnet',
    categoryLabel: 'ASP.NET Core MVC',
    summary:
      'Relational clinic administration web app managing Departments, Doctors, Patients, and Treatments with Entity Framework Core and SQL Server.',
    highlights: [
      'EF Core 10 relational models, ForeignKeys & Data Annotations validation',
      'Full CRUD MVC Controllers & Bootstrap Razor Views'
    ],
    stack: ['C#', '.NET 10', 'ASP.NET Core MVC', 'EF Core', 'SQL Server', 'Bootstrap'],
    repoUrl: 'https://github.com/mahmoud-m-anwer/Clinic-Management-ASPNET-MVC',
    coverImage: 'images/projects/clinic-mvc.jpg',
    visualTypeLabel: 'UI Concept Preview',
    isRealScreenshot: false,
    featured: true,
    gallery: [
      { src: 'images/projects/clinic-mvc.jpg', caption: 'Clinic Management MVC — Departments, Doctors, Patients & Treatments Overview' }
    ]
  },
  {
    title: 'Employee & Project Management',
    category: 'dotnet',
    categoryLabel: 'C# & Entity Framework Core',
    summary:
      'Code-First EF Core & SQLite application modeling One-to-Many (Department–Employee) and Many-to-Many (Employee–Project) schemas with Migrations.',
    highlights: [
      'Fluent API composite keys (EmployeeProject) & relational delete guards',
      'Code-First Migrations with interactive console CRUD operations'
    ],
    stack: ['C#', '.NET 10', 'EF Core', 'SQLite', 'Code-First Migrations'],
    repoUrl: 'https://github.com/mahmoud-m-anwer/Employee-Project-Management-EF',
    coverImage: 'images/projects/employee-ef.jpg',
    visualTypeLabel: 'Schema & Code View',
    isRealScreenshot: false,
    featured: true,
    gallery: [
      { src: 'images/projects/employee-ef.jpg', caption: 'EF Core Code-First Schema (1:N & M:N) and AppDbContext Configuration' }
    ]
  },
  {
    title: 'NEXLINK (PhoneBridge)',
    category: 'dotnet',
    categoryLabel: '.NET 10 WPF + Android Kotlin',
    summary:
      'Local-first Android-to-Windows connectivity ecosystem with QR pairing, Mutual TLS 1.3 encryption, notifications, SMS, calls, and chunked file transfers.',
    highlights: [
      '.NET 10 WPF MVVM desktop client paired with Jetpack Compose Android app',
      'ECDSA P-256 certificate pinning, chunked TLS streaming & ADB/scrcpy studio'
    ],
    stack: ['.NET 10', 'WPF', 'Kotlin', 'Jetpack Compose', 'Mutual TLS 1.3', 'SQLite'],
    repoUrl: 'https://github.com/mahmoud-m-anwer/PhoneBridge',
    coverImage: 'images/projects/phonebridge.jpg',
    visualTypeLabel: 'System Showcase',
    isRealScreenshot: false,
    featured: true,
    gallery: [
      { src: 'images/projects/phonebridge.jpg', caption: 'NEXLINK PhoneBridge — Windows Desktop & Android Mutual TLS 1.3 Ecosystem' }
    ]
  },
  {
    title: 'Embedded Systems & IoT Suite',
    category: 'mobile-embedded',
    categoryLabel: 'PIC16F877A + Arduino',
    summary:
      'PIC16F877A optical RPM/RPS tachometer with PWM motor control & Proteus simulation alongside a Bluetooth 2WD Arduino Smart Car & Processing desktop GUI.',
    highlights: [
      'External interrupt pulse counting, 16x2 LCD & UART Bluetooth telemetry',
      'Physical 2WD Arduino Uno + L298N H-Bridge + HC-05 robotic chassis'
    ],
    stack: ['Embedded C', 'PIC16F877A', 'Arduino', 'Proteus', 'UART', 'PWM'],
    repoUrl: 'https://github.com/mahmoud-m-anwer/Embedded-Systems-IoT-Projects',
    coverImage: 'images/projects/emb-car-front.jpg',
    visualTypeLabel: 'Real Hardware Photos',
    isRealScreenshot: true,
    featured: true,
    gallery: [
      { src: 'images/projects/emb-car-front.jpg', caption: 'Bluetooth Arduino Smart Car — Physical 2WD Chassis (Arduino Uno + L298N + HC-05)', isRealCapture: true },
      { src: 'images/projects/emb-proteus.jpg', caption: 'PIC16F877A Optical RPM/RPS Tachometer & PWM Motor Controller — Proteus Circuit Schematic', isRealCapture: true },
      { src: 'images/projects/emb-motor.jpg', caption: 'Arduino DC Motor Speed Control Bench Prototype with 18650 Battery Pack', isRealCapture: true },
      { src: 'images/projects/emb-car-side.jpg', caption: 'Arduino Smart Car — Side Wiring & Motor Driver Assembly', isRealCapture: true }
    ]
  },
  {
    title: 'SkillAble Career Platform',
    category: 'web',
    categoryLabel: 'React + Python FastAPI',
    summary:
      'Collaborative inclusive career & course platform featuring Symbolic AI skill-matching, WCAG 2.1 accessibility tools, and bilingual RTL/LTR support.',
    highlights: [
      'React 19 + Tailwind frontend integrated with Python FastAPI services',
      'JWT + Argon2 auth, bilingual i18next & explainable job matching'
    ],
    stack: ['React 19', 'Tailwind CSS', 'Python', 'FastAPI', 'SQLAlchemy'],
    repoUrl: 'https://github.com/Ahmed-Adham03/skillable-app',
    coverImage: 'images/projects/skillable.jpg',
    visualTypeLabel: 'Platform Preview',
    isRealScreenshot: false,
    gallery: [
      { src: 'images/projects/skillable.jpg', caption: 'SkillAble — AI Career Matching & Modular Course Discovery Interface' }
    ]
  },
  {
    title: 'Encrypto — Cryptography App',
    category: 'mobile-embedded',
    categoryLabel: 'Android Java App',
    summary:
      'Native Android mobile application implementing classical Caesar, Vigenere, and Substitution ciphers with real-time encryption, decryption, and cipher breaking.',
    highlights: [
      'Dedicated encryption, decryption & brute-force cryptanalysis screens',
      'Native Java Android SDK 33 interface with Material Components'
    ],
    stack: ['Java', 'Android SDK', 'Material Design', 'Cryptography'],
    repoUrl: 'https://github.com/mahmoud-m-anwer/Encrypto-Android',
    coverImage: 'images/projects/encrypto.jpg',
    visualTypeLabel: 'Mobile Showcase',
    isRealScreenshot: false,
    gallery: [
      { src: 'images/projects/encrypto.jpg', caption: 'Encrypto — Android Mobile Cryptography Showcase' },
      { src: 'images/projects/encrypto-splash.jpg', caption: 'Encrypto — Original App Splash Identity Screen', isRealCapture: true }
    ]
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Backend & Databases',
    subtitle: 'Server-side architecture & persistence',
    icon: 'server',
    items: [
      'C#',
      '.NET 10',
      'ASP.NET Core MVC',
      'Entity Framework Core',
      'SQL Server',
      'SQLite',
      'Node.js',
      'Express.js',
      'PHP',
      'MySQL'
    ]
  },
  {
    title: 'Frontend & Desktop UI',
    subtitle: 'Responsive web & native Windows apps',
    icon: 'layout',
    items: ['Angular 20', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'RxJS', 'WPF (MVVM)']
  },
  {
    title: 'Languages & CS Core',
    subtitle: 'Foundational engineering & mobile',
    icon: 'code',
    items: [
      'Java (Android)',
      'Kotlin',
      'Python',
      'C / C++',
      'OOP',
      'Data Structures',
      'Algorithms',
      'Operating Systems',
      'Linux',
      'CCNA Networking'
    ]
  },
  {
    title: 'Embedded, AI & Tooling',
    subtitle: 'Hardware integration & modern workflows',
    icon: 'cpu',
    items: [
      'PIC16F877A',
      'Arduino',
      'Embedded C',
      'Proteus',
      'PWM & UART',
      'Generative AI & Workflow Automation',
      'Git & GitHub',
      'Visual Studio'
    ]
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Web Development using .NET',
    issuer: 'Information Technology Institute (ITI)',
    badgeCode: 'ITI',
    period: '30 Aug 2026 – 12 Oct 2026',
    hoursOrGrade: '144 Hours',
    modules: [
      'Database Fundamentals using SQL Server (24 hrs)',
      'C# Programming Fundamentals (42 hrs)',
      'Entity Framework (18 hrs)',
      'ASP.NET MVC (36 hrs)',
      'Generative AI, AI Agents & Workflow Automation (12 hrs)',
      'Freelancing Fundamentals (12 hrs)'
    ]
  },
  {
    title: 'MEAN Stack Development',
    issuer: 'Information Technology Institute (ITI)',
    badgeCode: 'ITI',
    period: '27 Aug 2025 – 10 Sep 2025',
    hoursOrGrade: '60 Hours',
    modules: ['Mongo Database (6 hrs)', 'Node.js (12 hrs)', 'Express.js (12 hrs)', 'Angular (30 hrs)']
  },
  {
    title: 'Front End Web Development',
    issuer: 'Salesian Institute Don Bosco',
    badgeCode: 'DB',
    period: '6 Sep 2023 – 24 Nov 2023',
    hoursOrGrade: '45 Hours · Very Good',
    modules: ['HTML5, CSS3, Responsive Layouts & Client-Side Web Development']
  },
  {
    title: 'Database Administration Fundamentals',
    issuer: 'Microsoft Technology Associate (MTA)',
    badgeCode: 'MS',
    period: 'April 8, 2021',
    hoursOrGrade: 'Certiport ID: Jhqk-FVpT',
    modules: ['Relational Database Design, Administration, Security & Storage']
  },
  {
    title: 'Database Programming with SQL',
    issuer: 'Oracle Academy',
    badgeCode: 'ORCL',
    period: 'March 20, 2021',
    hoursOrGrade: 'Final Exam Completion',
    modules: ['SQL Queries, Joins, Aggregations & Schema Manipulation']
  },
  {
    title: 'Java Foundations',
    issuer: 'Oracle Academy',
    badgeCode: 'ORCL',
    period: 'March 22, 2021',
    hoursOrGrade: 'Final Exam Completion',
    modules: ['Java Core Syntax, Control Flow & Object-Oriented Foundations']
  }
];

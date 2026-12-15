export type ProjectCategory = 'all' | 'dotnet' | 'web' | 'mobile-embedded';

export interface PortfolioProject {
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  featured?: boolean;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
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
  githubUrl: 'https://github.com/mahmoud20040',
  linkedinUrl: 'https://www.linkedin.com/in/mahmoud-mohamed-145816294',
  cvFile: 'Mahmoud_Mohamed_Anwer_CV.pdf',
  summary:
    'Junior Software Developer and ICT engineering student trained across 200+ hours at ITI in .NET Web Development and the MEAN Stack. Focused on clean backend architecture, full-stack web apps, and practical desktop/embedded solutions.',
  aboutParagraphs: [
    'I am an undergraduate ICT student at New Cairo Technological University combining academic foundations in algorithms, databases, operating systems, and embedded hardware with real-world software engineering.',
    'Across intensive Information Technology Institute (ITI) programs in Web Development using .NET (144 hrs) and MEAN Stack Development (60 hrs), I have built relational SQL Server & SQLite applications, Angular SPAs, Android utilities, and hardware-integrated systems.',
    'I enjoy turning messy problems into structured, reliable software—leveraging both traditional software engineering principles and modern AI workflow automation.'
  ]
};

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'dotnet', label: '.NET & Desktop' },
  { id: 'web', label: 'Web & Full-Stack' },
  { id: 'mobile-embedded', label: 'Mobile & Embedded' }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    title: 'Clinic Management System',
    category: 'dotnet',
    categoryLabel: '.NET / ASP.NET Core MVC',
    summary:
      'Relational clinic administration web app managing Departments, Doctors, Patients, and Treatments with SQL Server persistence.',
    highlights: [
      'Entity Framework Core 10 relational models & Data Annotations validation',
      'Full CRUD Controllers & Bootstrap Razor Views'
    ],
    stack: ['C#', '.NET 10', 'ASP.NET Core MVC', 'EF Core', 'SQL Server', 'Bootstrap'],
    repoUrl: 'https://github.com/mahmoud20040/Clinic-Management-ASPNET-MVC',
    featured: true
  },
  {
    title: 'Employee & Project Management',
    category: 'dotnet',
    categoryLabel: '.NET / Entity Framework Core',
    summary:
      'Code-First EF Core & SQLite application modeling One-to-Many and Many-to-Many enterprise workflows with Migrations.',
    highlights: [
      'Fluent API composite keys (EmployeeProject) & relational delete guards',
      'Code-First Migrations with clean interactive CRUD console workflows'
    ],
    stack: ['C#', '.NET 10', 'EF Core', 'SQLite', 'Code-First Migrations'],
    repoUrl: 'https://github.com/mahmoud20040/Employee-Project-Management-EF',
    featured: true
  },
  {
    title: 'NEXLINK (PhoneBridge)',
    category: 'dotnet',
    categoryLabel: '.NET 10 WPF + Android Kotlin',
    summary:
      'Local-first Android-to-Windows ecosystem supporting QR pairing, Mutual TLS 1.3 security, notifications, SMS, and high-speed file transfers.',
    highlights: [
      '.NET 10 WPF MVVM desktop client paired with Jetpack Compose Android app',
      'ECDSA P-256 pairing, chunked TLS streaming & ADB/scrcpy integration'
    ],
    stack: ['.NET 10', 'WPF', 'Kotlin', 'Jetpack Compose', 'Mutual TLS 1.3', 'SQLite'],
    repoUrl: 'https://github.com/mahmoud20040/PhoneBridge',
    featured: true
  },
  {
    title: 'Smart File Organizer',
    category: 'dotnet',
    categoryLabel: '.NET 10 Desktop App',
    summary:
      'Safety-first Windows file organization & cleanup desktop tool with read-only previews, EN/AR localization, and undo history.',
    highlights: [
      'Hand-written WPF MVVM architecture with SQLite operation tracking',
      'Non-destructive preview workflow & Recycle Bin safe cleanup'
    ],
    stack: ['C#', '.NET 10', 'WPF', 'MVVM', 'SQLite', 'Localization'],
    repoUrl: 'https://github.com/mahmoud20040/SmartFileOrganizer',
    featured: true
  },
  {
    title: 'Safi — AI Audio Cleaner',
    category: 'dotnet',
    categoryLabel: '.NET 10 + AI Separation',
    summary:
      'Windows desktop app separating background music from speech locally using Demucs/ONNX and FFmpeg with Arabic RTL & English UI.',
    highlights: [
      'Offline speech isolation & instant stream-copy mute mode',
      'Clean layered .NET 10 architecture (Core, Infrastructure, WPF App)'
    ],
    stack: ['.NET 10', 'WPF', 'FFmpeg', 'Python Engine', 'C#'],
    repoUrl: 'https://github.com/mahmoud20040/Safi'
  },
  {
    title: 'CineVerse Movie Platform',
    category: 'web',
    categoryLabel: 'Angular 20 Web App',
    summary:
      'Movie, series, anime & cartoon discovery SPA powered by the TMDB REST API with search, filtering, sorting, and favorites.',
    highlights: [
      'Reactive favorites state with RxJS BehaviorSubject & localStorage',
      'Safe content filtering, dynamic routing & detail trailer views'
    ],
    stack: ['Angular 20', 'TypeScript', 'RxJS', 'TMDB API', 'Bootstrap'],
    repoUrl: 'https://github.com/mahmoud20040/CineVerse-website',
    featured: true
  },
  {
    title: 'SkillAble Career Platform',
    category: 'web',
    categoryLabel: 'React + Python FastAPI',
    summary:
      'Collaborative AI-powered career empowerment & course aggregation platform helping learners explore structured training tracks.',
    highlights: [
      'Multi-page React frontend connected to Python FastAPI microservices',
      'Course browsing, filtering, localization & skill-matching workflows'
    ],
    stack: ['React', 'Tailwind CSS', 'Python', 'FastAPI'],
    repoUrl: 'https://github.com/Ahmed-Adham03/skillable-app'
  },
  {
    title: 'Encrypto — Cryptography App',
    category: 'mobile-embedded',
    categoryLabel: 'Android Java App',
    summary:
      'Native Android mobile application implementing Caesar, Vigenere, and Substitution ciphers with encryption, decryption, and cipher breaking.',
    highlights: [
      'Dedicated encryption, decryption & brute-force breaking screens',
      'Material Design mobile interface built in Java (Android SDK 33)'
    ],
    stack: ['Java', 'Android SDK', 'Material Design', 'XML'],
    repoUrl: 'https://github.com/mahmoud20040/Encrypto-Android',
    featured: true
  },
  {
    title: 'Embedded Systems & IoT Suite',
    category: 'mobile-embedded',
    categoryLabel: 'PIC16F877A + Arduino',
    summary:
      'PIC16F877A optical RPM/RPS tachometer with PWM & UART/LCD alongside a Bluetooth Arduino Smart Car & Processing desktop GUI.',
    highlights: [
      'Hardware interrupt pulse counting, Proteus schematic & 16x2 LCD UI',
      'HC-05 Bluetooth UART motor control with L298N H-Bridge prototype'
    ],
    stack: ['Embedded C', 'PIC16F877A', 'Arduino', 'Proteus', 'UART', 'PWM'],
    repoUrl: 'https://github.com/mahmoud20040/Embedded-Systems-IoT-Projects'
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Backend & Databases',
    subtitle: 'Server-side & relational persistence',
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
    title: 'Frontend Development',
    subtitle: 'Responsive & interactive web UIs',
    items: ['Angular 20', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'RxJS', 'React (Basics)']
  },
  {
    title: 'Languages & CS Core',
    subtitle: 'Foundational engineering & mobile',
    items: [
      'Java (Android)',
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
    items: [
      'PIC16F877A',
      'Arduino',
      'Embedded C',
      'PWM & UART',
      'Generative AI & Workflow Automation',
      'Git & GitHub',
      'Visual Studio',
      'VS Code'
    ]
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Web Development using .NET',
    issuer: 'Information Technology Institute (ITI)',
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
    period: '27 Aug 2025 – 10 Sep 2025',
    hoursOrGrade: '60 Hours',
    modules: ['Mongo Database (6 hrs)', 'Node.js (12 hrs)', 'Express.js (12 hrs)', 'Angular (30 hrs)']
  },
  {
    title: 'Front End Web Development',
    issuer: 'Salesian Institute Don Bosco',
    period: '6 Sep 2023 – 24 Nov 2023',
    hoursOrGrade: '45 Hours · Very Good',
    modules: ['HTML5, CSS3, Responsive Web Design, Client-Side Web Development']
  },
  {
    title: 'Database Administration Fundamentals',
    issuer: 'Microsoft Technology Associate (MTA)',
    period: 'April 8, 2021',
    hoursOrGrade: 'Certiport ID: Jhqk-FVpT',
    modules: ['Relational Database Concepts, Administration, Security & Storage']
  },
  {
    title: 'Database Programming with SQL',
    issuer: 'Oracle Academy',
    period: 'March 20, 2021',
    hoursOrGrade: 'Final Exam Completion',
    modules: ['SQL Queries, Joins, Aggregations & Schema Manipulation']
  },
  {
    title: 'Java Foundations',
    issuer: 'Oracle Academy',
    period: 'March 22, 2021',
    hoursOrGrade: 'Final Exam Completion',
    modules: ['Java Core Syntax, Control Flow & Object-Oriented Foundations']
  }
];

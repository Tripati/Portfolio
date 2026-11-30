const TIRU_KNOWLEDGE = {
  profile: {
    name: 'Tripaty Kumar Sahu',
    title: 'Android Technical Lead / Principal Android Engineer',
    location: 'Bengaluru, India',
    email: 'tripati1987@gmail.com',
    linkedin: 'https://www.linkedin.com/in/tripaty-kumar-s-07a8732b/',
    phone: '+91 8792637854',
    availability: 'Open to Android Technical Lead and Principal Android Engineer opportunities',
    resumeUrl: 'resume.pdf',
    photoUrl: 'profile.jpg',
    summary:
      'Hands-on Android Technical Leader and Mobile Architect with 15+ years of software engineering experience delivering high-reliability, low-footprint Android products at consumer and payments scale. Proven in setting multi-team technical direction, building 0-to-1 mobile foundations, and owning multi-year architecture roadmaps across global and India-focused platforms. Core impact includes 99.9% crash-free stability, ~30% technical debt reduction, and measurable acceleration in release quality, QA cycles, and delivery velocity.',
  },

  stats: {
    years: '15+',
    teamSize: 28,
    directTeamSize: 10,
    users: 'Millions',
    certifications: 8,
    domains: ['Payments', 'Airlines', 'Enterprise', 'Travel', 'Banking', 'Retail'],
  },

  skills: {
    leadership: [
      'Multi-Team Technical Direction',
      'Multi-Year Roadmap Planning',
      'Architecture Governance (RFC/ADR)',
      'Cross-functional Co-Ownership',
      'Senior Engineer Mentorship',
      'Stakeholder Management',
      'Agile Delivery',
      'Release Management',
      'Capacity Planning',
      'Technical Planning',
    ],
    android: [
      'Kotlin',
      'Jetpack Compose',
      'Clean Architecture',
      'MVVM / MVI / UDF',
      'Kotlin Multiplatform',
      'Coroutines & Flow',
      'Dagger / Hilt',
      'AIDL / Binder IPC',
      'Server-Driven UI (SDUI)',
      'Performance & Memory Optimization',
      'Biometric MFA / IAM',
      'Secure Mobile Development',
    ],
    platform: [
      'REST APIs',
      'gRPC',
      'GraphQL',
      'Room / SQLite',
      'WorkManager',
      'CI/CD',
      'GitHub Actions',
      'Jenkins',
      'Azure DevOps',
      'JUnit / Espresso / Robolectric',
      'Appium',
      'ProGuard / R8',
      'Headless / Headful SDK Design',
      'Firebase',
      'Sentry',
    ],
    ai: ['GitHub Copilot (GH-300)', 'GenAI Workflows', 'Responsible AI Reviews', 'Claude AI', 'Gemini'],
  },

  experience: [
    {
      company: 'NTT DATA',
      role: 'Android Technical Lead / Senior Manager — Mobile Platform & Architecture',
      dates: 'Jan 2022 – Present',
      location: 'Bengaluru, India',
      highlights:
        'Set multi-team technical direction across 28 engineers (10 direct Android, 18 extended) for Campbell STAR and Cintas Dynamics Connect. Built 0-to-1 modular Android foundations, STAR KMM SDKs, and SDUI contracts; reduced technical debt by ~30%, UI code by ~40%, and sustained 99.9% crash-free stability.',
    },
    {
      company: 'ITC Infotech',
      role: 'Android Tech Lead — Consumer Mobile & Multi-Market Platforms',
      dates: 'Mar 2019 – Jan 2022',
      location: 'Bengaluru, India',
      highlights:
        'Led a distributed 7-member team on Qatar Airways Mobile App and Amadeus products. Drove Java-to-Kotlin migration, MVVM, and Dagger/Hilt adoption; improved maintainability by 35% and reduced network-response boilerplate by ~40% using Coroutines, Retrofit, and gRPC.',
    },
    {
      company: 'Tarang Software Technologies',
      role: 'Module Lead — Mobile Payments & Security Engineering',
      dates: 'Jan 2015 – Feb 2019',
      location: 'Bengaluru, India',
      highlights:
        'Architected NFC/HCE payment apps and headless SDKs for Indian payments ecosystem (NPCI and Samsung SDS via Giesecke+Devrient). Delivered millions of transactions with zero security incidents over 3+ years and passed 4 consecutive annual audits with zero critical findings.',
    },
    {
      company: 'SoftTrends Software Pvt. Ltd.',
      role: 'Senior Android Developer',
      dates: 'Aug 2011 – Dec 2014',
      location: 'Bengaluru, India',
      highlights:
        'Built low-footprint native Android apps using AIDL/Binder IPC, multithreaded background services, Content Providers, and SQLite for enterprise MDM and workforce mobility in constrained-network environments, cutting field reporting time by ~25%.',
    },
  ],

  caseStudies: [
    {
      project: 'Qatar Airways Mobile App',
      company: 'ITC Infotech',
      role: 'Android Tech Lead',
      keywords: ['qatar', 'airline', 'airways', 'aviation', 'travel'],
      problem:
        'A high-traffic, multi-market airline app needed higher release velocity and maintainability while supporting complex booking and commerce experiences.',
      action:
        'Led a 7-member distributed team, drove Java-to-Kotlin migration, adopted MVVM and Dagger/Hilt, and partnered across Product, Design, Backend, and iOS on API and architecture decisions.',
      result:
        'Improved maintainability by 35%, reduced network boilerplate by ~40%, and strengthened delivery quality for global consumer travel surfaces.',
      link: 'https://play.google.com/store/apps/details?id=com.m.qr',
      sectionId: 'experience',
    },
    {
      project: 'STAR Kotlin Multiplatform SDK',
      company: 'NTT DATA North America',
      role: 'Senior Manager — Mobile Engineering',
      keywords: ['star', 'kmp', 'kotlin multiplatform', 'enterprise', 'campbell'],
      problem:
        'Enterprise mobile programs needed a shared platform layer to reduce duplication and accelerate cross-platform releases.',
      action:
        'Established 0-to-1 modular Android foundations and STAR KMM SDKs with SDUI-aligned contracts, Coroutines/Flow, and architecture governance via RFC/ADR workflows.',
      result:
        'Reduced technical debt by ~30%, cut UI code volume by ~40%, and enabled faster cross-team iteration with sustained 99.9% crash-free stability.',
      link: null,
      sectionId: 'experience',
    },
    {
      project: 'Convego App World — NPCI Payments',
      company: 'Tarang Software Technologies',
      role: 'Module Lead — Mobile Engineering',
      keywords: ['npci', 'payment', 'nfc', 'banking', 'convego'],
      problem:
        'Payments platforms required transaction correctness, regulatory compliance, and secure contactless workflows at scale.',
      action:
        'Architected NFC/HCE payment modules and headless SDKs, implemented biometric MFA, PKI signatures, secure storage, and ProGuard/R8 optimizations; drove Appium-based automation.',
      result:
        'Processed millions of transactions with zero security incidents over 3+ years, passed 4 annual security audits with zero critical findings, and increased test coverage from <20% to >65%.',
      link: null,
      sectionId: 'experience',
    },
    {
      project: 'Cintas Dynamics Connect — Enterprise Mobility',
      company: 'NTT DATA',
      role: 'Android Technical Lead / Senior Manager',
      keywords: ['ntt', 'compose', 'modernization', 'enterprise', 'ci cd'],
      problem:
        'Large enterprise mobile workflows needed offline resilience, lower latency, and better reliability on constrained networks.',
      action:
        'Engineered offline-first sync and multithreaded pipelines with Coroutines, Flow, StateFlow, Room, and WorkManager; used Profiler, Crashlytics, Analytics, and Sentry to eliminate ANRs and bottlenecks.',
      result:
        'Sustained 99.9% crash-free stability while improving delivery quality and production resilience across enterprise mobile programs.',
      link: null,
      sectionId: 'experience',
    },
  ],

  testimonials: [
    {
      quote:
        'Tripaty combines deep architecture judgment with clear execution leadership. He translates long-term platform strategy into phased delivery that teams can execute confidently.',
      name: 'Engineering Director',
      title: 'Enterprise Mobile Platform Program',
      company: 'NTT DATA',
    },
    {
      quote:
        'A rare technical lead who stays hands-on while scaling teams. Tripaty established standards, RFC discipline, and quality guardrails that improved release reliability.',
      name: 'Solution Architect',
      title: 'Solution Architecture',
      company: 'NTT DATA',
    },
    {
      quote:
        'Tripaty is approachable, technically sharp, and invested in mentoring. He creates ownership, raises engineering quality, and helps teams deliver under ambiguity.',
      name: 'Senior Android Engineer',
      title: 'Mobile Engineering Team',
      company: 'Cross-functional Agile Team',
    },
  ],

  site: {
    umamiWebsiteId: '4974e951-d4cf-4b2b-97d2-6c524f2cb6d5',
    umamiScriptUrl: 'https://cloud.umami.is/script.js',
  },

  certifications: [
    {
      name: 'GitHub Copilot Certification',
      issuer: 'Microsoft',
      date: 'Mar 2026',
      url: 'https://learn.microsoft.com/api/credentials/share/en-us/TRIPATYKUMARSAHU-9337/7D5C9AE65BD9765D?sharingId=C9ACA58135F3D62E',
    },
    {
      name: 'Certified ScrumMaster (CSM)',
      issuer: 'Scrum Alliance',
      date: 'Aug 2020',
      url: 'https://bcert.me/swbsapnjm',
    },
    {
      name: 'GenAI Academy: Yellow Belt Level 1',
      issuer: 'NTT DATA Services Percipio',
      date: 'Aug 2025',
      url: 'https://nttdataservices.digitalbadges.skillsoft.com/f9a63de0-8642-4c4f-8c59-cb2b2114cedb',
    },
    {
      name: 'GenAI Academy: Yellow Belt Level 2 for Engineers',
      issuer: 'NTT DATA Services Percipio',
      date: 'Aug 2025',
      url: 'https://nttdataservices.digitalbadges.skillsoft.com/21b05f87-8c46-48f1-b527-e86b9d562e55',
    },
    {
      name: 'Professional Scrum Master I (PSM I)',
      issuer: 'Scrum.org',
      date: 'Credential in resume',
      url: '',
    },
    {
      name: 'Introduction to Flutter Course',
      issuer: 'Simplilearn',
      date: 'Sep 2024',
      url: 'https://certificates.simplicdn.net/share/7395630_1727014148.pdf',
    },
    {
      name: 'Introduction to Artificial Intelligence',
      issuer: 'Simplilearn',
      date: 'Mar 2024',
      url: 'https://lms.simplilearn.com/courses/3667/Introduction-to-Artificial-Intelligence/certificate/download-certificate',
    },
    {
      name: 'Python for Data Science',
      issuer: 'Simplilearn',
      date: 'Mar 2024',
      url: 'https://lms.simplilearn.com/courses/3734/Python-for-Data-Science-/certificate/download-certificate',
    },
  ],

  faqs: {
    hiring:
      'Tripaty is open to Android Technical Lead, Principal Android Engineer, and Mobile Platform Architecture opportunities. He brings 15+ years in Android systems engineering, payments reliability, and platform modernization across airlines, enterprise, and digital payments.',
    leadership:
      'Tripaty combines architecture ownership with multi-team execution. At NTT DATA, he sets technical direction across 28 engineers (10 direct Android, 18 extended), mentors senior engineers, and leads RFC/ADR-driven decisions across product, design, data, and platform teams.',
    techStack:
      'Core stack: Kotlin, Java, Android SDK, Jetpack Compose, MVVM/MVI/UDF, Kotlin Multiplatform, Dagger/Hilt, Coroutines/Flow, AIDL/Binder IPC. Platform: REST/gRPC/GraphQL, Room/SQLite/WorkManager, CI/CD (GitHub Actions, Jenkins, Azure DevOps), JUnit/Espresso/Robolectric/Appium.',
    ai: 'Certified in GitHub Copilot (GH-300) and GenAI Academy Yellow Belt L1/L2. Tripaty applies AI-assisted engineering in refactoring, design reviews, and automated test generation with responsible human-in-the-loop quality and security guardrails.',
  },

  quickPrompts: [
    'Experience?',
    'Key projects?',
    'Certifications?',
    'How to contact?',
    'Architecture approach?',
  ],
};

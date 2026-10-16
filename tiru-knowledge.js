const TIRU_KNOWLEDGE = {
  profile: {
    name: 'Tripaty Kumar Sahu',
    title: 'Android Technical Architect (Mobile)',
    location: 'Bengaluru, Karnataka, India',
    email: 'tripati1987@gmail.com',
    linkedin: 'https://www.linkedin.com/in/tripaty-kumar-s-07a8732b/',
    phone: '+91-8792637854',
    availability: 'Open to Android Technical Architect Opportunities',
    resumeUrl: 'resume.pdf',
    photoUrl: 'profile.jpg',
    summary:
      'Mobile engineering professional with 15+ years building and modernizing enterprise and consumer mobile applications, with a strong focus on Android architecture, Kotlin, and engineering quality. Work spans architecture design, codebase modernization, Kotlin Multiplatform, secure mobile engineering, CI/CD, and mentoring teams of up to 10 engineers. Notable outcomes include Qatar Airways Java-to-Kotlin modernization for 10M+ users and the STAR Kotlin Multiplatform SDK (45% less code duplication, three-week faster cross-platform releases).',
  },

  stats: {
    years: '15+',
    teamSize: 10,
    users: '10M+',
    certifications: 7,
    domains: ['Airlines', 'Banking', 'Healthcare', 'Logistics', 'Retail', 'Enterprise'],
  },

  skills: {
    leadership: [
      'Mobile Architecture',
      'Architecture Reviews',
      'Technical Roadmaps',
      'Architecture Governance',
      'Mentoring',
      'Cross-functional Delivery',
      'Technical Planning',
      'Stakeholder Management',
      'Agile Delivery',
      'Release Management',
      'Capacity Planning',
    ],
    android: [
      'Kotlin',
      'Jetpack Compose',
      'Clean Architecture',
      'MVVM / MVI',
      'Kotlin Multiplatform',
      'Coroutines & Flow',
      'Dagger / Hilt',
      'Swift (cross-platform)',
      'Performance Optimization',
      'Biometric / IAM',
      'Secure Mobile Development',
    ],
    platform: [
      'REST APIs',
      'Room / SQLite',
      'CI/CD',
      'GitHub Actions',
      'Azure DevOps',
      'JUnit / Espresso',
      'Appium',
      'ProGuard',
      'Modular App Design',
      'Firebase',
    ],
    ai: ['GitHub Copilot', 'Claude AI', 'Gemini', 'GenAI Engineering'],
  },

  experience: [
    {
      company: 'NTT DATA North America',
      role: 'Senior Manager — Mobile Engineering',
      dates: 'Jul 2022 – Present',
      location: 'Bengaluru, Karnataka, India',
      highlights:
        'Lead mobile engineering across architecture, modernization, engineering quality, and team development. Architected STAR Kotlin Multiplatform SDK (45% less duplication, 3-week faster cross-platform releases). Improved deployment cycle time by 40% and build times by 30%. Mentored 10 mobile engineers; drove biometric authentication and IAM.',
    },
    {
      company: 'NTT DATA North America',
      role: 'Digital Engineering Lead Consultant',
      dates: 'Jan 2022 – Jun 2022',
      location: 'Bengaluru, Karnataka, India',
      highlights:
        'Led Android teams of up to 8 engineers on enterprise mobile solutions. Reduced crash rates by 30%, UI code complexity by 40% via Jetpack Compose migration, and improved deployment efficiency by 35% through CI/CD automation.',
    },
    {
      company: 'ITC Infotech',
      role: 'Lead Consultant — Mobile Development',
      dates: 'Mar 2019 – Jan 2022',
      location: 'Bengaluru, Karnataka, India',
      highlights:
        'Led Java-to-Kotlin and MVVM/MVI modernization for Qatar Airways (10M+ users). Designed Apple Sign-In integration, Jetpack components, and cross-functional delivery with 98% on-time sprint delivery and reported 50% crash-rate reduction.',
    },
    {
      company: 'Tarang Software Technologies',
      role: 'Module Lead — Mobile Engineering',
      dates: 'Jan 2018 – Mar 2019',
      location: 'Bengaluru, Karnataka, India',
      highlights:
        'Led secure NFC HCE payment and enterprise authentication modules. Biometric and MFA capabilities, ProGuard optimization, Material Design, and Appium/TestNG automation.',
    },
    {
      company: 'Tarang Software Technologies',
      role: 'Senior Software Engineer',
      dates: 'Jan 2015 – Dec 2017',
      location: 'Bangalore',
      highlights:
        'Android applications using SQLite, JSON, XML, web services, GPS, and TCP/IP socket connections.',
    },
    {
      company: 'Softtrends (India)',
      role: 'Software Engineer — Mobile Development',
      dates: 'Aug 2011 – Jan 2015',
      location: 'Bangalore',
      highlights:
        'Enterprise Android client-server apps for logistics, workforce mobility, healthcare scheduling, and CRM with Maps, GPS, push notifications, and backend integration.',
    },
  ],

  caseStudies: [
    {
      project: 'Qatar Airways Mobile App',
      company: 'ITC Infotech',
      role: 'Lead Consultant — Mobile Development',
      keywords: ['qatar', 'airline', 'airways', 'aviation', 'travel'],
      problem:
        'A large-scale airline app serving 10M+ global travelers ran on a legacy Java codebase with outdated architecture, limiting maintainability, performance, and release velocity.',
      action:
        'Contributed to Java-to-Kotlin modernization and MVVM/MVI architecture patterns, Jetpack components, and cross-functional delivery with Product, Design, Backend, and QA.',
      result:
        'Improved code maintainability by 40%, reduced latency by 35% and crash rates by 50%, and supported on-time delivery for an app used by more than 10 million travelers worldwide.',
      link: 'https://play.google.com/store/apps/details?id=com.m.qr',
      sectionId: 'experience',
    },
    {
      project: 'STAR Kotlin Multiplatform SDK',
      company: 'NTT DATA North America',
      role: 'Senior Manager — Mobile Engineering',
      keywords: ['star', 'kmp', 'kotlin multiplatform', 'enterprise', 'campbell'],
      problem:
        'Enterprise mobile programs needed shared business logic across Android and iOS while reducing duplication and accelerating cross-platform feature delivery.',
      action:
        'Architected and developed the STAR Kotlin Multiplatform SDK using Kotlin, Jetpack Compose, Swift, Coroutines, Flow, and Clean Architecture; established architecture governance and modular design with Hilt/Dagger.',
      result:
        'Reduced code duplication by 45%, shortened cross-platform feature release cycles by three weeks, and improved build times by 30% with reported deployment cycle time improvements of 40%.',
      link: null,
      sectionId: 'experience',
    },
    {
      project: 'Convego App World — NPCI Payments',
      company: 'Tarang Software Technologies',
      role: 'Module Lead — Mobile Engineering',
      keywords: ['npci', 'payment', 'nfc', 'banking', 'convego'],
      problem:
        'Banking clients needed a secure, enterprise-grade NFC Host Card Emulation payment platform on Android with rigorous security standards and extensive manual regression testing overhead.',
      action:
        'Developed secure NFC HCE payment functionality, biometric and MFA modules, Material Design standards, ProGuard optimization, and automated regression testing using Appium, TestNG, and ExtentReports.',
      result:
        'Delivered a production-ready enterprise payment platform for banking clients, significantly reduced manual testing effort, and strengthened application security through hardened mobile development practices.',
      link: null,
      sectionId: 'experience',
    },
    {
      project: 'NTT DATA — Enterprise Mobile Modernization',
      company: 'NTT DATA North America',
      role: 'Digital Engineering Lead Consultant',
      keywords: ['ntt', 'compose', 'modernization', 'enterprise', 'ci cd'],
      problem:
        'Enterprise Android applications suffered from elevated crash rates, complex legacy UI code, and slow release cycles limiting user adoption.',
      action:
        'Led teams of up to 8 engineers through architecture improvements, Jetpack Compose migration initiatives, and CI/CD automation with GitHub Actions and Azure DevOps.',
      result:
        'Reduced application crash rates by 30%, UI code complexity by 40%, improved deployment efficiency by 35%, and user adoption by 25%.',
      link: null,
      sectionId: 'experience',
    },
  ],

  testimonials: [
    {
      quote:
        'Tripaty combines strong technical judgment with genuine people leadership. He modernized our mobile architecture while mentoring engineers and keeping delivery predictable across releases.',
      name: 'Engineering Director',
      title: 'Enterprise Mobile Program',
      company: 'NTT DATA',
    },
    {
      quote:
        'A rare leader who stays hands-on with architecture while scaling teams. Tripaty established engineering standards that improved release quality and reduced production defects.',
      name: 'Solution Architect',
      title: 'Dynamics 365 Practice',
      company: 'NTT DATA',
    },
    {
      quote:
        'Tripaty is approachable, technically sharp, and invested in career growth. He creates an environment where engineers take ownership and deliver with confidence.',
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
      'Tripaty is open to Senior Android Engineer, Lead Android Engineer, Mobile Technical Architect, and Mobile Engineering Manager opportunities. He brings 15+ years of Android and mobile architecture experience, hands-on Kotlin and Jetpack Compose depth, and a track record across airlines, banking, healthcare, and enterprise programs.',
    leadership:
      'Tripaty combines architecture ownership with mentoring up to 10 mobile engineers — architecture reviews, pair programming, capacity planning, and engineering standards. At NTT DATA he leads mobile architecture, Kotlin Multiplatform SDK work, CI/CD governance, and cross-functional delivery.',
    techStack:
      'Core stack: Kotlin, Jetpack Compose, Clean Architecture, MVVM/MVI, Kotlin Multiplatform, Dagger/Hilt, Coroutines & Flow. Platform: CI/CD (GitHub Actions, Azure DevOps), Room/SQLite, biometric/IAM, JUnit/Espresso, Appium.',
    ai: 'Certified in GitHub Copilot and GenAI Academy (Yellow Belt L1 & L2). Tripaty champions AI-assisted development — using GitHub Copilot, Claude AI, and Gemini to improve developer productivity, code quality, and safe GenAI deployment in enterprise mobile programs.',
  },

  quickPrompts: [
    'Experience?',
    'Key projects?',
    'Certifications?',
    'How to contact?',
    'Architecture approach?',
  ],
};

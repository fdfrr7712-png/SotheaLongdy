export const en = {
  common: {
    skipToContent: 'Skip to main content',
    loading: 'Loading...',
    backToHome: 'Back to Home',
  },
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    skills: 'Skills',
    experience: 'Experience',
    contact: 'Contact',
    letsTalk: "Let's Talk",
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    switchLanguage: 'Switch language',
    switchToDark: 'Switch to dark mode',
    switchToLight: 'Switch to light mode',
    languageLabel: 'Language',
  },
  hero: {
    badge: 'Software Engineering & Web Architecture',
    greeting: "Hello, I'm",
    tagline:
      'I build modern, responsive, and user-friendly web applications with React, Tailwind CSS, and full-stack JavaScript technologies.',
    viewProjects: 'View Projects',
    downloadCv: 'Download CV',
    cvUnavailable:
      'CV download is not available yet. Please check back soon or contact me directly for my latest resume.',
  },
  about: {
    title: 'About',
    highlight: 'Me',
    subtitle: 'Personal background, skills, education, and professional journey.',
    heading: 'Who am I?',
    paragraphs: [
      "I'm SOTHEA LONGDY, an Information Technology student (Year 3) at the University of South-East Asia (USEA) and a Computer Teacher based in Cambodia, focused on building modern, responsive, and user-friendly web applications.",
      'I bring strong communication skills, an honest and friendly personality, and a positive sense of humor. I value my work and time, remain patient when solving challenges, and genuinely enjoy helping others, sharing knowledge, and connecting with new people.',
      'Curious and eager to grow, I am continuously learning new technologies and quickly grasp and retain new concepts in software development and UI/UX design.',
    ],
    educationLabel: 'Education',
    educationSummary:
      'Studying Information Technology (Year 3) at University of South-East Asia (USEA).',
    careerGoalsLabel: 'Career Goals',
    careerGoals:
      'To grow as a Full-Stack Developer delivering scalable, accessible, and maintainable web applications while contributing to impactful engineering teams.',
    letsWorkTogether: "Let's Work Together",
    highlights: [
      { label: 'Current Study', value: 'IT — Year 3' },
      { label: 'Location', value: 'Cambodia' },
      { label: 'Experience', value: 'Computer Teacher' },
      { label: 'Languages', value: 'Khmer & English' },
    ],
    computerSkillsTitle: 'Computer',
    computerSkillsHighlight: 'Skills',
    mediumLevel: 'Medium',
    languageSkillsTitle: 'Language',
    languageSkillsHighlight: 'Skills',
    languages: [
      { name: 'Khmer', level: 'Excellent', tier: 'excellent' },
      { name: 'English', level: 'Basic Level', tier: 'basic' },
    ],
    softSkillsTitle: 'Soft',
    softSkillsHighlight: 'Skills',
    softSkills: [
      { name: 'Time Management', iconKey: 'time' },
      { name: 'Communication', iconKey: 'communication' },
      { name: 'Teamwork', iconKey: 'teamwork' },
      { name: 'Computer Skills', iconKey: 'computer' },
      { name: 'Design', iconKey: 'design' },
      { name: 'Honesty', iconKey: 'honesty' },
      { name: 'Friendly Personality', iconKey: 'friendly' },
      { name: 'Patience', iconKey: 'patience' },
      { name: 'Helping Others', iconKey: 'helping' },
      { name: 'Willingness to Learn', iconKey: 'learning' },
    ],
    educationTitle: 'Education',
    educationHighlight: 'Timeline',
    education: [
      {
        id: 'edu-usea',
        period: '2025 – Present',
        title: 'Studying Information Technology',
        institution: 'University of South-East Asia (USEA)',
        yearBadge: 'Year 3',
        description: 'Currently pursuing Information Technology (Year 3) at USEA.',
      },
      {
        id: 'edu-rongko',
        period: '2024',
        title: 'High School Graduation',
        institution: 'Rongko High School',
        yearBadge: null,
        description: 'Graduated from Rongko High School.',
      },
    ],
    trainingTitle: 'Training &',
    trainingHighlight: 'Workshops',
    training: [
      {
        id: 'train-2025',
        year: '2025',
        title: 'Learning Chinese',
        institution: 'University of South-East Asia (USEA)',
      },
      {
        id: 'train-2024',
        year: '2024',
        title: 'Learned Computer Skills',
        institution: 'University of South-East Asia (USEA)',
      },
    ],
    experienceTitle: 'Work',
    experienceHighlight: 'Experience',
    positionLabel: 'Position',
    experience: [
      {
        id: 'exp-intern',
        position: 'Computer Intern',
        organization: 'University of South-East Asia (USEA)',
        period: '2026 · 3 Months',
        description: '',
      },
      {
        id: 'exp-1',
        position: 'Computer Teacher',
        organization: '',
        period: '',
        description: '',
      },
    ],
  },
  skills: {
    title: 'Technical',
    highlight: 'Skills',
    subtitle:
      'Technologies, frameworks, and tools I use across the full-stack development lifecycle.',
    proficiency: 'Proficiency',
    categories: {
      frontend: {
        title: 'Frontend Development',
        description: 'Building responsive, accessible, and interactive user interfaces.',
      },
      backend: {
        title: 'Backend Development',
        description: 'Designing RESTful APIs, server logic, and authentication flows.',
      },
      database: {
        title: 'Databases',
        description: 'Structuring and querying relational and NoSQL data stores.',
      },
      tools: {
        title: 'Development Tools',
        description: 'Version control, design collaboration, and modern developer workflows.',
      },
    },
  },
  projects: {
    title: 'My',
    highlight: 'Projects',
    subtitle: 'Selected work across frontend, backend, and full-stack development.',
    categories: {
      All: 'All',
      Frontend: 'Frontend',
      'Full-Stack': 'Full-Stack',
      Backend: 'Backend',
    },
    emptyPrefix: 'No projects found in the',
    emptySuffix: 'category yet.',
    previewSoon: 'Preview Coming Soon',
    liveDemo: 'Live Demo',
    github: 'GitHub',
    viewSource: 'View Source on GitHub',
    details: 'Details',
    backToProjects: 'Back to Projects',
    notFoundLabel: 'Project Not Found',
    notFoundTitle: 'Unable to find that project',
    notFoundDesc: 'The requested project details page does not exist.',
    sections: {
      problem: 'Problem',
      solution: 'Solution',
      technologies: 'Technologies Used',
      frontendArch: 'Frontend Architecture',
      backendArch: 'Backend Architecture',
      databaseInt: 'Database Integration',
      deploymentArch: 'Deployment Architecture',
      screenshots: 'Screenshots',
      screenshotsPlaceholder:
        'Screenshots placeholder: add your application screenshots to src/assets/images/ and reference them in src/data/projects.js.',
      challenges: 'Challenges & Lessons Learned',
    },
    items: {
      'electronic-store': {
        title: 'Electronic Store Management System',
        description:
          'A full-stack electronic store web application built with React 19, Vite, and Tailwind CSS 4 on the frontend, connected via Axios to a PHP REST API and MySQL database.',
        overview:
          'Electronic Store Management System is a full-stack web application deployed across modern cloud services. It pairs a React 19 and Tailwind CSS 4 single-page frontend with a PHP REST API backend and a managed MySQL database.',
        problem:
          '[Source code not inspected yet — add the specific business or operational problem your Electronic Store Management System solves, such as manual inventory tracking or order management.]',
        solution:
          'Built a decoupled client-server architecture where a fast React + Vite frontend communicates over HTTP with a dedicated PHP REST API backed by a relational MySQL database.',
        frontendArchitecture:
          'Built with React 19, Vite, and Tailwind CSS 4. Uses Axios to communicate asynchronously with the remote PHP REST API endpoints.',
        backendArchitecture:
          'Implemented as a PHP REST API hosted on Render, exposing JSON endpoints for frontend consumption and handling CORS and request routing.',
        databaseIntegration:
          'Uses a MySQL relational database hosted on Aiven, connected from the PHP backend for structured data storage and queries.',
        deploymentDetails: {
          Frontend:
            'Serves the React 19 + Vite production bundle at electronic-store-shop.vercel.app.',
          'Backend API': 'Hosts the PHP REST API service handling client requests.',
          Database: 'Provides managed MySQL database hosting for persistent storage.',
        },
        challengesAndLessons: [
          'Coordinating cross-origin requests (CORS) and environment configuration across three separate cloud providers (Vercel, Render, and Aiven).',
          '[Add specific technical challenges and lessons learned from your implementation.]',
        ],
      },
    },
  },
  experience: {
    title: 'Experience &',
    highlight: 'Education',
    subtitle: 'My professional experience, academic background, and training journey.',
    sections: {
      work: {
        title: 'Work Experience',
        items: {
          'work-intern': {
            role: 'Computer Intern',
            organization: 'University of South-East Asia (USEA)',
            period: '2026 · 3 Months',
            description: '',
          },
          'work-1': {
            role: 'Computer Teacher',
            organization: '',
            period: '',
            description: '',
          },
        },
      },
      education: {
        title: 'Education',
        items: {
          'edu-1': {
            role: 'Information Technology (Year 3)',
            organization: 'University of South-East Asia (USEA)',
            period: '2025 – Present',
            description:
              'Studying Information Technology at University of South-East Asia (USEA).',
            highlights: ['Current academic standing: Year 3'],
          },
          'edu-2': {
            role: 'High School Diploma',
            organization: 'Rongko High School',
            period: '2024',
            description: 'Graduated from Rongko High School.',
            highlights: [],
          },
        },
      },
      journey: {
        title: 'Training Courses & Workshops',
        items: {
          'train-2025': {
            role: 'Learning Chinese',
            organization: 'University of South-East Asia (USEA)',
            period: '2025',
            description: 'Chinese language training at USEA.',
            highlights: [],
          },
          'train-2024': {
            role: 'Learned Computer Skills',
            organization: 'University of South-East Asia (USEA)',
            period: '2024',
            description: 'Computer skills training completed at USEA.',
            highlights: [],
          },
        },
      },
    },
  },
  contact: {
    title: 'Get In',
    highlight: 'Touch',
    subtitle:
      'Have a project in mind or want to connect? Send a message or reach out directly.',
    infoTitle: 'Contact Information',
    infoNote: 'You can reach me directly via email or connect through my social profiles.',
    emailLabel: 'Email',
    locationLabel: 'Location',
    locationValue: 'Cambodia',
    socialLabel: 'Social Profiles',
    notConnectedTitle: 'Message not sent — backend not connected yet',
    notConnectedDesc:
      'Your input passed validation, but this portfolio does not have an email delivery service connected yet. Please reach out directly at',
    fixErrorsAlert: 'Please fix the highlighted fields before submitting.',
    form: {
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      nameRequired: 'Please enter your name.',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address.',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Project inquiry or collaboration',
      subjectRequired: 'Please enter a subject.',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about your project or message...',
      messageMin: 'Please enter a message (at least 10 characters).',
      submit: 'Send Message',
    },
  },
  footer: {
    bio: 'Full-Stack Developer based in Cambodia. Focused on building clean, responsive, and maintainable web applications.',
    navigation: 'Navigation',
    connect: 'Connect',
    rights: 'All rights reserved.',
    backToTop: 'Back to Top',
  },
  notFound: {
    title: 'Page Not Found',
    description: 'The page you are looking for does not exist or has been moved.',
  },
};

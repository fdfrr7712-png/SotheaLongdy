import profileImage from '../assets/images/profile.jpg';

export const profile = {
  name: 'SOTHEA LONGDY',
  role: 'Full-Stack Developer',
  location: 'Cambodia',
  tagline:
    'I build modern, responsive, and user-friendly web applications with React, Tailwind CSS, and full-stack JavaScript technologies.',
  image: profileImage,
  // Place your PDF at public/cv/my-cv.pdf and set cvAvailable to true
  cvUrl: '/cv/my-cv.pdf',
  cvAvailable: false,
  email: 'channdyy@gmail.com',
  phone: '+855 066705826',
  about: {
    heading: 'Who am I?',
    paragraphs: [
      "I'm SOTHEA LONGDY, an Information Technology student (Year 3) at the University of South-East Asia (USEA) and a Computer Teacher based in Cambodia, focused on building modern, responsive, and user-friendly web applications.",
      'I bring strong communication skills, an honest and friendly personality, and a positive sense of humor. I value my work and time, remain patient when solving challenges, and genuinely enjoy helping others, sharing knowledge, and connecting with new people.',
      'Curious and eager to grow, I am continuously learning new technologies and quickly grasp and retain new concepts in software development and UI/UX design.',
    ],
    educationSummary: 'Studying Information Technology (Year 3) at University of South-East Asia (USEA).',
    careerGoals:
      'To grow as a Full-Stack Developer delivering scalable, accessible, and maintainable web applications while contributing to impactful engineering teams.',
    highlights: [
      { label: 'Current Study', value: 'IT — Year 3' },
      { label: 'Location', value: 'Cambodia' },
      { label: 'Experience', value: 'Computer Teacher' },
      { label: 'Languages', value: 'Khmer & English' },
    ],
    computerSkills: [
      { name: 'Microsoft Word', level: 'Medium' },
      { name: 'Microsoft Excel', level: 'Medium' },
      { name: 'Microsoft PowerPoint', level: 'Medium' },
      { name: 'Adobe Photoshop', level: 'Medium' },
      { name: 'Web Development (UI/UX)', level: 'Medium' },
    ],
    languageSkills: [
      { name: 'Khmer', level: 'Excellent', tier: 'excellent' },
      { name: 'English', level: 'Basic Level', tier: 'basic' },
    ],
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
  socialLinks: [
    {
      name: 'GitHub',
      url: '', // Add your real GitHub URL (e.g., 'https://github.com/username')
      isPlaceholder: true,
    },
    {
      name: 'LinkedIn',
      url: '', // Add your real LinkedIn URL (e.g., 'https://linkedin.com/in/username')
      isPlaceholder: true,
    },
    {
      name: 'Twitter',
      url: '', // Add your real Twitter/X URL (e.g., 'https://twitter.com/username')
      isPlaceholder: true,
    },
  ],
};

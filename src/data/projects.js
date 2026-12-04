export const projectCategories = ['All', 'Frontend', 'Full-Stack', 'Backend'];

export const projects = [
  {
    id: 'electronic-store',
    slug: 'electronic-store',
    title: 'Electronic Store Management System',
    category: 'Full-Stack',
    description:
      'A full-stack electronic store web application built with React 19, Vite, and Tailwind CSS 4 on the frontend, connected via Axios to a PHP REST API and MySQL database.',
    techStack: [
      'React 19',
      'Vite',
      'Tailwind CSS 4',
      'Axios',
      'PHP REST API',
      'MySQL',
      'Vercel',
      'Render',
      'Aiven',
    ],
    image: null, // Add imported thumbnail image when available
    githubUrl: '', // Omit until a real repository URL is provided
    liveUrl: 'https://electronic-store-shop.vercel.app',
    isPlaceholder: false,
    details: {
      overview:
        'Electronic Store Management System is a full-stack web application deployed across modern cloud services. It pairs a React 19 and Tailwind CSS 4 single-page frontend with a PHP REST API backend and a managed MySQL database.',
      problem:
        '[Source code not inspected yet — add the specific business or operational problem your Electronic Store Management System solves, such as manual inventory tracking or order management.]',
      solution:
        'Built a decoupled client-server architecture where a fast React + Vite frontend communicates over HTTP with a dedicated PHP REST API backed by a relational MySQL database.',
      technologies: [
        { name: 'React 19', role: 'Component-based UI & client-side state' },
        { name: 'Vite', role: 'Frontend build tool and dev server' },
        { name: 'Tailwind CSS 4', role: 'Utility-first responsive styling' },
        { name: 'Axios', role: 'HTTP client for REST API requests' },
        { name: 'PHP REST API', role: 'Backend endpoints and business logic' },
        { name: 'MySQL', role: 'Relational data persistence' },
        { name: 'Vercel', role: 'Frontend hosting & CI/CD' },
        { name: 'Render', role: 'PHP REST API backend hosting' },
        { name: 'Aiven', role: 'Managed cloud MySQL database hosting' },
      ],
      frontendArchitecture:
        'Built with React 19, Vite, and Tailwind CSS 4. Uses Axios to communicate asynchronously with the remote PHP REST API endpoints.',
      backendArchitecture:
        'Implemented as a PHP REST API hosted on Render, exposing JSON endpoints for frontend consumption and handling CORS and request routing.',
      databaseIntegration:
        'Uses a MySQL relational database hosted on Aiven, connected from the PHP backend for structured data storage and queries.',
      deploymentArchitecture: [
        {
          layer: 'Frontend',
          platform: 'Vercel',
          detail: 'Serves the React 19 + Vite production bundle at electronic-store-shop.vercel.app.',
        },
        {
          layer: 'Backend API',
          platform: 'Render',
          detail: 'Hosts the PHP REST API service handling client requests.',
        },
        {
          layer: 'Database',
          platform: 'Aiven',
          detail: 'Provides managed MySQL database hosting for persistent storage.',
        },
      ],
      screenshots: [
        // Replace with imported screenshot images and real captions when available
      ],
      challengesAndLessons: [
        'Coordinating cross-origin requests (CORS) and environment configuration across three separate cloud providers (Vercel, Render, and Aiven).',
        '[Add specific technical challenges and lessons learned from your implementation.]',
      ],
    },
  },
  // Add additional real projects here following the same structure.
];

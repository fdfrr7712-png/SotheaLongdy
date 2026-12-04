export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Building responsive, accessible, and interactive user interfaces.',
    skills: [
      { name: 'React', level: 75, iconKey: 'react', note: 'Hooks, Context, Router' },
      { name: 'JavaScript (ES6+)', level: 80, iconKey: 'javascript', note: 'Async/Await, DOM, Fetch' },
      { name: 'Tailwind CSS', level: 85, iconKey: 'tailwind', note: 'Responsive UI, Dark Mode' },
      { name: 'HTML5 & CSS3', level: 90, iconKey: 'html', note: 'Semantic HTML, Flexbox, Grid' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Designing RESTful APIs, server logic, and authentication flows.',
    skills: [
      { name: 'Node.js', level: 70, iconKey: 'node', note: 'Runtime, NPM ecosystem' },
      { name: 'Express.js', level: 65, iconKey: 'express', note: 'REST APIs, Middleware' },
      { name: 'RESTful APIs', level: 70, iconKey: 'api', note: 'JSON, CRUD, Status Codes' },
    ],
  },
  {
    id: 'database',
    title: 'Databases',
    description: 'Structuring and querying relational and NoSQL data stores.',
    skills: [
      { name: 'MongoDB', level: 65, iconKey: 'mongodb', note: 'Documents, Aggregation' },
      { name: 'PostgreSQL / SQL', level: 60, iconKey: 'database', note: 'Schemas, Joins, Queries' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    description: 'Version control, design collaboration, and modern developer workflows.',
    skills: [
      { name: 'Git & GitHub', level: 80, iconKey: 'git', note: 'Branching, PRs, Collaboration' },
      { name: 'VS Code', level: 85, iconKey: 'vscode', note: 'Debugging, Extensions' },
      { name: 'Figma', level: 65, iconKey: 'figma', note: 'UI Wireframes, Handoff' },
      { name: 'Postman', level: 70, iconKey: 'postman', note: 'API Testing' },
    ],
  },
];

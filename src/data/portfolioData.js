/**
 * Centralized portfolio content.
 * ---------------------------------------------------------
 * To add a new project, event, certificate, or skill:
 * simply append a new object to the relevant array below.
 * No UI component changes required.
 */

export const profile = {
  name: 'Salvatory Japhet',
  firstName: 'Salvatory',
  role: 'Full-Stack Software Engineer',
  headline: 'Building robust backends & elegant frontends.',
  valueProposition:
    'I design and ship production-ready applications end-to-end — from high-performance Java and FastAPI services to polished, accessible React interfaces that users love.',
  location: 'Tanzania',
  email: 'salvatory.japhet@example.com', // TODO: replace with your real email
  github: 'https://github.com/salvatoryjaphet', // TODO: confirm
  linkedin: 'https://www.linkedin.com/in/salvatoryjaphet',
  instagram: 'https://www.instagram.com/salvatory_japhet',
  // Place your PDF in /public/cv.pdf or update this path/URL
  cvUrl: '/cv.pdf',
  availability: 'Available for new opportunities',
  stats: [
    { label: 'Years of experience', value: '4+' },
    { label: 'Projects shipped', value: '20+' },
    { label: 'Certifications', value: '8' },
    { label: 'Tech events attended', value: '6' },
  ],
};

export const skills = {
  backend: [
    { name: 'Java', level: 90, note: 'Spring Boot, REST APIs, OOP' },
    { name: 'Python', level: 88, note: 'Scripting, automation, data handling' },
    { name: 'FastAPI', level: 85, note: 'Async APIs, Pydantic, OpenAPI' },
    { name: 'PHP', level: 75, note: 'Server-side apps, Laravel basics' },
    { name: 'REST API Design', level: 90, note: 'Versioning, auth, documentation' },
    { name: 'SQL & Databases', level: 82, note: 'PostgreSQL, MySQL, schema design' },
  ],
  frontend: [
    { name: 'React', level: 92, note: 'Hooks, SPA architecture, state' },
    { name: 'JavaScript (ES6+)', level: 90, note: 'Modern patterns, async/await' },
    { name: 'HTML5', level: 95, note: 'Semantic, accessible markup' },
    { name: 'CSS3', level: 90, note: 'Layouts, animations, responsive' },
    { name: 'Bootstrap', level: 85, note: 'Rapid UI prototyping' },
    { name: 'Tailwind CSS', level: 88, note: 'Utility-first, design systems' },
  ],
  tools: [
    { name: 'Git & GitHub', level: 90, note: 'Branching, PRs, CI workflows' },
    { name: 'Docker', level: 72, note: 'Containerized dev environments' },
    { name: 'Postman', level: 88, note: 'API testing & documentation' },
    { name: 'Linux / CLI', level: 78, note: 'Shell, deployment basics' },
    { name: 'VS Code / IntelliJ', level: 92, note: 'Productive daily drivers' },
    { name: 'Netlify / Vercel', level: 80, note: 'Frontend deployment & CI/CD' },
  ],
};

export const projects = [
  {
    id: 'proj-taskflow',
    title: 'TaskFlow — Team Task Manager',
    description:
      'A full-stack task management platform with role-based access, real-time status updates, and a clean Kanban-style interface for agile teams.',
    longDescription:
      'TaskFlow is a production-style productivity app built to demonstrate end-to-end engineering. The FastAPI backend exposes a secure REST API with JWT authentication, Pydantic validation, and PostgreSQL persistence. The React frontend delivers a responsive Kanban board with optimistic UI updates, filtering, and activity tracking. Designed with a modular architecture to scale from small teams to larger workflows.',
    techStack: ['React', 'FastAPI', 'Python', 'PostgreSQL', 'Tailwind CSS', 'JWT'],
    category: 'Python/FastAPI',
    featured: true,
    liveDemoUrl: 'https://example.com/taskflow',
    githubUrl: 'https://github.com/alexmorgan-dev/taskflow',
    videoDemoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail:
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'proj-javabank',
    title: 'JavaBank — Core Banking API',
    description:
      'A secure Java Spring Boot REST API simulating core banking operations including accounts, transfers, and transaction history.',
    longDescription:
      'JavaBank showcases backend engineering fundamentals in Java. It implements account management, fund transfers, and audit-friendly transaction logs with layered architecture (Controller → Service → Repository). The API includes input validation, global exception handling, and Swagger/OpenAPI documentation. Built with maintainability and clean code principles in mind.',
    techStack: ['Java', 'Spring Boot', 'REST API', 'MySQL', 'Swagger'],
    category: 'Java',
    featured: true,
    liveDemoUrl: 'https://example.com/javabank-api',
    githubUrl: 'https://github.com/alexmorgan-dev/javabank',
    videoDemoUrl: '',
    thumbnail:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'proj-devconnect',
    title: 'DevConnect — Developer Portfolio Hub',
    description:
      'A responsive React single-page application for developers to showcase projects, write posts, and connect through a polished UI.',
    longDescription:
      'DevConnect is a front-end focused React application emphasizing component architecture and UX polish. It features dynamic project filtering, reusable UI primitives, dark/light theming, and smooth page transitions. The app consumes a REST API and demonstrates clean state management, form handling, and accessible interaction patterns.',
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'REST API'],
    category: 'React',
    featured: true,
    liveDemoUrl: 'https://example.com/devconnect',
    githubUrl: 'https://github.com/alexmorgan-dev/devconnect',
    videoDemoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'proj-quickcart',
    title: 'QuickCart — E-Commerce Storefront',
    description:
      'A PHP-powered e-commerce storefront with product catalog, cart management, and an admin dashboard for inventory control.',
    longDescription:
      'QuickCart is a practical full-stack web app built with PHP and MySQL. It supports product browsing, category filtering, session-based cart management, and a simple admin panel for CRUD operations on products. The front end uses Bootstrap for a responsive layout, with attention to clear checkout flows and usability.',
    techStack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'HTML5', 'CSS3'],
    category: 'PHP',
    featured: false,
    liveDemoUrl: 'https://example.com/quickcart',
    githubUrl: 'https://github.com/alexmorgan-dev/quickcart',
    videoDemoUrl: '',
    thumbnail:
      'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'proj-insightapi',
    title: 'InsightAPI — Analytics Microservice',
    description:
      'A Python FastAPI microservice that ingests events, aggregates metrics, and serves analytics endpoints with interactive docs.',
    longDescription:
      'InsightAPI demonstrates modern Python backend development with FastAPI. It provides event ingestion endpoints, time-window aggregations, and summary metrics for dashboards. The service uses async request handling, Pydantic schemas, and automatic OpenAPI documentation. Built with a focus on developer experience and clean API contracts.',
    techStack: ['Python', 'FastAPI', 'Pydantic', 'Docker', 'OpenAPI'],
    category: 'Python/FastAPI',
    featured: false,
    liveDemoUrl: 'https://example.com/insightapi',
    githubUrl: 'https://github.com/alexmorgan-dev/insightapi',
    videoDemoUrl: '',
    thumbnail:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'proj-portfolio',
    title: 'This Portfolio — Online CV',
    description:
      'A data-driven, high-performance developer portfolio built with React, Tailwind CSS, and Framer Motion, deployed on Netlify.',
    longDescription:
      'This portfolio itself is a showcase of front-end craft: a scalable data-driven architecture, smooth animations, accessible modals, dark/light theming, and Netlify Forms integration. All content is managed from a single data file, making updates effortless. Built to be fast, memorable, and recruiter-friendly.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Netlify'],
    category: 'React',
    featured: false,
    liveDemoUrl: '#',
    githubUrl: 'https://github.com/alexmorgan-dev/online-cv',
    videoDemoUrl: '',
    thumbnail:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
  },
];

export const events = [
  {
    id: 'evt-gdg-devfest',
    eventName: 'Google DevFest 2025',
    role: 'Attendee & Workshop Participant',
    date: 'November 2025',
    location: 'Dar es Salaam, Tanzania',
    badgeImageUrl:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop',
    summary:
      'Participated in hands-on workshops on modern web performance, cloud-native tooling, and AI-powered developer workflows. Connected with the local developer community and explored best practices for shipping scalable apps.',
  },
  {
    id: 'evt-pycon',
    eventName: 'PyCon Africa',
    role: 'Attendee',
    date: 'October 2025',
    location: 'Accra, Ghana (Hybrid)',
    badgeImageUrl:
      'https://images.unsplash.com/photo-1591115765373-5207764f72e7?q=80&w=1200&auto=format&fit=crop',
    summary:
      'Deepened expertise in Python ecosystems with talks on FastAPI, async programming, and API design. Gained practical insights into building reliable backend services and contributing to open-source.',
  },
  {
    id: 'evt-aws-community',
    eventName: 'AWS Community Day',
    role: 'Participant',
    date: 'August 2025',
    location: 'Nairobi, Kenya',
    badgeImageUrl:
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1200&auto=format&fit=crop',
    summary:
      'Explored cloud deployment patterns, serverless fundamentals, and practical DevOps workflows. Learned how to architect resilient services and streamline delivery pipelines.',
  },
  {
    id: 'evt-hackathon',
    eventName: 'National Innovation Hackathon',
    role: 'Finalist — Team Lead',
    date: 'May 2025',
    location: 'Dodoma, Tanzania',
    badgeImageUrl:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop',
    summary:
      'Led a team of 4 to build a civic-tech prototype in 48 hours. Owned the FastAPI backend and API integration, delivering a working demo that reached the finals among 60+ teams.',
  },
];

export const certificates = [
  {
    id: 'cert-meta-react',
    courseTitle: 'Advanced React',
    issuer: 'Meta (Coursera)',
    date: '2025',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/EXAMPLE123',
    certificateImageUrl:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'cert-python',
    courseTitle: 'Python for Everybody Specialization',
    issuer: 'University of Michigan (Coursera)',
    date: '2024',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/EXAMPLE456',
    certificateImageUrl:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'cert-java',
    courseTitle: 'Object Oriented Programming in Java',
    issuer: 'UC San Diego (Coursera)',
    date: '2024',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/EXAMPLE789',
    certificateImageUrl:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'cert-fastapi',
    courseTitle: 'Building APIs with FastAPI',
    issuer: 'Udemy',
    date: '2025',
    credentialUrl: 'https://www.udemy.com/certificate/EXAMPLE-FASTAPI/',
    certificateImageUrl:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'cert-web',
    courseTitle: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: '2023',
    credentialUrl: 'https://www.freecodecamp.org/certification/example/responsive-web-design',
    certificateImageUrl:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'cert-js',
    courseTitle: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    date: '2024',
    credentialUrl: 'https://www.freecodecamp.org/certification/example/javascript-algorithms-and-data-structures',
    certificateImageUrl:
      'https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=1200&auto=format&fit=crop',
  },
];

export const experience = [
  {
    id: 'exp-tosh',
    role: 'Marketing & Sales Officer',
    company: 'Tosh Security',
    period: '2026 — Present',
    description:
      'Drive market outreach and sales initiatives, engage clients, and support business growth while applying strong communication and technology skills in a professional security services environment.',
    highlights: ['Client engagement', 'Sales & marketing', 'Business growth'],
  },
  {
    id: 'exp-1',
    role: 'Full-Stack Software Engineer',
    company: 'Freelance / Independent Projects',
    period: '2023 — Present',
    description:
      'Design and deliver end-to-end web applications for clients and personal products. Build REST APIs with Java/Spring Boot and Python/FastAPI, and craft responsive React frontends. Own the full lifecycle from requirements to deployment.',
    highlights: ['Java & FastAPI backends', 'React SPAs', 'Netlify/VPS deployments'],
  },
  {
    id: 'exp-2',
    role: 'Software Developer (Projects & Internships)',
    company: 'Academic & Community Projects',
    period: '2021 — 2023',
    description:
      'Built foundational projects across PHP, Java, and JavaScript while strengthening CS fundamentals. Collaborated in team settings, practiced version control, and delivered working solutions under deadlines.',
    highlights: ['Team collaboration', 'PHP/MySQL apps', 'Strong CS fundamentals'],
  },
];

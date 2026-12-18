export const siteConfig = {
  name: 'Mohammad Ovais Sharif',
  title: 'Full Stack Software Engineer',
  subtitle: 'React.js · Next.js · Node.js · Python FastAPI',
  description:
    'Full Stack Developer with 4+ years of experience building web applications and end-to-end software solutions using React.js, Next.js, Node.js, and Python FastAPI. Experienced in REST APIs, database integration, AI-powered application features, and performance optimization.',
  location: 'Dubai, UAE',
  phone: '+971 50 812 9935',
  email: 'sharifovais61@gmail.com',
  availability: 'Open to Software Engineer opportunities',
  linkedin: 'https://www.linkedin.com/in/mohammad-ovais-sharif/',
  github: null,
}

export const socialLinks = [
  { label: 'LinkedIn', href: siteConfig.linkedin, type: 'linkedin' },
]

export const workLocations = [
  { lat: 19.076, lng: 72.8777, src: '/profile_pic.jpeg', label: 'Mumbai, India' },
  { lat: 25.2048, lng: 55.2708, src: '/profile_pic.jpeg', label: 'Dubai, UAE' },
]

export const achievements = [
  { title: 'Faster student onboarding', description: 'Improved the university application and onboarding experience by 30% across student and partner workflows.' },
  { title: 'Less time spent researching', description: 'Helped reduce study-abroad research time by 80% with AI-powered university, course, and scholarship discovery.' },
  { title: 'Application performance', description: 'Improved page load times by 20% through React rendering and component-structure optimization.' },
  { title: 'Chatbot engagement', description: 'Contributed to chatbot interfaces associated with a reported 35% increase in user engagement.' },
]

export const experience = [
  {
    company: 'Jazal Engineering & Contracting L.L.C',
    link: 'https://www.linkedin.com/company/jazal-engineering-contracting-l-l-c/',
    logo: '/images/jazal-logo.png',
    title: 'Software Engineer',
    location: 'Dubai, UAE',
    projects: 'Full stack software development',
    start: 'Mar 2026',
    end: 'Present',
    highlights: [
      'Develop and maintain web applications, improving functionality, usability, and performance across desktop and mobile platforms.',
      'Maintain and improve web application features, responsive layouts, and frontend reliability.',
    ],
  },
  {
    company: 'Seed Global Education',
    logo: '/images/seedglobal-logo.png',
    link: 'https://seedglobaleducation.com/',
    title: 'Software Engineer · Full Stack',
    location: 'UAE',
    projects: 'AI-powered study-abroad platform',
    start: 'Feb 2025',
    end: 'Jan 2026',
    highlights: [
      'Built and maintained responsive React applications and admin dashboards for students, university partners, and operations teams.',
      'Delivered university discovery, course search, student onboarding, and application-management features, improving onboarding by 30%.',
      'Integrated AI-powered features and live search APIs for university, course, and scholarship information, reducing research time by 80%.',
    ],
  },
  {
    company: 'Gray Matrix Solutions',
    logo: '/images/graymatrix-logo.png',
    link: 'https://graymatrix.com/',
    title: 'Frontend Developer',
    location: 'India',
    projects: 'Web applications · Cross-functional product features',
    start: 'Feb 2023',
    end: 'Dec 2024',
    highlights: [
      'Developed scalable web applications using React.js, Next.js, JavaScript, Redux, Node.js, and REST APIs.',
      'Translated business requirements and Figma designs into maintainable, responsive application features.',
      'Worked with backend and AI teams on API integration, application state, troubleshooting, and production releases.',
    ],
  },
  {
    company: 'MAK Byte',
    link: 'https://makbyte.io/',
    logo: '/images/makbyte.jpeg',
    title: 'Frontend Developer',
    location: 'India',
    projects: 'Web application features · Reusable components',
    start: 'Jul 2022',
    end: 'Jan 2023',
    highlights: [
      'Built web application features with React, JavaScript, Node.js, Bootstrap, CSS, and REST APIs.',
      'Created reusable components and interactive workflows while maintaining responsive layouts and code quality.',
    ],
  },
]

export const projects = [
  {
    name: 'Seed Global Education · Study Abroad Platform',
    description: 'A study-abroad platform for university, course, scholarship, and admission discovery. Built React experiences and Python FastAPI search services, integrating Perplexity AI for real-time information retrieval.',
    link: { href: '#', label: 'Professional project' },
    tags: ['React.js', 'Python', 'FastAPI', 'REST APIs', 'Perplexity AI', 'JavaScript'],
  },
  {
    name: 'Talkk.AI · Conversation Web App',
    description: 'Chatbot interfaces and reusable conversation components for responses, conversation flows, and dynamic UI widgets. Collaborated with backend and AI teams to connect model outputs to real-time user experiences.',
    link: { href: '#', label: 'Professional project' },
    tags: ['Next.js', 'Node.js', 'Sass', 'Bootstrap', 'TalkkCMS'],
  },
  {
    name: 'RMA QMS · Mortgage Web App',
    description: 'A mortgage web application built with reusable React components and Redux. Component and rendering optimizations improved page load times by 20% and made navigation smoother.',
    link: { href: '#', label: 'Professional project' },
    tags: ['React.js', 'Node.js', 'Sass', 'Bootstrap', 'Redux'],
  },
]

export const skillCategories = [
  { id: 'frontend', label: 'STACK // FRONTEND', color: 'indigo', items: [
    { id: 1, name: 'React.js', designation: 'UI development', iconKey: 'react' },
    { id: 2, name: 'Next.js', designation: 'React framework', iconKey: 'next' },
    { id: 3, name: 'TypeScript', designation: 'Typed JavaScript', iconKey: 'typescript' },
    { id: 4, name: 'JavaScript ES6+', designation: 'Application logic', iconKey: 'javascript' },
    { id: 5, name: 'Redux', designation: 'State management', iconKey: 'redux' },
    { id: 6, name: 'HTML5', designation: 'Semantic markup', iconKey: 'html' },
    { id: 7, name: 'CSS3', designation: 'Responsive styling', iconKey: 'css' },
    { id: 8, name: 'Tailwind CSS', designation: 'Utility-first styling', iconKey: 'tailwind' },
    { id: 9, name: 'Sass', designation: 'CSS authoring', iconKey: 'sass' },
    { id: 10, name: 'Bootstrap', designation: 'UI framework', iconKey: 'bootstrap' },
  ] },
  { id: 'backend', label: 'STACK // BACKEND & DATA', color: 'violet', items: [
    { id: 11, name: 'Node.js', designation: 'Backend runtime', iconKey: 'node' },
    { id: 12, name: 'Express.js', designation: 'Web framework', iconKey: 'express' },
    { id: 13, name: 'Python', designation: 'Backend services', iconKey: 'python' },
    { id: 14, name: 'FastAPI', designation: 'Python APIs', iconKey: 'fastapi' },
    { id: 15, name: 'MongoDB', designation: 'Document database', iconKey: 'mongodb' },
    { id: 16, name: 'PostgreSQL', designation: 'Relational database', iconKey: 'postgresql' },
    { id: 17, name: 'REST APIs', designation: 'Service integration', shortName: 'REST API' },
    { id: 18, name: 'JWT', designation: 'Authentication', shortName: 'JWT' },
  ] },
  { id: 'quality', label: 'STACK // QUALITY & TOOLING', color: 'sky', items: [
    { id: 19, name: 'Jest', designation: 'JavaScript testing', iconKey: 'jest' },
    { id: 20, name: 'React Testing Library', designation: 'Component testing', iconKey: 'testinglibrary' },
    { id: 21, name: 'Git', designation: 'Version control', iconKey: 'git' },
    { id: 22, name: 'GitHub Actions', designation: 'CI workflows', iconKey: 'githubactions' },
    { id: 23, name: 'Bitbucket', designation: 'Code collaboration', iconKey: 'bitbucket' },
    { id: 24, name: 'Vite', designation: 'Build tooling', iconKey: 'vite' },
    { id: 25, name: 'Webpack', designation: 'Module bundler', iconKey: 'webpack' },
    { id: 26, name: 'Postman', designation: 'API development', iconKey: 'postman' },
    { id: 27, name: 'Figma', designation: 'Design handoff', iconKey: 'figma' },
    { id: 28, name: 'Visual Studio Code', designation: 'Code editor', iconKey: 'vscode' },
  ] },
]

export const usesCategories = {
  engineering: { label: '01 // WORKBENCH', title: 'Development Environment', tools: [
    { title: 'Visual Studio Code', code: 'IDE-VSC', iconKey: 'vscode', desc: 'Daily code editor for React, Next.js, Node.js, and Python development.' },
    { title: 'Git', code: 'VCS-GIT', iconKey: 'git', desc: 'Version control for application code and collaborative development.' },
    { title: 'GitHub Actions', code: 'CI-GH', iconKey: 'githubactions', desc: 'Automated workflows for building and delivering application changes.' },
    { title: 'Bitbucket', code: 'VCS-BB', iconKey: 'bitbucket', desc: 'Repository hosting and team collaboration.' },
    { title: 'Postman', code: 'API-TEST', iconKey: 'postman', desc: 'Developing and checking REST API requests during frontend-backend integration.' },
  ] },
  cloud: { label: '02 // FRONTEND', title: 'Frontend Workflow', tools: [
    { title: 'React.js', code: 'UI-REACT', iconKey: 'react', desc: 'Responsive web applications, reusable components, and user-facing product features.' },
    { title: 'Next.js', code: 'UI-NEXT', iconKey: 'next', desc: 'React framework for production web applications.' },
    { title: 'TypeScript', code: 'LANG-TS', iconKey: 'typescript', desc: 'Typed JavaScript for maintainable interactive applications.' },
    { title: 'JavaScript', code: 'LANG-JS', iconKey: 'javascript', desc: 'Modern JavaScript for interactive web applications.' },
    { title: 'Vite', code: 'BUILD-VT', iconKey: 'vite', desc: 'Frontend development and build tooling.' },
    { title: 'Webpack', code: 'BUILD-WP', iconKey: 'webpack', desc: 'Module bundling for web applications.' },
    { title: 'Figma', code: 'DESIGN', iconKey: 'figma', desc: 'Turning product and design requirements into functional interfaces.' },
  ] },
  design: { label: '03 // BACKEND', title: 'Backend & Integration', tools: [
    { title: 'Node.js', code: 'API-NODE', iconKey: 'node', desc: 'Backend runtime for application services and REST APIs.' },
    { title: 'Express.js', code: 'API-EXP', iconKey: 'express', desc: 'Node.js web framework for backend services.' },
    { title: 'Python', code: 'LANG-PY', iconKey: 'python', desc: 'Backend and application development language.' },
    { title: 'FastAPI', code: 'API-FAST', iconKey: 'fastapi', desc: 'Python search services and API endpoints connected to React applications.' },
    { title: 'MongoDB', code: 'DATA-MG', iconKey: 'mongodb', desc: 'Document database for web application data.' },
    { title: 'PostgreSQL', code: 'DATA-PG', iconKey: 'postgresql', desc: 'Relational database for structured application data.' },
    { title: 'JWT Authentication', code: 'AUTH-JWT', shortName: 'JWT', desc: 'Token-based authentication for application access and API workflows.' },
  ] },
  deployment: { label: '04 // QUALITY', title: 'Testing & Performance', tools: [
    { title: 'Jest', code: 'TEST-JS', iconKey: 'jest', desc: 'Testing JavaScript application behavior.' },
    { title: 'React Testing Library', code: 'TEST-UI', iconKey: 'testinglibrary', desc: 'Testing React components and user-facing interactions.' },
    { title: 'Responsive & Accessible UI', code: 'UX-QA', shortName: 'A11Y', desc: 'Mobile-first layouts, accessibility, and cross-browser checks.' },
    { title: 'React Performance', code: 'PERF-01', shortName: 'PERF', desc: 'Lazy loading, memoization, and code splitting to improve page responsiveness.' },
    { title: 'REST API Integration', code: 'API-QA', shortName: 'REST API', desc: 'Request handling, frontend-backend integration, and application troubleshooting.' },
  ] },
}

export const education = [
  { degree: 'Bachelor of Commerce', school: 'University of Mumbai · Royal College of Arts, Science and Commerce', period: 'Jul 2019 – Jul 2022', location: 'India' },
  { degree: 'Web Developer Bootcamp', school: 'Udemy', period: 'Sep 2021 – Jun 2022', location: 'Online' },
]

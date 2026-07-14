export const brand = {
  name: 'PURPLIX',
  tagline: 'DESIGN. DEVELOP. DELIVER.',
  logo: '/purplix-logo.png',
  logoIcon: '/purplix-icon.svg',
  logoAlt: 'PURPLIX — Design. Develop. Deliver.',
  siteTitle: 'PURPLIX | Design. Develop. Deliver.',
  siteDescription:
    'Premium digital growth partner for design, development, SEO/AEO, and performance marketing.',
}

export const trustStats = [
  { label: 'Projects Built', value: 19, suffix: '+' },
  { label: 'UI Components Shipped', value: 10, suffix: '+' },
  { label: 'Backend Performance Boost', value: 30, suffix: '%' },
  { label: 'Internships Completed', value: 2, suffix: '' },
]

export const services = [
  {
    title: 'Private / NDA Product Builds',
    items:
      'Confidential product development for founders and agencies under NDA with private repositories and secure handover.',
    isPrivate: true,
    priority: 'high',
  },
  {
    title: 'Frontend Engineering',
    items:
      'React.js and Next.js interfaces with production-ready, responsive components.',
    isPrivate: false,
  },
  {
    title: 'Full Stack Product Builds',
    items:
      'FastAPI or Node.js backends with secure APIs, auth flows, and scalable architecture.',
    isPrivate: false,
  },
  {
    title: 'Performance Optimization',
    items:
      'Speed tuning for frontend and backend systems, including query-level improvements.',
    isPrivate: false,
  },
  {
    title: 'API & Auth Integration',
    items:
      'REST APIs, JWT/OAuth2 authentication, and real-world deployment-ready workflows.',
    isPrivate: false,
  },
  {
    title: 'Deployment & Delivery',
    items:
      'AWS, Netlify, and Vercel pipelines for reliable launch and post-launch support.',
    isPrivate: false,
  },
  {
    title: 'SEO & AEO Optimization',
    items:
      'Technical SEO, content structure, and AI-answer optimization to improve search visibility.',
    isPrivate: false,
  },
  {
    title: 'Digital Marketing Landing Systems',
    items:
      'Campaign-ready landing pages, conversion funnels, and analytics setup for ads and lead capture.',
    isPrivate: false,
  },
  {
    title: 'Social Media Web Assets',
    items:
      'Branded web pages, reels landing hubs, and profile traffic funnels aligned with social growth.',
    isPrivate: false,
  },
  {
    title: 'Brand Identity on Web',
    items:
      'Consistent visual systems across website UI, pitch sections, case studies, and growth pages.',
    isPrivate: false,
  },
]

export const teamMembers = [
  {
    name: 'Maheswaran M',
    handle: 'Maheszzz',
    role: 'Full Stack Developer',
    location: 'Tamil Nadu, India',
    bio: 'Frontend-focused full stack developer specializing in React.js, Next.js, FastAPI, and scalable product delivery.',
    github: 'https://github.com/Maheszzz',
    avatarUrl: 'https://avatars.githubusercontent.com/u/198480377?v=4',
    skills: ['React.js', 'Next.js', 'FastAPI', 'MySQL', 'Performance Engineering'],
  },
  {
    name: 'Jeron Roy S',
    handle: 'Jeron10',
    role: 'Frontend Developer',
    location: 'Coimbatore, India',
    bio: 'Front-end developer building responsive web applications with HTML, CSS, and JavaScript. Focused on clean UI, DOM-driven interactivity, and practical product delivery.',
    github: 'https://github.com/Jeron10',
    avatarUrl: 'https://avatars.githubusercontent.com/u/157784955?v=4',
    skills: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'DOM Manipulation', 'Git'],
  },
]

export const portfolioItems = [
  {
    name: 'College Pass System (QR Verification)',
    industry: 'Education Tech',
    result: 'Automated approval workflow',
    note: 'Built secure QR-based OD flow with real-time communication features.',
    image: '/portfolio/college-pass-system.png',
    author: 'Maheswaran M',
  },
  {
    name: 'Food Base Management API',
    industry: 'Food & Operations',
    result: 'Secure API architecture',
    note: 'FastAPI + MySQL backend with protected endpoints and reporting modules.',
    image: '/portfolio/food-base-management.png',
    author: 'Maheswaran M',
  },
  {
    name: 'React UI Systems Across Internships',
    industry: 'Product Engineering',
    result: '10+ components shipped',
    note: 'Delivered reusable responsive UI components in agile sprint cycles.',
    image: '/portfolio/react-ui-systems.png',
    author: 'Maheswaran M',
  },
]

export const teamPortfolioItems = [
  {
    name: 'Income & Expense Calculator',
    industry: 'FinTech Utility',
    result: 'Practical budgeting workflow',
    note: 'JavaScript expense tracking application with income/expense logic and interactive UI.',
    repoUrl: 'https://github.com/Jeron10/IncomeExpenseCalculator',
    author: 'Jeron Roy S',
    tech: ['JavaScript', 'HTML', 'CSS'],
  },
  {
    name: 'Memory Card Game',
    industry: 'Interactive Web App',
    result: 'Engaging DOM-driven gameplay',
    note: 'Interactive memory game built with JavaScript, focused on state handling and user feedback.',
    repoUrl: 'https://github.com/Jeron10/memory-game',
    author: 'Jeron Roy S',
    tech: ['JavaScript'],
  },
  {
    name: 'Travel Landing Experience',
    industry: 'Responsive Web Design',
    result: 'Mobile-first layout execution',
    note: 'Responsive travel-themed web design project emphasizing layout, spacing, and visual hierarchy.',
    repoUrl: 'https://github.com/Jeron10/travel',
    author: 'Jeron Roy S',
    tech: ['CSS', 'HTML'],
  },
  {
    name: 'JavaScript Fundamentals Lab',
    industry: 'Learning & Practice',
    result: 'Core JS concept demos',
    note: 'JavaScript fundamentals and DOM manipulation practice projects from pinned GitHub work.',
    repoUrl: 'https://github.com/Jeron10/JavaScript',
    author: 'Jeron Roy S',
    tech: ['JavaScript'],
  },
]

export const privatePortfolioItems = [
  {
    name: 'Stealth SaaS Admin Platform',
    industry: 'B2B SaaS',
    note: 'Multi-tenant dashboard, secure RBAC, and billing workflow under NDA.',
    tags: ['Private Repo', 'NDA Signed', 'Role-based Access'],
  },
  {
    name: 'Confidential Healthcare Portal',
    industry: 'Healthcare',
    note: 'Patient workflow module modernization with strict data handling standards.',
    tags: ['HIPAA-aware UX', 'Private APIs', 'Audit-ready Flows'],
  },
  {
    name: 'Agency White-label Growth Stack',
    industry: 'Marketing Tech',
    note: 'Custom landing builder and analytics layer delivered for internal teams.',
    tags: ['White-label', 'Secure Handover', 'Internal Tooling'],
  },
]

export const processSteps = [
  'Discovery Call',
  'Research & Strategy',
  'UI/UX Design',
  'Development',
  'Launch & Growth',
]

export const caseStudies = [
  {
    client: 'Gateway Software Solutions',
    problem: 'Backend performance bottlenecks affecting app responsiveness.',
    solution:
      'Optimized FastAPI and MySQL query paths, and refined API handling patterns.',
    result: 'Measured 30% backend performance improvement.',
  },
  {
    client: 'Ubiquitous Infinity Network Pvt. Ltd.',
    problem: 'Need for production-grade responsive UI tied to live APIs.',
    solution:
      'Built interactive React/Next.js interfaces from Figma and integrated API flows.',
    result: 'Delivered quality components within sprint timelines.',
  },
  {
    client: 'Education Workflow Platform',
    problem: 'Manual approval process caused delays and verification errors.',
    solution:
      'Implemented QR-based pass validation, status tracking, and role-based workflow automation.',
    result: 'Faster approvals and more reliable pass verification experience.',
  },
  {
    client: 'Food Operations Management',
    problem: 'Fragmented data flow between orders, inventory, and reporting.',
    solution:
      'Built FastAPI + MySQL backend modules with secure endpoints and unified analytics.',
    result: 'Improved operational visibility and reporting consistency.',
  },
  {
    client: 'Stealth SaaS Team',
    problem: 'Needed private product delivery under strict confidentiality.',
    solution:
      'Executed milestone-based development in private repos with NDA-safe collaboration.',
    result: 'Confidential product milestones shipped without exposure risk.',
  },
  {
    client: 'Agency White-label Program',
    problem: 'Required reusable frontend systems for multiple client rollouts.',
    solution:
      'Created scalable component patterns and deployment-ready templates for team use.',
    result: 'Faster project launches with consistent UI quality.',
  },
  {
    client: 'Growth Landing Initiative',
    problem: 'Campaign pages were underperforming on conversion and speed.',
    solution:
      'Optimized UI flow, API integration, and page performance with mobile-first improvements.',
    result: 'Higher-quality lead capture and improved page responsiveness.',
  },
  {
    client: 'PURPLIX Frontend Delivery (@Jeron10)',
    problem: 'Needed production-style frontend apps with responsive UI and JavaScript interactivity.',
    solution:
      'Built and shipped open-source projects including expense tracking, memory game, and responsive travel landing layouts.',
    result: 'Verified GitHub portfolio with reusable frontend execution patterns.',
  },
]

export const testimonials = [
  {
    name: 'Engineering Team Feedback',
    company: 'Internship Collaboration',
    quote:
      'Fast execution, clean UI implementation, and strong ownership from design to delivery.',
    result: 'Result signal: consistent production-ready handoffs.',
  },
  {
    name: 'Project Stakeholder Feedback',
    company: 'Academic Product Build',
    quote:
      'Strong full-stack understanding with practical decisions on UX, backend, and deployment.',
    result: 'Result signal: secure and scalable project architecture.',
  },
  {
    name: 'Startup Founder Feedback',
    company: 'Stealth SaaS Build',
    quote:
      'Clear communication, fast execution, and reliable delivery across changing requirements.',
    result: 'Result signal: MVP launched on schedule.',
  },
  {
    name: 'Operations Team Feedback',
    company: 'Internal Product Team',
    quote:
      'The dashboards are clean, responsive, and easier for the team to operate daily.',
    result: 'Result signal: better reporting workflow adoption.',
  },
  {
    name: 'Product Manager Feedback',
    company: 'Growth Project',
    quote:
      'Excellent ownership from planning to implementation with practical technical decisions.',
    result: 'Result signal: reduced iteration cycles and faster releases.',
  },
  {
    name: 'Client Success Feedback',
    company: 'Agency Partnership',
    quote:
      'Reliable partner for both frontend quality and backend integration support.',
    result: 'Result signal: long-term collaboration retained.',
  },
  {
    name: 'Academic Stakeholder Feedback',
    company: 'College Platform',
    quote:
      'Secure implementation with clear UX and dependable system behavior in production.',
    result: 'Result signal: smoother approval and verification process.',
  },
]

export const whyChooseUs = [
  'Strategy-first execution for business outcomes',
  'Premium UI quality with strong usability standards',
  'Performance-focused frontend and backend architecture',
  'SEO-ready and conversion-aware implementation',
  'Private/NDA project handling with secure workflows',
  'Clear communication and milestone-based delivery',
  'Scalable code structure for long-term growth',
  'Post-launch support and optimization partnership',
]

export const profileLinks = {
  github: 'https://github.com/Maheszzz',
  teamGithub: 'https://github.com/Jeron10',
  email: 'mailto:maheswaran2527@gmail.com',
  linkedin: 'https://www.linkedin.com/in/replace-with-your-linkedin/',
}

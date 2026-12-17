// Edit this file to update portfolio content without changing the layout.
export const profile = {
  name: 'Jitendra Kumar Ghadei',
  email: 'jitendraghadei154@gmail.com',
  phone: '+91 93487 88367',
  phoneHref: 'tel:+919348788367',
  location: 'Cuttack, Odisha, India',
  github: 'https://github.com/jitendra4545',
  linkedin: 'https://www.linkedin.com/in/jitendra-kumar-ghadei-01424a228/',
};

export const experience = [
  {
    title: 'Software Developer', company: 'SVAR Trifit Wellness Private Limited',
    location: 'Remote', dates: 'Jun 2024 – Present',
    summary: 'Building backend APIs and administrative dashboards for sports performance and consumer wellness products.',
    highlights: [
      'Architected REST APIs and dashboards with Node.js, Express.js, MySQL and MongoDB for Trifit XPS and Trifit: All in AI Wellness.',
      'Implemented JWT/OAuth authentication, role-based permissions, discipline-scoped athlete plans, audit logs and consent-gated clinical record access.',
      'Engineered Redis caching, background schedulers and database indexes for daily scoring, wearable synchronization and automated push notifications.',
      'Managed AWS EC2/S3, Linux and Nginx deployments via SSH; built and maintained the corporate React.js application.',
    ],
    stack: ['Node.js', 'Express.js', 'MySQL', 'MongoDB', 'Redis', 'React.js', 'AWS'],
  },
  {
    title: 'Software Development Engineering Intern', company: 'Masai School',
    location: 'Bengaluru, India', dates: 'Nov 2023 – May 2024',
    summary: 'Led a four-developer pod to deliver Podtracer, an event and attendance management platform.',
    highlights: [
      'Coordinated sprint deliverables, team collaboration and code reviews.',
      'Built responsive React.js and Redux interfaces for event creation, role-based access and user management.',
      'Integrated dynamic QR code generation, automated user verification and RESTful backend APIs.',
    ],
    stack: ['React.js', 'Redux', 'JavaScript', 'REST APIs', 'QR codes'],
  },
];

export const projects = [
  {
    name: 'Trifit XPS', subtitle: 'Athlete performance & coaching platform',
    icon: 'activity', tone: 'mint',
    description: 'A multi-role sports performance workspace for academy admins, coaches, physiotherapists, nutritionists, doctors and athletes.',
    highlights: [
      'Developed backend APIs and an administrative web dashboard.',
      'Implemented readiness, sharpness, effort, rest and injury-risk tracking with granular roles, attributed audit logs and prepaid credit billing.',
      'Restricted clinical and medical records to authorized doctors and athletes using consent controls.',
    ],
    stack: ['Node.js', 'Express.js', 'MySQL', 'MongoDB', 'Redis', 'React.js', 'AWS'],
    link: 'https://trifitxps.com/', linkLabel: 'Visit website',
  },
  {
    name: 'Trifit: All in AI Wellness', subtitle: 'Consumer wellness backend',
    icon: 'heart', tone: 'violet',
    description: 'A mobile wellness app with personalized coaching, wearable tracking and daily health scores.',
    highlights: [
      'Developed modules supporting the Triffy AI coach, AI meal logging and Effort, Rest, Progress, Mastery and Mind-Body-Soul scores.',
      'Engineered TriKarma Band data synchronization, streak calculations and personalized notification triggers.',
      'Built dashboard endpoints and Redis-backed queues for responsive analytics and daily score rollups.',
    ],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Redis', 'AWS S3'],
    link: 'https://play.google.com/store/apps/details?id=com.trifit.wellness&pcampaignid=web_share', linkLabel: 'Google Play', linkIcon: 'play',
  },
  {
    name: 'EduFlow', subtitle: 'Multi-tenant school management OS',
    icon: 'school', tone: 'blue',
    description: 'A full-stack school management system with tenant-aware access, subscription gating and school fee workflows.',
    highlights: [
      'Three-tier RBAC and JWT authentication with subscription-based feature access.',
      'Flexible fee installments, branded PDF documents and Excel/CSV import.',
      'Analytics dashboards and Docker setup for consistent deployment environments.',
    ],
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Docker'],
    link: 'https://edupro-jitendra4545s-projects.vercel.app/', linkLabel: 'Live demo',
  },
  {
    name: 'boAt Lifestyle Clone', subtitle: 'E-commerce storefront',
    icon: 'shopping', tone: 'sand',
    description: 'An e-commerce project inspired by boAt’s online storefront.',
    highlights: [
      'Built a product-focused storefront and shopping interface.',
    ],
    stack: ['HTML', 'React', 'JavaScript', 'Chakra UI', 'MongoDB', 'Node.js'],
    link: 'https://frontend-jitendra4545.vercel.app/', linkLabel: 'Live demo',
    code: 'https://github.com/jitendra4545/boat-clone',
  },
];

export const skillGroups = [
  { name: 'Backend engineering', icon: 'server', skills: ['Node.js', 'Express.js', 'REST APIs', 'Webhooks', 'JWT', 'OAuth', 'RBAC', 'Data structures'] },
  { name: 'Databases & caching', icon: 'database', skills: ['MySQL', 'MongoDB', 'Redis', 'Schema design', 'Database indexing', 'Caching', 'Job queues'] },
  { name: 'Cloud & DevOps', icon: 'cloud', skills: ['AWS EC2', 'AWS S3', 'Linux', 'Nginx', 'SSH deployment', 'SSL', 'Docker'] },
  { name: 'Frontend development', icon: 'code', skills: ['React.js', 'Redux', 'Redux Toolkit', 'TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Responsive UI'] },
  { name: 'Integrations', icon: 'link', skills: ['Razorpay', 'Stripe', 'Google Maps API', 'Push notifications', 'Wearable data sync'] },
  { name: 'Engineering workflow', icon: 'terminal', skills: ['Git', 'GitHub', 'Postman', 'Agile', 'Swagger / OpenAPI', 'Code reviews'] },
];

export const education = [
  { title: 'Full-Stack Web Development', institution: 'Masai School, Bengaluru', dates: 'Apr 2022 – May 2023' },
  { title: 'Bachelor of Science (B.Sc.) in Botany', institution: 'Utkal University, Odisha', dates: '2016 – 2019' },
];

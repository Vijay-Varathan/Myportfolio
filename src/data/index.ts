import type { NavLink, Skill, Project, EducationItem, Certification, SocialLink, ExperienceItem } from '../types';

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export const SKILLS: Skill[] = [
  // Frontend
  { name: 'React.js', icon: '⚛️', category: 'frontend' },
  { name: 'HTML5', icon: '🌐', category: 'frontend' },
  { name: 'CSS3', icon: '🎨', category: 'frontend' },
  { name: 'JavaScript (ES6+)', icon: '⚡', category: 'frontend' },
  { name: 'Tailwind CSS', icon: '💨', category: 'frontend' },
  { name: 'Vite', icon: '⚡', category: 'frontend' },
  // Backend
  { name: 'Node.js', icon: '🟢', category: 'backend' },
  { name: 'Express.js', icon: '🚂', category: 'backend' },
  { name: 'REST APIs', icon: '🔗', category: 'backend' },
  { name: 'Sequelize ORM', icon: '🔄', category: 'backend' },
  { name: 'Axios', icon: '📡', category: 'backend' },
  // Database
  { name: 'MySQL', icon: '🗄️', category: 'database' },
  { name: 'AWS RDS', icon: '☁️', category: 'database' },
];

export const AI_TOOLS = [
  'Claude (Anthropic)',
  'Antigravity',
  'GitHub Copilot',
  'ChatGPT',
];

export const OTHER_TOOLS = [
  'Git',
  'GitHub',
  'VS Code',
  'Eclipse',
  'MySQL Workbench',
  'Microsoft Office',
  'PowerPoint',
];

export const SPOKEN_LANGUAGES = [
  'Tamil (Native)',
  'English (Professional)',
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'MERN Stack & AI-Integrated Development Intern',
    company: 'Macapp Studio | Internship (Currently Pursuing)',
    period: 'Present',
    description: [
      'Learning full-stack web development using the MERN stack (MongoDB, Express.js, React.js, Node.js) under industry mentorship.',
      'Gaining hands-on experience in building RESTful APIs, database design, and connecting frontend and backend systems through guided training.',
      'Exploring AI tools including Claude (Anthropic) and Antigravity to understand how they are used in modern development workflows.',
      'Following professional coding standards, practising version control with Git/GitHub, and learning agile development practices.',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Student Portal Website',
    description:
      'Built a full-stack student portal enabling students to manage academic data, view results, and track attendance with separate frontend and backend architecture.',
    techStack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL', 'Sequelize ORM', 'Axios'],
    githubUrl: 'https://github.com/Vijay-Varathan/Studentportal',
    featured: true,
  },
  {
    id: 2,
    title: 'Modern Furniture Store Website',
    description:
      'Designed and developed a fully responsive modern furniture store website with product listing pages, category navigation, and a visually appealing hero section.',
    techStack: ['React.js', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Vijay-Varathan/Modern-Furniture-Store-Website',
    liveUrl: 'https://modern-furniture-store-website.vercel.app/',
    featured: true,
  },
  {
    id: 3,
    title: 'Simple Calculator',
    description:
      'Developed a functional browser-based calculator supporting arithmetic operations with a clean, responsive UI using vanilla HTML, CSS, and JavaScript.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Vijay-Varathan/my-calculator-app',
    liveUrl: 'https://my-calculator-app-three.vercel.app/',
    featured: false,
  },
  {
    id: 4,
    title: 'Login Page UI',
    description:
      'Built a modern, responsive login page using React.js and Tailwind CSS with form validation and clean UX design.',
    techStack: ['React.js', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Vijay-Varathan/Loginpage',
    liveUrl: 'https://loginpage-pi-seven.vercel.app/',
    featured: false,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Arts – Tamil',
    institution: 'Annamalai University, Chidambaram, India',
    year: 'Jan 2022',
    grade: 'Second Class',
  },
  {
    degree: 'Diploma – Mechanical Engineering',
    institution: 'Directorate of Technical Education, Kanchipuram, India',
    year: 'Jan 2019',
    grade: 'GPA: 76%',
  },
  {
    degree: 'Higher Secondary Certificate (12th Std)',
    institution: 'State Board, Kanchipuram, India',
    year: 'Jan 2016',
    grade: 'GPA: 55%',
  },
  {
    degree: 'Secondary School Leaving Certificate (10th Std)',
    institution: 'State Board, Kanchipuram, India',
    year: 'Jan 2014',
    grade: 'GPA: 83%',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Immersive Python Bootcamp – Premium',
    issuer: 'Rajalakshmi Eduverse',
    year: 'Oct 2023',
  },
  {
    title: 'Career Essentials in Software Development',
    issuer: 'Microsoft & LinkedIn Learning',
    year: 'May 2025',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/vijay-v497b512a2',
    icon: 'linkedin',
  },
  {
    label: 'GitHub',
    url: 'https://github.com/Vijay-Varathan',
    icon: 'github',
  },
  {
    label: 'vijay.v2215@gmail.com',
    url: 'mailto:vijay.v2215@gmail.com',
    icon: 'email',
  },
  {
    label: '+91 9629897297',
    url: 'tel:+919629897297',
    icon: 'phone',
  },
];


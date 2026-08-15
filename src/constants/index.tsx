/**
 * @copyright 2025 codewithsadee
 * @license Apache-2.0
 */

/**
 * Types
 */
import type {
  ExperienceType,
  LinksType,
  ProjectType,
  ServiceType,
  StatsType,
  ToolsType,
} from '@/types';

/**
 * Assets
 */
import {
  Briefcase,
  Bug,
  Code,
  Database,
  FileText,
  Github,
  Globe,
  Home,
  Linkedin,
  Mail,
  Server,
  Settings,
  User,
} from 'lucide-react';

const navLinks: LinksType[] = [
  { label: 'Home', link: '#hero', icon: Home },
  {
    label: 'Projects',
    link: '#projects',
    icon: Briefcase,
  },
  { label: 'About', link: '#about', icon: User },
  {
    label: 'Services',
    link: '#services',
    icon: Settings,
  },
  { label: 'Resume', link: '#resume', icon: FileText },
  { label: 'Contact', link: '#contact', icon: Mail },
];

const socialLinks: LinksType[] = [
  {
    icon: Linkedin,
    label: 'Linkedin',
    link: 'https://in.linkedin.com/in/anusree-e-2a917026a',
  },
  {
    icon: Github,
    label: 'Github',
    link: 'https://github.com/AnusreeE719',
  },
];

const projectsData: ProjectType[] = [
  {
    imgSrc: '/images/project-ph-1.jpeg',
    title: 'Responsive Travel Website',
    tags: ['ReactJS', 'Travel Website', 'Responsive'],
    projectLink: 'https://anusreee719.github.io/Travel-Website-ReactJS/',
  },
  {
    imgSrc: '/images/project-ph-2.jpeg',
    title: 'ReactJS Quiz',
    tags: ['ReactJS', 'Quiz'],
    projectLink: 'https://musify-5al0.onrender.com/',
  },
  {
    imgSrc: '/images/project-ph-3.jpeg',
    title: 'Full stack chat app',
    tags: ['MERN', 'ChatApp'],
    projectLink: 'https://chat-application-prod-02ze.onrender.com/',
  },
  {
    imgSrc: '/images/project-ph-4.jpeg',
    title: 'Full stack todo',
    tags: ['MERN', 'ToDo'],
    projectLink: 'https://musify-5al0.onrender.com/',
  },
];

const education: ExperienceType[] = [
  {
    year: '2017 – 2020',
    title: 'Bachelor of Computer Applications',
    institute: 'Kannur University',
    desc: 'Focused on Object-Oriented Programming (C++/Java/C#), Database Management Systems (DBMS), Data Structures & Algorithms, and Computer Networking.',
  },
  {
    year: '2015 – 2017',
    title: '12th',
    institute: 'HSE',
    desc: 'Biology Science',
  },
  {
    year: '2015',
    title: '10th',
    institute: 'SSLC',
    desc: '',
  },
];

const experience: ExperienceType[] = [
  {
    year: '2024 Dec – 2025 May',
    title: 'FullStack Developer',
    institute: 'Data Valley Web Services',
    desc: 'Experienced in designing, developing, and deploying end-to-end solutions. Expertise lies in the backend, utilizing the Node.js/Express stack with MongoDB/MySQL for scalable API development. Contributed to the frontend using TypeScript and managed the complete deployment lifecycle.',
  },
  {
    year: '2023 – 2024',
    title: 'Self Learner',
    institute: 'MERN STACK',
    desc: 'Building projects & learning concepts',
  },
];

const tools: ToolsType[] = [
  {
    label: 'Node.js',
    imgSrc: '/images/tools/nodejs.svg',
  },
  {
    label: 'Express.js',
    imgSrc: '/images/tools/expressjs.svg',
  },
  {
    label: 'Mongodb',
    imgSrc: '/images/tools/mongodb.svg',
  },
  {
    label: 'React',
    imgSrc: '/images/tools/react.svg',
  },
  {
    label: 'JavaScript',
    imgSrc: '/images/tools/javascript.svg',
  },
   {
    label: 'Tailwind CSS',
    imgSrc: '/images/tools/tailwindcss.svg',
  },
  {
    label: 'CSS',
    imgSrc: '/images/tools/css3.svg',
  },
  {
    label: 'GitHub',
    imgSrc: '/images/tools/github.svg',
  },
  {
    label: 'Postman',
    imgSrc: '/images/tools/postman.svg',
  },
];

const services: ServiceType[] = [
  {
    title: 'Backend Development',
    desc: 'NodeJS, ExpressJS',
    icon: <Server className='h-6 w-6 text-green-400' />,
  },
  {
    title: 'Frontend Development',
    desc: 'Vite, ReactJS, TailwindCSS, HTML, Javascript, CSS, etc.',
    icon: <Code className='h-6 w-6 text-green-400'/>,
  },
  {
    title: 'Database Management',
    desc: 'MongoDB, MySQL(beginner)',
    icon: <Database className='h-6 w-6 text-green-400'/>,
  },
  {
    title: 'Deployment',
    desc: 'AWS EC2, Render, Vercel, GitHub pages',
    icon: <Globe className='h-6 w-6 text-green-400'/>,
  },
  {
    title: 'API Testing',
    desc: 'Postman',
    icon: <Bug className='h-6 w-6 text-green-400' />,
  },
];

const statsData: StatsType[] = [
  {
    number: '12+',
    label: 'Personal Projects',
  },
  {
    number: '03+',
    label: 'Startup Company Projects',
  },
  {
    number: '10+',
    label: 'Deployments',
  },
];

export {
  socialLinks,
  projectsData,
  education,
  experience,
  tools,
  services,
  navLinks,
  statsData,
};
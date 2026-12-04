export const navigationItems = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'education' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
] as const;

export const skillGroups = [
  { id: 'primary', title: 'Frontend' },
  { id: 'architecture', title: 'Frontend Architecture & Forms' },
  { id: 'services', title: 'Backend & APIs' },
  { id: 'design', title: 'Design & UI' },
  { id: 'delivery', title: 'Tools & Delivery' },
] as const;

export type SkillGroupId = (typeof skillGroups)[number]['id'];

export type SkillIconKey =
  | 'react'
  | 'nextjs'
  | 'javascript'
  | 'html'
  | 'tailwind'
  | 'node'
  | 'express'
  | 'postgresql'
  | 'prisma'
  | 'neon'
  | 'serverless'
  | 'responsive'
  | 'rest'
  | 'context'
  | 'axios'
  | 'git'
  | 'github'
  | 'github-actions'
  | 'postman'
  | 'bootstrap'
  | 'figma'
  | 'vite'
  | 'cloudinary'
  | 'react-hook-form'
  | 'zod'
  | 'shadcn-ui'
  | 'vercel';

export type Skill = {
  id: string;
  name: string;
  group: SkillGroupId;
  icon: SkillIconKey;
  prominence: 'featured' | 'medium' | 'supporting';
};

export const skills = [
  {
    id: 'react',
    name: 'React',
    group: 'primary',
    icon: 'react',
    prominence: 'featured',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    group: 'primary',
    icon: 'nextjs',
    prominence: 'featured',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    group: 'primary',
    icon: 'javascript',
    prominence: 'featured',
  },
  {
    id: 'html',
    name: 'HTML',
    group: 'primary',
    icon: 'html',
    prominence: 'medium',
  },
  {
    id: 'tailwind-css',
    name: 'Tailwind CSS',
    group: 'primary',
    icon: 'tailwind',
    prominence: 'featured',
  },
  {
    id: 'vite',
    name: 'Vite',
    group: 'primary',
    icon: 'vite',
    prominence: 'medium',
  },
  {
    id: 'responsive-design',
    name: 'Responsive Design',
    group: 'primary',
    icon: 'responsive',
    prominence: 'medium',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    group: 'services',
    icon: 'node',
    prominence: 'medium',
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    group: 'services',
    icon: 'express',
    prominence: 'supporting',
  },
  {
    id: 'serverless-apis',
    name: 'Serverless APIs',
    group: 'services',
    icon: 'serverless',
    prominence: 'medium',
  },
  {
    id: 'prisma-orm',
    name: 'Prisma ORM',
    group: 'services',
    icon: 'prisma',
    prominence: 'medium',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    group: 'services',
    icon: 'postgresql',
    prominence: 'medium',
  },
  {
    id: 'neon',
    name: 'Neon',
    group: 'services',
    icon: 'neon',
    prominence: 'supporting',
  },
  {
    id: 'rest-apis',
    name: 'RESTful APIs',
    group: 'services',
    icon: 'rest',
    prominence: 'medium',
  },
  {
    id: 'context-api',
    name: 'Context API',
    group: 'architecture',
    icon: 'context',
    prominence: 'supporting',
  },
  {
    id: 'react-hook-form',
    name: 'React Hook Form',
    group: 'architecture',
    icon: 'react-hook-form',
    prominence: 'medium',
  },
  {
    id: 'zod',
    name: 'Zod',
    group: 'architecture',
    icon: 'zod',
    prominence: 'supporting',
  },
  {
    id: 'axios',
    name: 'Axios',
    group: 'services',
    icon: 'axios',
    prominence: 'medium',
  },
  {
    id: 'cloudinary',
    name: 'Cloudinary',
    group: 'services',
    icon: 'cloudinary',
    prominence: 'supporting',
  },
  {
    id: 'shadcn-ui',
    name: 'shadcn/ui',
    group: 'design',
    icon: 'shadcn-ui',
    prominence: 'supporting',
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    group: 'design',
    icon: 'bootstrap',
    prominence: 'supporting',
  },
  {
    id: 'figma',
    name: 'Figma',
    group: 'design',
    icon: 'figma',
    prominence: 'medium',
  },
  {
    id: 'git',
    name: 'Git',
    group: 'delivery',
    icon: 'git',
    prominence: 'medium',
  },
  {
    id: 'github',
    name: 'GitHub',
    group: 'delivery',
    icon: 'github',
    prominence: 'medium',
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions',
    group: 'delivery',
    icon: 'github-actions',
    prominence: 'supporting',
  },
  {
    id: 'postman',
    name: 'Postman',
    group: 'delivery',
    icon: 'postman',
    prominence: 'supporting',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    group: 'delivery',
    icon: 'vercel',
    prominence: 'medium',
  },
] as const satisfies readonly Skill[];

export const site = {
  name: 'Merna Hallak',
  title: 'Merna Hallak | Next.js / React.js Frontend Developer',
  url: 'https://merna-hallak-portfollio.vercel.app',
  hero: {
    role: 'Next.js / React.js Frontend Developer',
    greeting: 'Hi, I’m',
    description:
      'I build production-ready web applications with Next.js and React, combining responsive interfaces, RESTful API integration, and hands-on full-stack delivery.',
    skillIds: ['react', 'nextjs', 'tailwind-css', 'rest-apis'],
    availability: 'Available for opportunities',
  },
  about: {
    description:
      'I’m a Next.js / React.js Frontend Developer and Computer Engineering and Automation Systems graduate. I build production-ready responsive applications and support full-stack delivery with RESTful APIs, Prisma, PostgreSQL, serverless routes, and deployment maintenance.',
  },
  experience: {
    items: [
      {
        type: 'experience',
        title: 'Full Stack Developer (Freelance)',
        organization: 'Freelancer | Local businesses and outsourcing companies',
        period: 'October 2025 – Present',
        link: {
          label: 'Qualiflow Labs',
          href: 'https://www.qualiflow-labs.com/',
        },
        highlights: [
          'Develop responsive, production-ready e-commerce websites and web applications using Next.js, React.js, Tailwind CSS, and shadcn/ui.',
          'Contribute to both frontend and backend development across multiple Qualiflow Labs projects, including full-stack Next.js applications with Prisma ORM and Neon PostgreSQL, as well as serverless API implementations.',
          'Develop and integrate RESTful APIs, work with database models and queries, and connect backend services to reusable frontend components and application flows.',
          'Own medium-to-large frontend project scopes end-to-end, manage development tasks and priorities, and coordinate with stakeholders from requirements through testing and delivery.',
          'Handle production updates, domain setup, Vercel deployments, issue resolution, and post-launch improvements to performance, usability, and functionality.',
        ],
      },
      {
        type: 'experience',
        title: 'React Developer (Trainee)',
        organization: 'VICA',
        period: '04/07/2024 – 04/09/2024',
        highlights: [
          'Built and optimized responsive user interface components using React, JavaScript, and Tailwind CSS.',
          'Worked on real project scenarios, API integration, reusable components, debugging, and frontend performance improvements.',
          'Collaborated with team members using modern frontend development workflows.',
        ],
      },
      {
        type: 'education',
        title: 'Computer Engineering and Automation Systems',
        organization: 'Damascus University',
        period: 'September 2020 – July 2025',
        highlights: [
          'Damascus, Syria. Built foundations in software development, problem-solving, systems, and engineering principles.',
        ],
      },
    ],
    values:
      'I value clear component structure, responsive behavior, accessible interactions, and dependable full-stack delivery across screen sizes.',
  },
  contact: {
    phone: '+963 997 224 089',
    email: 'mernahalla@gmail.com',
    location: 'Damascus, Syria',
    tip: 'Share your goals, timeline, and relevant links so I can respond with useful next steps.',
  },
  socialLinks: [
    { kind: 'github', label: 'GitHub', href: 'https://github.com/MernaHallak' },
    {
      kind: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/merna-hallak-a633a636a/',
    },
    { kind: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/192XgVXPnw/' },
    {
      kind: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/merna_hallak?igsh=cHNzNzdwb2t0a2Fy',
    },
  ],
} as const;

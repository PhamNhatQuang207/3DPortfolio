// Site copy shared by the page sections and the hidden terminal, so both always say the same thing

export const ABOUT =
  "With a strong foundation in full-stack development, I focus on building reliable web applications with clean architecture. From crafting responsive frontends with Angular and React to designing robust backends with ASP.NET and Node.js, I enjoy turning complex requirements into elegant solutions. Let's build something incredible together!";

export const SERVICES = [
  {
    name: 'Full-stack development',
    desc: 'End-to-end web applications built with modern frameworks — from responsive Angular and React frontends to robust ASP.NET and Node.js backends, including an e-commerce platform built on the Medusa framework.',
  },
  {
    name: 'API design & architecture',
    desc: 'Designing scalable, secure RESTful APIs with JWT authentication, rate limiting, and clean architecture patterns, with a foundational understanding of microservice architecture.',
  },
  {
    name: 'Database engineering',
    desc: 'Schema design, query optimization, and data modeling across MSSQL, PostgreSQL, MongoDB, and MySQL — ensuring performance and data integrity at scale.',
  },
  {
    name: 'Cloud & DevOps',
    desc: 'Containerized deployments with Docker and basic Kubernetes, CI/CD pipelines, Infrastructure as Code, a solid understanding of AWS, and hands-on experience deploying to PaaS platforms such as Vercel, DigitalOcean, and Railway.',
  },
  {
    name: 'UI/UX implementation',
    desc: 'Translating designs into pixel-perfect, animated interfaces with attention to typography, motion, accessibility, and responsive behavior across devices.',
  },
  {
    name: 'Client collaboration',
    desc: 'Experience working directly with customers in Europe — clarifying requirements, communicating progress across time zones, and delivering features that match business goals.',
  },
];

export interface ProjectData {
  num: string;
  slug: string;
  category: string;
  name: string;
  href: string;
  col1Img1: string;
  col1Img2: string;
  col2Img: string;
}

export const PROJECTS: ProjectData[] = [
  {
    num: '01',
    slug: 'cat-on-a-desk',
    category: 'Personal',
    name: 'Cat on a Desk',
    href: 'https://catonthedesk.vercel.app',
    col1Img1: '/img/catgame/home.webp',
    col1Img2: '/img/catgame/mobileGame.webp',
    col2Img: '/img/catgame/desktopGame.webp',
  },
  {
    num: '02',
    slug: 'fittrack',
    category: 'Personal',
    name: 'FitTrack App',
    href: 'https://fittrack.io.vn',
    col1Img1: '/img/fittrack/dashboard.webp',
    col1Img2: '/img/fittrack/weekplan.webp',
    col2Img: '/img/fittrack/progress.webp',
  },
];

export const CONTACT = {
  email: 'phamquang207207@gmail.com',
  github: 'https://github.com/PhamNhatQuang207',
  linkedin: 'https://www.linkedin.com/in/pham-nhat-quang-58b04817a',
};

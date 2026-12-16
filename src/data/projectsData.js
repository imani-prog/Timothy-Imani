import MediLinkImage from '../assets/MediLink.webp'
import InspireMeImage from '../assets/InspireMe.webp'
import VirtechImage from '../assets/Virtech.webp'
import TilliqoImage from '../assets/Tilliqo.webp'

export const projects = [
  {
    name: 'MediLink - Healthcare Platform',
    category: 'Healthcare',
    image: MediLinkImage,
    techStack: [
      'React',
      'JavaScript',
      'Tailwind CSS',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Docker',
    ],
    overview:
      'A healthcare platform designed to connect patients, clinics, and community health workers, making care discovery and support easier to access.',
    highlights: [
      'Patient registration and clinic discovery',
      'Connections between patients and community health workers',
      'Real-time support',
    ],
    liveUrl: 'https://medilink-public.vercel.app',
  },
  {
    name: 'Virtech - E-commerce Platform',
    category: 'Commerce & IT Services',
    image: VirtechImage,
    techStack: [
      'React',
      'JavaScript',
      'Tailwind CSS',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Docker',
    ],
    overview:
      'A web platform for a company that brings its electronics sales, hardware repair, and IT support services together.',
    highlights: [
      'Electronics sales',
      'Hardware repair services',
      'IT support services',
    ],
    liveUrl: 'https://virteck-solutions.vercel.app/',
  },
  {
    name: 'Inspire Me',
    category: 'AI & Developer Tools',
    image: InspireMeImage,
    techStack: [
      'Spring Boot',
      'PostgreSQL',
      'Docker',
      'React',
      'AI Integration',
    ],
    overview:
      'A coding-focused motivation app that combines daily quotes with AI-generated encouragement for developers.',
    highlights: [
      'Daily motivational quotes',
      'Personalized motivation through AI integration',
      'Designed for coding and debugging sessions',
    ],
    liveUrl: 'https://inspire-me-one.vercel.app/',
    githubUrl: 'https://github.com/imani-prog/InspireMeFrontend.git',
  },
  {
    name: 'Tilliqo - Point of Sale System',
    category: 'Retail & Payments',
    image: TilliqoImage,
    techStack: [
      'React',
      'JavaScript',
      'Tailwind CSS',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Docker',
    ],
    overview:
      'A point-of-sale platform for Kenyan businesses, planned to bring checkout, inventory, M-Pesa payments, and sales reporting together.',
    highlights: [
      'Checkout and inventory tracking',
      'M-Pesa payments',
      'Sales reporting',
    ],
    status: 'In development — landing page only',
    liveUrl: 'https://tilliqo.vercel.app/',
  },
]
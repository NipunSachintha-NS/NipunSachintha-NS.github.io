import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6'
import type { SocialLink } from '../types'

export const profile = {
  name: 'Nipun Sachintha',
  firstName: 'Nipun',
  title: 'Software Engineer',
  roleLine: {
    lead: 'Software Engineer &',
    highlight: 'Full-Stack AI Developer',
  },
  focus: 'Full-Stack Development | AI Development',
  tagline: 'Building modern web applications and intelligent AI-powered solutions.',
  heroIntro:
    "I'm a Software Engineer passionate about building modern, scalable and user-friendly software solutions. I work across frontend and backend technologies, transforming ideas into practical digital products. I'm also exploring AI integration, intelligent agents and retrieval-augmented generation to build smarter applications.",
  coreMessage:
    'I build modern full-stack applications and explore practical AI solutions to solve real-world problems.',

  // NOTE: the CV lists "nipunsachintha998@gamil.com" (typo). Confirm this address is correct.
  email: 'nipunsachintha998@gmail.com',
  cvUrl: '/CV.pdf',

  /**
   * Optional: a form backend endpoint (e.g. https://formspree.io/f/xxxxxxx).
   * When empty, the contact form opens the visitor's email app with the message pre-filled.
   */
  contactFormEndpoint: '',

  github: 'https://github.com/NipunSachintha-NS',
  linkedin: 'https://www.linkedin.com/in/nipun-sachintha-4007532b4/',

  about: [
    "I'm Nipun Sachintha, a Software Engineer with a passion for building modern, scalable and user-friendly software solutions.",
    'My experience spans frontend and backend development, working with technologies such as React.js, Next.js, NestJS, Laravel, JavaScript and TypeScript. I enjoy designing efficient applications, developing RESTful APIs and creating seamless user experiences.',
    "Beyond traditional software development, I'm interested in Artificial Intelligence and its practical applications. I'm expanding my knowledge of AI integration, AI agents, Retrieval-Augmented Generation (RAG) and intelligent application development.",
    'I believe in continuous learning, solving real-world problems and building technology that makes a difference. My goal is to create impactful software by combining modern full-stack engineering with the power of AI.',
  ],

  approach: [
    {
      title: 'Built to scale',
      text: 'Clear architecture and well-structured RESTful APIs that are easy to extend and maintain.',
    },
    {
      title: 'User-first',
      text: 'Responsive, accessible interfaces that make complex workflows feel simple.',
    },
    {
      title: 'Always learning',
      text: 'Exploring AI agents, RAG and new tools to build smarter, more useful products.',
    },
  ],
} as const

/** Professional links — shown in the hero and footer */
export const primarySocials: SocialLink[] = [
  { label: 'GitHub', href: profile.github, icon: FaGithub },
  { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedin },
  { label: 'Email', href: `mailto:${profile.email}`, icon: FaEnvelope },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const

export const sectionIds = navLinks.map((link) => link.id)

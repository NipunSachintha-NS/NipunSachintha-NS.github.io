import { FaAws, FaBrain, FaCode, FaDatabase, FaInfinity, FaScrewdriverWrench, FaServer } from 'react-icons/fa6'
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiLangchain,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpencv,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSqlite,
  SiStreamlit,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import type { SkillCategory } from '../types'

/** Highlighted at the top of the Skills section */
export const coreStack = ['React.js', 'Next.js', 'NestJS', 'Laravel', 'JavaScript', 'TypeScript']

/**
 * Keep this honest: mark a skill as 'learning' until you have used it in a real project
 * and can comfortably discuss it in an interview.
 */
export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    description: 'Responsive, accessible interfaces',
    icon: FaCode,
    skills: [
      { name: 'React.js', icon: SiReact, status: 'used' },
      { name: 'Next.js', icon: SiNextdotjs, status: 'used' },
      { name: 'JavaScript', icon: SiJavascript, status: 'used' },
      { name: 'TypeScript', icon: SiTypescript, status: 'used' },
      { name: 'HTML', icon: SiHtml5, status: 'used' },
      { name: 'CSS', icon: SiCss, status: 'used' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, status: 'used' },
      { name: 'Vite', icon: SiVite, status: 'used' },
    ],
  },
  {
    title: 'Backend',
    description: 'APIs, services and business logic',
    icon: FaServer,
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, status: 'used' },
      { name: 'NestJS', icon: SiNestjs, status: 'used' },
      { name: 'Express.js', icon: SiExpress, status: 'used' },
      { name: 'Laravel', icon: SiLaravel, status: 'used' },
      { name: 'PHP', icon: SiPhp, status: 'used' },
      { name: 'REST APIs', status: 'used' },
    ],
  },
  {
    title: 'Database',
    description: 'Data modelling and storage',
    icon: FaDatabase,
    skills: [
      { name: 'MySQL', icon: SiMysql, status: 'used' },
      { name: 'MongoDB', icon: SiMongodb, status: 'used' },
      { name: 'SQLite', icon: SiSqlite, status: 'used' },
      { name: 'PostgreSQL', icon: SiPostgresql, status: 'used' },
    ],
  },
  {
    title: 'Tools & DevOps',
    description: 'Shipping and collaborating',
    icon: FaScrewdriverWrench,
    skills: [
      { name: 'Git', icon: SiGit, status: 'used' },
      { name: 'GitHub', icon: SiGithub, status: 'used' },
      { name: 'GitHub Actions', icon: SiGithubactions, status: 'used' },
      { name: 'CI/CD', icon: FaInfinity, status: 'used' },
      { name: 'Docker', icon: SiDocker, status: 'used' },
      { name: 'AWS', icon: FaAws, status: 'used' },
      { name: 'Postman', icon: SiPostman, status: 'used' },
      { name: 'Figma', icon: SiFigma, status: 'used' },
    ],
  },
  {
    title: 'AI Development',
    description: 'LLM apps, agents and retrieval',
    icon: FaBrain,
    skills: [
      { name: 'Python', icon: SiPython, status: 'used' },
      { name: 'OpenAI API', status: 'used' },
      { name: 'LangChain', icon: SiLangchain, status: 'used' },
      { name: 'LangGraph', status: 'used' },
      { name: 'AI Agents', status: 'used' },
      { name: 'RAG', status: 'used' },
      { name: 'Vector DBs (ChromaDB)', status: 'used' },
      { name: 'Streamlit', icon: SiStreamlit, status: 'used' },
      { name: 'TensorFlow / Keras', icon: SiTensorflow, status: 'used' },
      { name: 'OpenCV', icon: SiOpencv, status: 'used' },
    ],
  },
]

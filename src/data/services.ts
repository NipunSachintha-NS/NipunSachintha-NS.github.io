import { FaBrain, FaCode, FaLayerGroup, FaServer } from 'react-icons/fa6'
import type { Service } from '../types'

export const services: Service[] = [
  {
    title: 'Frontend Development',
    description:
      'Responsive, accessible and fast user interfaces built with modern React tooling — from component architecture to polished UI.',
    icon: FaCode,
  },
  {
    title: 'Backend & API Development',
    description:
      'Well-structured RESTful APIs and server-side logic, including authentication, data modelling and third-party integrations.',
    icon: FaServer,
  },
  {
    title: 'Full-Stack Applications',
    description:
      'End-to-end web applications — from database design and APIs to the interface your users see, through to automated deployment.',
    icon: FaLayerGroup,
  },
  {
    title: 'AI Integration',
    description:
      'Practical AI features for real products: LLM-powered assistants, tool-using agents and retrieval-augmented generation over your own data.',
    icon: FaBrain,
  },
]

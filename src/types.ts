import type { IconType } from 'react-icons'

export type SocialLink = {
  label: string
  href: string
  icon: IconType
}

export type SkillStatus = 'used' | 'learning'

export type Skill = {
  name: string
  icon?: IconType
  /** 'used' = used in real projects, 'learning' = currently learning */
  status: SkillStatus
}

export type SkillCategory = {
  title: string
  description: string
  icon: IconType
  skills: Skill[]
}

export type TimelineEntry = {
  title: string
  organization?: string
  location?: string
  period: string
  current?: boolean
  /** Draft entries are shown while developing (npm run dev) but hidden from the production build. */
  draft?: boolean
  summary?: string
  points?: string[]
  tech?: string[]
}

export type ProjectCategory = 'ai' | 'fullstack' | 'frontend' | 'research'

export type Project = {
  slug: string
  title: string
  /** One-sentence purpose shown on the card */
  tagline: string
  /** Longer overview shown in the details dialog */
  description: string
  categories: ProjectCategory[]
  featured?: boolean
  type?: 'Individual' | 'Group' | 'Research'
  /** What you personally did — shown as "My role" */
  role?: string
  problem?: string
  solution?: string
  features?: string[]
  /** The main technical challenge and how you solved it */
  challenge?: string
  tech: string[]
  image?: string
  imageAlt?: string
  icon: IconType
  links: {
    repo?: string
    demo?: string
    paper?: string
  }
}

export type Service = {
  title: string
  description: string
  icon: IconType
  tech: string[]
}

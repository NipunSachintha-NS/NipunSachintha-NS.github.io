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

export type ImageCredit = {
  /** Lead-in text, e.g. 'Hero photo' when the photo appears inside a screenshot; defaults to 'Photo' */
  label?: string
  author: string
  /** Page where the original photo is published */
  source: string
  license: string
  licenseUrl: string
  /** Changes made to the original, e.g. 'cropped' */
  changes?: string
}

export type Project = {
  slug: string
  title: string
  /** One-sentence purpose shown on the card */
  tagline: string
  /** Longer overview shown in the details dialog */
  description: string
  categories: ProjectCategory[]
  featured?: boolean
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
  /** CSS object-position for the cover; defaults to 'top' (right for screenshots) */
  imagePosition?: string
  /** Attribution for photos that need it, shown on the case study */
  imageCredit?: ImageCredit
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
}

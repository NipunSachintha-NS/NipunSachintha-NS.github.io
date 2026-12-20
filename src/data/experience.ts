import type { TimelineEntry } from '../types'

/**
 * Work experience, newest first.
 *
 * Entries marked `draft: true` are visible in `npm run dev` (with a "Draft" badge)
 * but are left out of the production build, so placeholder text is never published.
 * Fill in the real details, then remove `draft: true`.
 */
export const workExperience: TimelineEntry[] = [
  {
    title: 'Software Engineer Intern',
    organization: 'CodeGen International (Pvt) Ltd',
    period: 'Aug 2026 – Present',
    current: true,
    points: [
      'Developed full-stack web applications using React.js, Next.js, Laravel and NestJS.',
      'Built AI-powered applications and intelligent agents through AI framework and API integration.',
    ],
    tech: ['React.js', 'Next.js', 'Laravel', 'NestJS', 'AI Agents'],
  },
  {
    title: 'Software Engineer Intern',
    organization: 'CIS World (Pvt) Ltd',
    period: 'Mar 2025 – Sep 2025',
    points: [
      'Developed and maintained web applications using React.js and Next.js, focusing on performance and responsive design.',
      'Updated and managed website content, ensuring accuracy, consistency and alignment with client requirements.',
    ],
    tech: ['React.js', 'Next.js', 'Laravel'],
  },
  {
    // The CV gives no job title for this role — add one here if you like.
    title: 'Singer Service Plus',
    location: 'Kataragama, Sri Lanka',
    period: '2021 – 2023',
    points: [
      'Managed payment processing and work order balancing, ensuring accurate transaction handling and efficient workflow management within the web-based system.',
    ],
  },
]

export const education: TimelineEntry[] = [
  {
    title: 'BSc (Hons) in Computing and Information Systems',
    organization: 'Sabaragamuwa University of Sri Lanka',
    period: '2022 – 2026',
  },
  {
    title: 'G.C.E. Advanced Level',
    organization: 'H / Vijayabha National School',
    period: '2016 – 2019',
  },
]

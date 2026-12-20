import { cn } from '../../lib/cn'

type SectionHeadingProps = {
  id?: string
  eyebrow?: string
  title: string
  highlight: string
  description?: string
  align?: 'center' | 'left'
}

/** Two-tone heading in the style of the original site: "About <span>Me</span>". */
export function SectionHeading({ id, eyebrow, title, highlight, description, align = 'center' }: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <div className={cn('mb-12 max-w-2xl', centered && 'mx-auto text-center')}>
      {eyebrow && (
        <p className="mb-3 font-sans text-sm font-bold tracking-[0.2em] text-main uppercase">{eyebrow}</p>
      )}
      <h2 id={id} className="text-4xl leading-tight font-extrabold sm:text-5xl">
        {title} <span className="text-main">{highlight}</span>
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">{description}</p>}
    </div>
  )
}

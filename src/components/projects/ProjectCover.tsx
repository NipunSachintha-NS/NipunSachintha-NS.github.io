import { cn } from '../../lib/cn'
import type { Project } from '../../types'

/**
 * A project's screenshot, or — until one is added — a branded cover
 * built from the project's icon so cards never fall back to stock imagery.
 */
export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt ?? `Screenshot of ${project.title}`}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: project.imagePosition ?? 'top' }}
        className={cn('h-full w-full object-cover', className)}
      />
    )
  }

  const Icon = project.icon
  return (
    <span
      role="img"
      aria-label={`${project.title} cover`}
      className={cn(
        'relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-main/30 via-panel to-night',
        className,
      )}
    >
      <span aria-hidden className="absolute inset-0 bg-grid opacity-70" />
      <span aria-hidden className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-main/20 blur-2xl" />
      <span className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-main/40 bg-night/70 text-4xl text-main shadow-glow-soft">
        <Icon aria-hidden />
      </span>
    </span>
  )
}

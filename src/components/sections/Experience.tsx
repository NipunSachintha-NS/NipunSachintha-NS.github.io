import type { IconType } from 'react-icons'
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa6'
import { education, workExperience } from '../../data/experience'
import { cn } from '../../lib/cn'
import { chipStyles } from '../../lib/styles'
import type { TimelineEntry } from '../../types'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

/** Draft entries are only shown during development. */
const visible = (entry: TimelineEntry) => import.meta.env.DEV || !entry.draft

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-panel py-24 sm:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="experience-title"
            eyebrow="My journey"
            title="Experience &"
            highlight="Education"
            description="Where I've worked and what I've studied."
          />
        </Reveal>

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <ColumnTitle icon={FaBriefcase}>Work Experience</ColumnTitle>
            <Timeline entries={workExperience.filter(visible)} />
          </Reveal>

          <Reveal delay={150}>
            <ColumnTitle icon={FaGraduationCap}>Education</ColumnTitle>
            <Timeline entries={education.filter(visible)} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ColumnTitle({ icon: Icon, children }: { icon: IconType; children: string }) {
  return (
    <h3 className="mb-8 flex items-center gap-3 text-2xl font-extrabold">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-main text-lg text-night shadow-glow">
        <Icon aria-hidden />
      </span>
      {children}
    </h3>
  )
}

function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative ml-2 space-y-8 border-l-2 border-white/10">
      {entries.map((entry) => (
        <li key={`${entry.title}-${entry.period}`} className="relative pl-8">
          <span
            aria-hidden
            className={cn(
              'absolute top-1.5 -left-[0.6875rem] flex h-5 w-5 items-center justify-center rounded-full border-2 border-main',
              entry.current ? 'bg-main' : 'bg-panel',
            )}
          >
            {entry.current && <span className="absolute inset-0 animate-ping rounded-full bg-main/60" />}
          </span>

          <article
            className={cn(
              'rounded-2xl border bg-night/60 p-6 transition hover:border-main/50',
              entry.draft ? 'border-dashed border-amber-400/60' : 'border-white/5',
            )}
          >
            {entry.draft && (
              <p className="mb-3 inline-block rounded-md bg-amber-400/15 px-2 py-1 text-xs font-bold text-amber-300">
                Draft — hidden in production. Edit src/data/experience.ts
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-main/10 px-3 py-1 text-xs font-bold text-main">{entry.period}</span>
              {entry.current && (
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
                  Current
                </span>
              )}
            </div>
            <h4 className="mt-3 text-xl font-extrabold">{entry.title}</h4>
            {(entry.organization || entry.location) && (
              <p className="mt-1 text-sm font-semibold text-white/65">
                {[entry.organization, entry.location].filter(Boolean).join(' · ')}
              </p>
            )}
            {entry.summary && <p className="mt-3 text-sm leading-relaxed text-white/70">{entry.summary}</p>}
            {entry.points && (
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-white/75">
                {entry.points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-main" />
                    <p>{point}</p>
                  </li>
                ))}
              </ul>
            )}
            {entry.tech && (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                {entry.tech.map((tech) => (
                  <li key={tech} className={chipStyles}>
                    {tech}
                  </li>
                ))}
              </ul>
            )}
          </article>
        </li>
      ))}
    </ol>
  )
}

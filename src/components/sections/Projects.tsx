import { useMemo, useState } from 'react'
import { FaChevronDown, FaGithub } from 'react-icons/fa6'
import { categoryLabels, projects } from '../../data/projects'
import { profile } from '../../data/profile'
import { cn } from '../../lib/cn'
import { buttonStyles } from '../../lib/styles'
import type { Project, ProjectCategory } from '../../types'
import { ProjectCard } from '../projects/ProjectCard'
import { ProjectModal } from '../projects/ProjectModal'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

type Filter = 'all' | ProjectCategory

const INITIAL_COUNT = 6
// Only offer a filter when at least one project is in that category
const filters = (['all', 'ai', 'fullstack', 'frontend', 'research'] as Filter[]).filter(
  (f) => f === 'all' || projects.some((p) => p.categories.includes(f)),
)
const PROJECT_PARAM = 'project'

/** Keep the open project in the URL (?project=slug) so a case study can be shared directly. */
function syncProjectParam(slug: string | null) {
  const url = new URL(window.location.href)
  if (slug) url.searchParams.set(PROJECT_PARAM, slug)
  else url.searchParams.delete(PROJECT_PARAM)
  window.history.replaceState(null, '', url)
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all')
  const [showAll, setShowAll] = useState(false)
  // Open a project linked directly via ?project=slug
  const [selected, setSelected] = useState<Project | null>(() => {
    const slug = new URLSearchParams(window.location.search).get(PROJECT_PARAM)
    return projects.find((p) => p.slug === slug) ?? null
  })

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  )
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT)
  const countFor = (f: Filter) => (f === 'all' ? projects.length : projects.filter((p) => p.categories.includes(f)).length)

  const openProject = (project: Project) => {
    setSelected(project)
    syncProjectParam(project.slug)
  }
  const closeProject = () => {
    setSelected(null)
    syncProjectParam(null)
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24 sm:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="projects-title"
            eyebrow="Selected work"
            title="Featured"
            highlight="Projects"
            description="From full-stack platforms to AI agents and RAG applications. Open a project for the full case study."
          />
        </Reveal>

        <Reveal className="mb-10">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap justify-center gap-2.5">
            {filters.map((f) => {
              const active = filter === f
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-bold transition',
                    active
                      ? 'border-main bg-main text-night shadow-glow'
                      : 'border-white/10 text-white/80 hover:border-main hover:text-main',
                  )}
                >
                  {f === 'all' ? 'All' : categoryLabels[f]}
                  <span
                    className={cn(
                      'rounded-full px-2 py-0.5 text-xs',
                      active ? 'bg-night/15 text-night' : 'bg-white/10 text-white/70',
                    )}
                  >
                    {countFor(f)}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => (
            <li key={project.slug}>
              <Reveal delay={(index % 3) * 90} className="h-full">
                <ProjectCard project={project} onOpen={openProject} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {filtered.length > INITIAL_COUNT && (
            <button type="button" onClick={() => setShowAll((v) => !v)} className={buttonStyles.outline}>
              {showAll ? 'Show fewer projects' : `Show all ${filtered.length} projects`}
              <FaChevronDown aria-hidden className={cn('text-sm transition', showAll && 'rotate-180')} />
            </button>
          )}
          <a href={profile.github} target="_blank" rel="noreferrer" className={buttonStyles.ghost}>
            <FaGithub aria-hidden />
            More on GitHub
          </a>
        </div>
      </div>

      <ProjectModal project={selected} onClose={closeProject} />
    </section>
  )
}

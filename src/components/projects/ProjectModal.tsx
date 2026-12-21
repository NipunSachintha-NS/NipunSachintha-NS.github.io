import { useEffect, useRef, type ReactNode } from 'react'
import { FaArrowUpRightFromSquare, FaCheck, FaFileLines, FaGithub, FaLock, FaXmark } from 'react-icons/fa6'
import { categoryLabels } from '../../data/projects'
import { buttonStyles, chipStyles } from '../../lib/styles'
import type { ImageCredit, Project } from '../../types'
import { ProjectCover } from './ProjectCover'

type ProjectModalProps = {
  project: Project | null
  onClose: () => void
}

/** Case-study dialog. Native <dialog> provides Esc-to-close, focus containment and an inert background. */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project && !dialog.open) {
      dialog.showModal()
      document.documentElement.style.overflow = 'hidden'
    } else if (!project && dialog.open) {
      dialog.close()
    }
  }, [project])

  const handleClose = () => {
    document.documentElement.style.overflow = ''
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      // Clicking the backdrop (outside the inner panel) closes the dialog
      onClick={(event) => event.target === dialogRef.current && dialogRef.current?.close()}
      aria-labelledby="project-dialog-title"
      className="m-auto max-h-[90dvh] w-[min(60rem,calc(100%-1.5rem))] overflow-y-auto rounded-2xl border border-white/10 bg-panel p-0 text-white shadow-2xl backdrop:bg-night/80 backdrop:backdrop-blur-sm"
    >
      {project && <ProjectDetails project={project} onClose={() => dialogRef.current?.close()} />}
    </dialog>
  )
}

function ProjectDetails({ project, onClose }: { project: Project; onClose: () => void }) {
  const { links } = project
  const hasLinks = Boolean(links.repo || links.demo || links.paper)

  return (
    <div>
      <div className="relative aspect-[21/9] max-h-72 w-full overflow-hidden border-b border-white/5">
        <ProjectCover project={project} />
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close project details"
          className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-night/85 text-xl text-white backdrop-blur transition hover:bg-main hover:text-night"
        >
          <FaXmark aria-hidden />
        </button>
        {project.imageCredit && <PhotoCredit credit={project.imageCredit} />}
      </div>

      <div className="p-6 sm:p-8">
        <p className="text-xs font-bold tracking-widest text-main uppercase">
          {project.categories.map((c) => categoryLabels[c]).join(' · ')}
        </p>
        <h2 id="project-dialog-title" className="mt-2 text-3xl leading-tight font-extrabold">
          {project.title}
        </h2>
        <p className="mt-3 text-lg text-white/80">{project.tagline}</p>

        <div className="mt-8 grid gap-10 md:grid-cols-[1fr_16rem]">
          <div className="space-y-7">
            <DetailBlock title="Overview">{project.description}</DetailBlock>
            {project.problem && <DetailBlock title="The problem">{project.problem}</DetailBlock>}
            {project.solution && <DetailBlock title="The solution">{project.solution}</DetailBlock>}
            {project.role && <DetailBlock title="My role">{project.role}</DetailBlock>}
            {project.features && project.features.length > 0 && (
              <section>
                <h3 className="text-lg font-extrabold">Key features</h3>
                <ul className="mt-3 space-y-2.5">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-white/75">
                      <FaCheck aria-hidden className="mt-1 shrink-0 text-main" />
                      <p className="leading-relaxed">{feature}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {project.challenge && <DetailBlock title="Challenge & solution">{project.challenge}</DetailBlock>}
          </div>

          <aside className="space-y-7">
            <section>
              <h3 className="text-lg font-extrabold">Tech stack</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li key={tech} className={chipStyles}>
                    {tech}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-lg font-extrabold">Links</h3>
              {hasLinks ? (
                <div className="mt-3 flex flex-col gap-3">
                  {links.repo && (
                    <a href={links.repo} target="_blank" rel="noreferrer" className={buttonStyles.primary}>
                      <FaGithub aria-hidden /> View code
                    </a>
                  )}
                  {links.demo && (
                    <a href={links.demo} target="_blank" rel="noreferrer" className={buttonStyles.outline}>
                      <FaArrowUpRightFromSquare aria-hidden className="text-sm" /> Live demo
                    </a>
                  )}
                  {links.paper && (
                    <a href={links.paper} target="_blank" rel="noreferrer" className={buttonStyles.ghost}>
                      <FaFileLines aria-hidden className="text-sm" /> Read the paper
                    </a>
                  )}
                </div>
              ) : (
                <p className="mt-3 flex gap-3 rounded-xl border border-white/10 bg-night/60 p-4 text-sm leading-relaxed text-white/70">
                  <FaLock aria-hidden className="mt-0.5 shrink-0 text-main" />
                  The source for this project isn&apos;t public. Happy to walk you through it — just get in touch.
                </p>
              )}
            </section>
          </aside>
        </div>
      </div>
    </div>
  )
}

/** Attribution for licensed cover photos (e.g. Creative Commons) */
function PhotoCredit({ credit }: { credit: ImageCredit }) {
  const linkClass = 'underline decoration-white/40 underline-offset-2 hover:text-main'
  return (
    <p className="absolute bottom-2 left-3 rounded-md bg-night/80 px-2 py-1 text-[0.7rem] text-white/80 backdrop-blur">
      {credit.label ?? 'Photo'}:{' '}
      <a href={credit.source} target="_blank" rel="noreferrer" className={linkClass}>
        {credit.author}
      </a>{' '}
      ·{' '}
      <a href={credit.licenseUrl} target="_blank" rel="noreferrer license" className={linkClass}>
        {credit.license}
      </a>
      {credit.changes && <> · {credit.changes}</>}
    </p>
  )
}

function DetailBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="text-lg font-extrabold">{title}</h3>
      <p className="mt-2 leading-relaxed text-white/75">{children}</p>
    </section>
  )
}

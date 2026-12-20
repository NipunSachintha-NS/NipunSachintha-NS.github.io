import { FaArrowRight, FaArrowUpRightFromSquare, FaGithub, FaStar } from 'react-icons/fa6'
import { categoryLabels } from '../../data/projects'
import { chipStyles } from '../../lib/styles'
import type { Project } from '../../types'
import { ProjectCover } from './ProjectCover'

const MAX_CARD_TECH = 4

type ProjectCardProps = {
  project: Project
  onOpen: (project: Project) => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const extraTech = project.tech.length - MAX_CARD_TECH

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/5 bg-panel transition duration-300 hover:-translate-y-1 hover:border-main/60 hover:shadow-glow-soft">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative block aspect-[16/10] overflow-hidden"
        aria-label={`View details: ${project.title}`}
      >
        <ProjectCover project={project} className="transition duration-500 group-hover:scale-105" />
        {/* Slide-up layer from the original portfolio cards */}
        <span
          aria-hidden
          className="absolute inset-0 flex translate-y-full items-end justify-center bg-gradient-to-b from-black/10 to-main/90 pb-6 font-bold text-night transition duration-500 group-hover:translate-y-0 group-focus-visible:translate-y-0"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm">
            View details <FaArrowRight className="text-xs" />
          </span>
        </span>
        {project.featured && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-night/85 px-3 py-1 text-xs font-bold text-main backdrop-blur">
            <FaStar aria-hidden className="text-[0.65rem]" />
            Featured
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold tracking-widest text-main uppercase">
          {project.categories.map((c) => categoryLabels[c]).join(' · ')}
          {project.type && <span className="text-white/60"> · {project.type}</span>}
        </p>
        <h3 className="mt-2 text-xl leading-snug font-extrabold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/70">{project.tagline}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.tech.slice(0, MAX_CARD_TECH).map((tech) => (
            <li key={tech} className={chipStyles}>
              {tech}
            </li>
          ))}
          {extraTech > 0 && <li className={chipStyles}>+{extraTech}</li>}
        </ul>

        <div className="mt-auto flex items-center gap-2 pt-6">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="mr-auto inline-flex items-center gap-2 text-sm font-bold text-main transition hover:gap-3"
          >
            Case study <FaArrowRight aria-hidden className="text-xs" />
          </button>
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} source code on GitHub`}
              title="Source code"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-lg text-white/80 transition hover:border-main hover:text-main"
            >
              <FaGithub aria-hidden />
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} live demo`}
              title="Live demo"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/80 transition hover:border-main hover:text-main"
            >
              <FaArrowUpRightFromSquare aria-hidden />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

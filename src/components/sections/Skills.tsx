import { coreStack, skillCategories } from '../../data/skills'
import { cn } from '../../lib/cn'
import type { Skill } from '../../types'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

// The "currently learning" legend only appears when at least one skill is marked as learning.
const hasLearning = skillCategories.some((category) => category.skills.some((skill) => skill.status === 'learning'))

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-24 sm:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="skills-title"
            eyebrow="What I work with"
            title="My"
            highlight="Skills"
            description={
              hasLearning
                ? "Grouped by area. Solid tags are technologies I've used in real projects; dashed tags are ones I'm currently learning."
                : 'Technologies I use across frontend, backend, databases, DevOps and AI development.'
            }
          />
        </Reveal>

        <Reveal className="mb-10 flex flex-col items-center gap-4">
          <p className="text-sm font-bold tracking-[0.2em] text-white/50 uppercase">Core stack</p>
          <ul className="flex flex-wrap justify-center gap-3">
            {coreStack.map((name) => (
              <li
                key={name}
                className="rounded-full border-2 border-main bg-main/10 px-5 py-2 font-bold text-main shadow-[0_0_1.25rem_-0.5rem_var(--color-main)]"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            const isLast = index === skillCategories.length - 1
            return (
              <Reveal key={category.title} delay={index * 80} className={cn(isLast && 'md:col-span-2')}>
                <article className="h-full rounded-2xl border-2 border-transparent bg-panel p-6 transition duration-500 hover:scale-[1.02] hover:border-main">
                  <header className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-main/10 text-2xl text-main">
                      <Icon aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-xl font-extrabold">{category.title}</h3>
                      <p className="text-sm text-white/60">{category.description}</p>
                    </div>
                  </header>
                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <SkillTag key={skill.name} skill={skill} />
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        {hasLearning && (
          <Reveal className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-white/60">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden className="h-3.5 w-3.5 rounded-full border border-white/20 bg-night" />
              Used in real projects
            </span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden className="h-3.5 w-3.5 rounded-full border border-dashed border-main/70" />
              Currently learning
            </span>
          </Reveal>
        )}
      </div>
    </section>
  )
}

function SkillTag({ skill }: { skill: Skill }) {
  const Icon = skill.icon
  const learning = skill.status === 'learning'
  return (
    <li
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold',
        learning ? 'border-dashed border-main/60 text-white/75' : 'border-white/10 bg-night text-white/90',
      )}
    >
      {Icon && <Icon aria-hidden className="text-main" />}
      {skill.name}
      {learning && (
        <span className="rounded-full bg-main/15 px-2 py-0.5 text-[0.65rem] font-bold tracking-wide text-main uppercase">
          Learning
        </span>
      )}
    </li>
  )
}

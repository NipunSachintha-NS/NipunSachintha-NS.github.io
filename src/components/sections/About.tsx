import { FaBrain, FaCheck, FaGraduationCap, FaPaperPlane } from 'react-icons/fa6'
import { education } from '../../data/experience'
import { profile } from '../../data/profile'
import { buttonStyles } from '../../lib/styles'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  const degree = education[0]

  const facts = [
    { icon: FaGraduationCap, label: 'Education', value: degree.title, detail: degree.organization },
    { icon: FaBrain, label: 'Focus', value: profile.focus },
  ]

  return (
    <section id="about" aria-labelledby="about-title" className="bg-panel py-24 sm:py-28">
      <div className="shell grid items-start gap-14 lg:grid-cols-[1.25fr_1fr]">
        <Reveal>
          <SectionHeading id="about-title" eyebrow="Who I am" title="About" highlight="Me" align="left" />
          <div className="-mt-4 space-y-4 text-base leading-relaxed text-white/75 sm:text-lg">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className={buttonStyles.primary}>
              <FaPaperPlane aria-hidden className="text-sm" />
              Let&apos;s work together
            </a>
            <a href="#experience" className={buttonStyles.ghost}>
              View experience
            </a>
          </div>
        </Reveal>

        <Reveal delay={150} className="space-y-5">
          <ul className="grid gap-4">
            {facts.map(({ icon: Icon, label, value, detail }) => (
              <li
                key={label}
                className="flex items-start gap-4 rounded-2xl border border-white/5 bg-night/60 p-5 transition hover:border-main/50"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-main/10 text-xl text-main">
                  <Icon aria-hidden />
                </span>
                <div>
                  <h3 className="text-xs font-bold tracking-widest text-white/60 uppercase">{label}</h3>
                  <p className="mt-1 font-sans font-bold">{value}</p>
                  {detail && <p className="text-sm text-white/60">{detail}</p>}
                </div>
              </li>
            ))}
          </ul>

          <div className="rounded-2xl border border-main/25 bg-gradient-to-br from-main/10 to-transparent p-6">
            <h3 className="text-lg font-extrabold">How I work</h3>
            <ul className="mt-4 space-y-4">
              {profile.approach.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <FaCheck aria-hidden className="mt-1 shrink-0 text-main" />
                  <p className="text-sm leading-relaxed text-white/75">
                    <strong className="font-sans font-bold text-white">{item.title}.</strong> {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

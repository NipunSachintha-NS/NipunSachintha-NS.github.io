import { FaArrowRight } from 'react-icons/fa6'
import { services } from '../../data/services'
import { buttonStyles, chipStyles } from '../../lib/styles'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-panel py-24 sm:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="services-title"
            eyebrow="What I can do for you"
            title="My"
            highlight="Services"
            description="From a single feature to a complete product — frontend, backend, full-stack and AI."
          />
        </Reveal>

        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <li key={service.title}>
                <Reveal delay={index * 90} className="h-full">
                  <article className="flex h-full flex-col items-center rounded-2xl border-2 border-night bg-night/60 px-6 pt-9 pb-8 text-center transition duration-500 hover:scale-[1.02] hover:border-main">
                    <Icon aria-hidden className="text-6xl text-main" />
                    <h3 className="mt-6 text-xl font-extrabold">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">{service.description}</p>
                    <ul className="mt-auto flex flex-wrap justify-center gap-2 pt-6" aria-label="Technologies">
                      {service.tech.map((tech) => (
                        <li key={tech} className={chipStyles}>
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-3xl border border-main/30 bg-gradient-to-r from-main/15 via-night/60 to-main/10 px-6 py-10 text-center sm:px-12">
            <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
            <div className="relative">
              <h3 className="text-2xl font-extrabold sm:text-3xl">
                Have a project or role in mind? <span className="text-main">Let&apos;s talk.</span>
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-white/70">
                Tell me about what you&apos;re building — I&apos;ll get back to you as soon as I can.
              </p>
              <a href="#contact" className={`${buttonStyles.primary} mt-7`}>
                Get in touch <FaArrowRight aria-hidden className="text-sm" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

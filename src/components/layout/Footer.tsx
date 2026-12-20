import { FaDownload, FaEnvelope } from 'react-icons/fa6'
import { navLinks, primarySocials, profile } from '../../data/profile'
import { socialIconStyles } from '../../lib/styles'

type SectionId = (typeof navLinks)[number]['id']

const linkGroups: { title: string; ids: SectionId[] }[] = [
  { title: 'Quick links', ids: ['home', 'about', 'skills', 'contact'] },
  { title: 'My work', ids: ['experience', 'projects', 'services'] },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-panel">
      <div className="shell grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_auto]">
        <div className="md:col-span-2 lg:col-span-1">
          <a href="#home" className="text-2xl font-extrabold tracking-tight">
            {profile.firstName}
            <span className="text-main">.</span>
          </a>
          <p className="mt-4 max-w-sm leading-relaxed text-white/70">{profile.coreMessage}</p>
          <ul className="mt-6 flex flex-wrap gap-3" aria-label="Social links">
            {primarySocials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  title={label}
                  className={socialIconStyles}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <Icon aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6">
          {linkGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-bold tracking-widest text-white/50 uppercase">{group.title}</h2>
              <ul className="mt-4 space-y-2.5 font-semibold">
                {navLinks
                  .filter((link) => group.ids.includes(link.id))
                  .map((link) => (
                    <li key={link.id}>
                      <a href={`#${link.id}`} className="text-white/80 transition hover:text-main">
                        {link.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="md:justify-self-end">
          <h2 className="text-sm font-bold tracking-widest text-white/50 uppercase">Get in touch</h2>
          <ul className="mt-4 space-y-3 font-semibold text-white/80">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 break-all hover:text-main">
                <FaEnvelope aria-hidden className="shrink-0 text-main" />
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.cvUrl} download className="inline-flex items-center gap-3 hover:text-main">
                <FaDownload aria-hidden className="shrink-0 text-main" />
                Download CV
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="shell">
          {/* Mobile: keep the text clear of the fixed back-to-top button in the bottom-right corner */}
          <p className="py-6 pr-16 text-sm text-white/55 sm:pr-0">
            &copy; {year} {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

import { useEffect, useState } from 'react'
import { FaBars, FaDownload, FaXmark } from 'react-icons/fa6'
import { navLinks, profile, sectionIds } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolled } from '../../hooks/useScrolled'
import { cn } from '../../lib/cn'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled(24)
  const active = useActiveSection(sectionIds)

  // Close the mobile menu with Escape, or when the viewport grows to desktop size.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false)
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onResize = () => desktop.matches && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  const linkClass = (id: string) =>
    cn(
      'relative font-bold transition-colors hover:text-main',
      active === id ? 'text-main' : 'text-white/85',
    )

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300',
        scrolled || menuOpen
          ? 'bg-night/85 shadow-[0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-md'
          : 'bg-transparent',
      )}
    >
      <div className="shell flex h-18 items-center justify-between gap-6">
        <a href="#home" className="text-2xl font-extrabold tracking-tight" onClick={() => setMenuOpen(false)}>
          {profile.firstName}
          <span className="text-main">.</span>
          <span className="sr-only"> — {profile.name}, home</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.95rem]">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={linkClass(link.id)}
                  aria-current={active === link.id ? 'location' : undefined}
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={cn(
                      'absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-main transition-all duration-300',
                      active === link.id ? 'w-full' : 'w-0',
                    )}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={profile.cvUrl}
            download
            className="hidden items-center gap-2 rounded-full border-2 border-main px-4 py-1.5 text-sm font-bold text-main transition hover:bg-main hover:text-night hover:shadow-glow sm:inline-flex"
          >
            <FaDownload aria-hidden className="text-xs" />
            Download CV
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-3xl text-white transition hover:text-main lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!menuOpen}
        className="border-t border-white/5 bg-night/95 shadow-2xl shadow-black/40 backdrop-blur-md lg:hidden"
      >
        <ul className="shell flex flex-col py-4">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className={cn('block py-3 text-xl', linkClass(link.id))}
                aria-current={active === link.id ? 'location' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-3 sm:hidden">
            <a
              href={profile.cvUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border-2 border-main px-5 py-2 font-bold text-main"
            >
              <FaDownload aria-hidden className="text-sm" />
              Download CV
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

import { FaArrowRight, FaDownload, FaPaperPlane } from 'react-icons/fa6'
import profileImage from '../../assets/profile-cutout.webp'
import { primarySocials, profile } from '../../data/profile'
import { buttonStyles, socialIconStyles } from '../../lib/styles'

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative isolate flex min-h-svh items-center overflow-hidden pt-32 pb-20 sm:pt-36 lg:pt-24"
    >
      {/* Decorative background */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />
      <div aria-hidden className="absolute -top-40 -right-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-main/15 blur-3xl" />
      <div aria-hidden className="absolute -bottom-48 -left-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-main/10 blur-3xl" />

      <div className="shell grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-2xl font-bold sm:text-3xl">Hi, I&apos;m</p>
          <h1 className="mt-1 text-5xl leading-[1.1] font-extrabold tracking-tight sm:text-6xl xl:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-2xl font-bold sm:text-3xl">
            {profile.roleLine.lead}{' '}
            <span className="whitespace-nowrap text-main">{profile.roleLine.highlight}</span>
          </p>

          <p className="mt-6 max-w-xl border-l-4 border-main pl-4 text-lg font-semibold text-white/90 sm:text-xl">
            {profile.tagline}
          </p>
          <p className="mt-5 max-w-xl leading-relaxed text-white/70">{profile.heroIntro}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className={buttonStyles.primary}>
              View Projects
              <FaArrowRight aria-hidden className="text-sm" />
            </a>
            <a href={profile.cvUrl} download className={buttonStyles.outline}>
              <FaDownload aria-hidden className="text-sm" />
              Download CV
            </a>
            <a href="#contact" className={buttonStyles.ghost}>
              <FaPaperPlane aria-hidden className="text-sm" />
              Contact Me
            </a>
          </div>

          <ul className="mt-9 flex items-center gap-4" aria-label="Find me online">
            {primarySocials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  className={socialIconStyles}
                  aria-label={label}
                  title={label}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <Icon aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <HeroPortrait />
      </div>
    </section>
  )
}

function HeroPortrait() {
  return (
    // Stacked layout (below lg): photo first, then the intro text
    <div className="relative order-first mx-auto w-full max-w-[19rem] sm:max-w-sm lg:order-none lg:max-w-md">
      <div className="relative aspect-square">
        {/* Decorative outer ring */}
        <div aria-hidden className="absolute -inset-4 rounded-full border border-dashed border-main/30" />
        {/* Backdrop in the site colours: blue glow fading into navy */}
        <div
          aria-hidden
          className="absolute inset-0 overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_30%,rgb(89_178_244/0.55),rgb(38_43_64)_62%,rgb(25_31_54))] shadow-[0_0_5rem_-1rem_rgb(89_178_244/0.75)] ring-2 ring-main/70"
        >
          <div className="absolute inset-0 bg-grid opacity-60" />
        </div>
        {/* Clip the bottom of the cut-out to the circle and let the head rise above it */}
        <div className="absolute inset-0 [clip-path:inset(-60%_0_0_0_round_0_0_50%_50%)]">
          <img
            src={profileImage}
            alt={`Portrait of ${profile.name}`}
            width={816}
            height={816}
            fetchPriority="high"
            className="absolute bottom-0 left-1/2 w-[116%] max-w-none -translate-x-1/2"
          />
        </div>
      </div>
    </div>
  )
}

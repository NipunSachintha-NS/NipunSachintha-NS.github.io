/**
 * Button styles, based on the original site's `.btn`:
 * rounded pill, main-colour fill, glow that fades on hover.
 */
const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-bold tracking-wide transition duration-300 disabled:opacity-60'

export const buttonStyles = {
  primary: `${base} bg-main text-night shadow-glow hover:shadow-none hover:bg-main/90`,
  outline: `${base} border-2 border-main text-main hover:bg-main hover:text-night hover:shadow-glow`,
  ghost: `${base} border-2 border-white/15 text-white hover:border-main hover:text-main`,
} as const

/** Circular social icon, as in the original hero. */
export const socialIconStyles =
  'inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-main text-lg text-main transition duration-300 hover:bg-main hover:text-night hover:shadow-glow'

/** Small technology tag. */
export const chipStyles =
  'inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80'

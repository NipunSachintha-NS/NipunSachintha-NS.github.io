import { FaAngleUp } from 'react-icons/fa6'
import { useScrolled } from '../../hooks/useScrolled'
import { cn } from '../../lib/cn'

/** Floating "back to top" button, styled like the original footer icon. */
export function BackToTop() {
  const visible = useScrolled(700)

  return (
    <a
      href="#home"
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        'fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-main text-2xl text-night shadow-glow transition duration-300 hover:-translate-y-1 sm:right-8 sm:bottom-8',
        visible ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <FaAngleUp />
    </a>
  )
}

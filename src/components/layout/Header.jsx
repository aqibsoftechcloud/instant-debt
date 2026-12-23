import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { mainLinks } from '@/config/navigation'
import { useSmoothScroll } from '@/context/smoothScroll'
import { navEnd } from '@/lib/nav'
import Logo from './Logo'
import MobileMenu from './MobileMenu'

const linkCls = 'relative inline-flex min-h-11 items-center px-1 text-[0.9375rem] font-medium text-foreground transition-colors hover:text-accent-text'

/** minimal: logo only (used on the thank-you page). */
export default function Header({ minimal = false }) {
  const { lenis } = useSmoothScroll()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const close = useCallback(() => setOpen(false), [])

  // Lock page scroll behind the open mobile menu.
  useEffect(() => {
    if (!open) return undefined
    lenis?.stop()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
      lenis?.start()
    }
  }, [open, lenis])

  // Menu is hidden at desktop widths; make sure it cannot stay "open" after resizing.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const h = () => mq.matches && setOpen(false)
    mq.addEventListener('change', h)
    return () => mq.removeEventListener('change', h)
  }, [])

  if (minimal) {
    return (
      <header className="h-20 bg-white md:h-[127px]">
        <div className="container-page flex h-full items-center">
          <Link to="/" aria-label="IDMS - home">
            <Logo className="h-12 md:h-[75px] lg:h-[75px]" />
          </Link>
        </div>
      </header>
    )
  }

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-border bg-paper lg:h-[4.5rem]">
      <div className="container-page flex h-full items-center justify-between gap-6">
        <Link to="/" aria-label="IDMS - home" className="shrink-0" onClick={close}>
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-10">
          {mainLinks.map((l) => (
            <NavLink key={l.label} to={l.to} end={navEnd(l, pathname)} className={({ isActive }) => cn(linkCls, isActive && 'text-heading')}>
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && <span aria-hidden="true" className="absolute inset-x-1 bottom-1.5 h-0.5 bg-red-600" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
          className="inline-flex size-11 items-center justify-center text-heading lg:hidden"
        >
          {open ? <X aria-hidden="true" size={26} /> : <Menu aria-hidden="true" size={26} />}
        </button>
      </div>
      <MobileMenu open={open} onClose={close} toggleRef={toggle} />
    </header>
  )
}

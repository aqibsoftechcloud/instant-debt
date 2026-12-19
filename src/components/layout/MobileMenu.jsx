import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { mainLinks } from '@/config/navigation'

/** Full-screen mobile/tablet navigation panel with expandable Services, focus trap, Esc to close. */
export default function MobileMenu({ open, onClose, toggleRef }) {
  const panel = useRef(null)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const focusables = () => [toggleRef.current, ...panel.current.querySelectorAll('a[href], button:not([disabled])')].filter(Boolean)
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); toggleRef.current?.focus() }
      if (e.key === 'Tab') {
        const f = focusables()
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose, toggleRef])

  const row = 'flex min-h-14 w-full items-center justify-between border-b border-border py-3 font-display text-[1.75rem] leading-tight text-heading'

  return (
    <div
      id="mobile-menu"
      ref={panel}
      data-surface="deep"
      data-lenis-prevent
      inert={!open}
      aria-hidden={!open}
      className={cn(
        'fixed inset-x-0 bottom-0 top-16 z-20 overflow-y-auto bg-background text-foreground transition-[opacity,visibility] duration-300 lg:hidden',
        open ? 'visible opacity-100' : 'invisible opacity-0',
      )}
    >
      <nav aria-label="Mobile" className="container-page pb-10 pt-4">
        <ul>
          {mainLinks.map((l) =>
            l.children ? (
              <li key={l.label}>
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="mobile-services"
                  onClick={() => setServicesOpen((o) => !o)}
                  className={row}
                >
                  {l.label}
                  <ChevronDown aria-hidden="true" size={24} className={cn('transition-transform duration-300', servicesOpen && 'rotate-180')} />
                </button>
                <ul
                  id="mobile-services"
                  inert={!servicesOpen}
                  className={cn('grid transition-[grid-template-rows] duration-300', servicesOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
                >
                  <li className="overflow-hidden">
                    <ul className="py-2">
                      {l.children.map((c) => (
                        <li key={c.label}>
                          <Link to={c.to} onClick={onClose} className="flex min-h-12 items-center py-2 pl-4 text-lg text-muted-foreground hover:text-foreground">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                </ul>
              </li>
            ) : (
              <li key={l.label}>
                <NavLink to={l.to} end={l.end} onClick={onClose} className={({ isActive }) => cn(row, isActive && 'text-accent-text')}>
                  {l.label}
                </NavLink>
              </li>
            ),
          )}
        </ul>
      </nav>
    </div>
  )
}

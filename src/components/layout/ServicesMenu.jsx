import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const linkBase =
  'relative inline-flex min-h-11 items-center px-1 text-[0.9375rem] font-medium text-foreground transition-colors hover:text-accent-text'

/** Desktop "Services" disclosure menu: hover (pointer devices) + click + keyboard (Enter/Space, ArrowDown, Esc). */
export default function ServicesMenu({ item, active }) {
  const [open, setOpen] = useState(false)
  const wrap = useRef(null)
  const btn = useRef(null)
  const timer = useRef(null)
  const byHover = useRef(false) // opened by pointer hover: a click then keeps it open instead of toggling it shut
  const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches

  const openNow = () => { clearTimeout(timer.current); byHover.current = true; setOpen(true) }
  const closeSoon = () => { clearTimeout(timer.current); timer.current = setTimeout(() => { byHover.current = false; setOpen(false) }, 140) }
  const onClick = () => {
    if (byHover.current) { byHover.current = false; return }
    setOpen((o) => !o)
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && open) {
      setOpen(false)
      btn.current?.focus()
    }
    if (e.key === 'ArrowDown' && e.target === btn.current) {
      e.preventDefault()
      setOpen(true)
      setTimeout(() => wrap.current?.querySelector('a')?.focus(), 60)
    }
  }

  return (
    <div
      ref={wrap}
      className="relative"
      onMouseEnter={() => canHover() && openNow()}
      onMouseLeave={() => canHover() && closeSoon()}
      onKeyDown={onKeyDown}
      onBlur={(e) => { if (!wrap.current?.contains(e.relatedTarget)) setOpen(false) }}
    >
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="services-menu"
        onClick={onClick}
        className={cn(linkBase, 'gap-1', active && 'text-heading')}
      >
        {item.label}
        <ChevronDown aria-hidden="true" size={16} className={cn('transition-transform duration-300', open && 'rotate-180')} />
        {active && <span aria-hidden="true" className="absolute inset-x-1 bottom-1.5 h-0.5 bg-red-600" />}
      </button>

      <ul
        id="services-menu"
        inert={!open}
        className={cn(
          'absolute left-1/2 top-full z-30 w-80 -translate-x-1/2 border border-border bg-white p-2 shadow-overlay transition duration-200',
          open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-1 opacity-0',
        )}
      >
        {item.children.map((c) => (
          <li key={c.label}>
            <Link
              to={c.to}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 transition-colors hover:bg-mist focus-visible:bg-mist"
            >
              <span className="block font-medium text-heading">{c.label}</span>
              <span className="block text-sm text-muted-foreground">{c.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

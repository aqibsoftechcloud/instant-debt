import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { site } from '@/config/site'
import { useSmoothScroll } from '@/context/smoothScroll'
import { cn } from '@/lib/utils'

const WHATSAPP_MESSAGE = 'Hello, I would like to know more about your debt settlement services.'
const SHOW_AFTER_PX = 300

// Official WhatsApp glyph (Simple Icons, CC0). Drawn white on the brand-green button.
function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

const fabCls =
  'group relative inline-flex size-12 items-center justify-center rounded-full text-white shadow-[0_4px_14px_rgb(12_16_34/0.28)] transition-[transform,box-shadow,background-color] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgb(12_16_34/0.34)] active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-offset-4'

function Tip({ children }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-control bg-navy-950 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-overlay transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
      {children}
    </span>
  )
}

/**
 * Global floating actions, bottom-right. WhatsApp (top) renders only when site.contact.whatsapp is configured.
 * Scroll-to-top (bottom) appears after 300px of scrolling. Its slot is always reserved, so the WhatsApp button never moves.
 */
export default function FloatingActions() {
  const whatsapp = (site.contact.whatsapp || '').replace(/\D/g, '')
  const { lenis } = useSmoothScroll()
  const [show, setShow] = useState(false)
  const [overForm, setOverForm] = useState(false)
  const box = useRef(null)
  const { pathname } = useLocation()

  // Scroll position drives the scroll-to-top button. The pair fades out while it would sit on top of a form (never covers a field or submit button).
  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      setShow(window.scrollY > SHOW_AFTER_PX)
      const me = box.current?.getBoundingClientRect()
      if (!me) return
      const pad = 12
      setOverForm(
        [...document.forms].some((f) => {
          const r = f.getBoundingClientRect()
          return r.width > 0 && r.left < me.right + pad && r.right > me.left - pad && r.top < me.bottom + pad && r.bottom > me.top - pad
        }),
      )
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(check) }
    check()
    const late = setTimeout(check, 500) // after a route change has rendered its forms
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      clearTimeout(late)
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname])

  const toTop = () => {
    if (lenis) lenis.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }

  return (
    <div ref={box} aria-hidden={overForm ? true : undefined} inert={overForm ? true : undefined} className={cn('pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-10 flex flex-col items-center gap-3 sm:right-5 md:bottom-6 md:right-6 transition-opacity duration-200', overForm && 'invisible opacity-0')}>
      {whatsapp && (
        <a
          href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp (opens in a new tab)"
          className={cn(fabCls, 'pointer-events-auto bg-[#25D366] hover:bg-[#20bd5a]')}
        >
          <WhatsAppIcon className="size-7" />
          <Tip>Chat on WhatsApp</Tip>
        </a>
      )}
      <div className="size-12">
        <button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          tabIndex={show ? 0 : -1}
          aria-hidden={show ? undefined : true}
          className={cn(
            fabCls,
            'bg-red-600 hover:bg-red-700',
            show ? 'pointer-events-auto translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0',
          )}
        >
          <ArrowUp aria-hidden="true" size={22} strokeWidth={2.25} />
          <Tip>Back to top</Tip>
        </button>
      </div>
    </div>
  )
}

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play, Star } from 'lucide-react'
import { motion } from 'motion/react'
import { useReducedMotionSsr } from '@/lib/ssrSafe'
import { cn } from '@/lib/utils'
import Reveal from '@/components/motion/Reveal'
import { testimonials } from '@/content/home'

const pad = (n) => String(n).padStart(2, '0')

const AUTOPLAY_MS = 6000

/**
 * Client reviews carousel. Native scroll-snap track = real touch swipe, trackpad and keyboard scrolling;
 * prev/next buttons and pagination dots drive the same track. Full review text is always shown (never truncated).
 * Dark navy band separates it from the light sections above and below.
 */
export default function Testimonials() {
  const items = testimonials.items
  const reduce = useReducedMotionSsr()
  const track = useRef(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false) // user pressed pause
  const [hold, setHold] = useState(false) // pointer / focus is inside the carousel
  const playing = !reduce && !paused && !hold
  const indexRef = useRef(0)
  useEffect(() => { indexRef.current = index }, [index])

  const cards = () => Array.from(track.current?.children ?? [])

  // Scroll so the chosen card sits at the track's start edge (matches snap alignment).
  const go = useCallback((i) => {
    const t = track.current
    const el = Array.from(t?.children ?? [])[Math.max(0, Math.min(items.length - 1, i))]
    if (!t || !el) return
    const padLeft = parseFloat(getComputedStyle(t).paddingLeft) || 0
    t.scrollTo({ left: el.offsetLeft - padLeft, behavior: reduce ? 'auto' : 'smooth' })
  }, [items.length, reduce])

  // Auto-advance horizontally, looping. Stops on hover/focus/touch, via the pause button, and under reduced motion.
  useEffect(() => {
    if (!playing) return undefined
    const id = setInterval(() => go((indexRef.current + 1) % items.length), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [playing, go, items.length])

  const onScroll = () => {
    const t = track.current
    if (!t) return
    const atEnd = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4
    if (atEnd) return setIndex(items.length - 1)
    const left = t.getBoundingClientRect().left
    let best = 0
    let bestDist = Infinity
    cards().forEach((c, i) => {
      const d = Math.abs(c.getBoundingClientRect().left - left)
      if (d < bestDist) { best = i; bestDist = d }
    })
    setIndex(best)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1) }
  }

  const btn =
    'inline-flex size-12 items-center justify-center rounded-button border border-navy-700 text-white transition-colors duration-300 hover:bg-white hover:text-navy-600 disabled:pointer-events-none disabled:opacity-35'

  return (
    <section data-surface="dark" aria-labelledby="testimonials-title" className="section-y overflow-hidden bg-background text-foreground">
      <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
        {/* Heading column */}
        <Reveal className="lg:col-span-4 lg:row-start-1">
          <p className="eyebrow mb-3">Client reviews</p>
          <h2 id="testimonials-title" className="text-h2 font-display font-medium">{testimonials.heading}</h2>
          <p aria-hidden="true" className="mt-8 hidden items-baseline gap-2 font-display lg:flex">
            <span className="text-6xl font-medium leading-none text-white">{pad(index + 1)}</span>
            <span className="text-xl text-muted-foreground">/ {pad(items.length)}</span>
          </p>
        </Reveal>

        {/* Track */}
        <Reveal delay={0.1} className="min-w-0 lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
          <div
            ref={track}
            onScroll={onScroll}
            onKeyDown={onKeyDown}
            onMouseEnter={() => setHold(true)}
            onMouseLeave={() => setHold(false)}
            onFocus={() => setHold(true)}
            onBlur={() => setHold(false)}
            onTouchStart={() => setHold(true)}
            onTouchEnd={() => setTimeout(() => setHold(false), 4000)}
            role="group"
            aria-roledescription="carousel"
            aria-label="Client reviews"
            tabIndex={0}
            className="relative -mx-5 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-smooth px-5 pb-2 [scrollbar-width:none] scroll-px-5 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: 'none' }}
          >
            {items.map((t, i) => (
              <motion.figure
                key={t.author}
                initial={{ opacity: 0, x: 56 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 2) * 0.1 }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${items.length}`}
                className="group flex w-[88%] shrink-0 snap-start flex-col rounded-card border border-navy-700 bg-navy-800 p-5 transition-colors duration-300 ease-out hover:border-navy-600 hover:bg-navy-600 sm:w-[26rem] sm:p-6 lg:w-[34rem]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span aria-hidden="true" className="block font-display text-[3.25rem] leading-[0.7] text-red-300">&ldquo;</span>
                  <p className="flex gap-0.5 pt-0.5" role="img" aria-label="Rated 5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, k) => (
                      <Star key={k} aria-hidden="true" size={16} strokeWidth={1.5} className="fill-[#FBBF24] text-[#FBBF24]" />
                    ))}
                  </p>
                </div>
                <blockquote className="mt-3 space-y-2.5 text-[0.9375rem] leading-relaxed text-navy-200 transition-colors duration-300 group-hover:text-white">
                  {t.quote.map((p, k) => <p key={k}>{p}</p>)}
                </blockquote>
                <figcaption className="mt-auto pt-5">
                  <span className="block border-t border-navy-700 pt-4 transition-colors duration-300 group-hover:border-white/25">
                    <span className="block font-display text-[1.25rem] font-medium leading-tight text-white">{t.author}</span>
                    <span className="mt-1 block text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-navy-300 transition-colors duration-300 group-hover:text-navy-200">Client review</span>
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </Reveal>

        {/* Controls */}
        <div className="flex items-center justify-between gap-4 lg:col-span-4 lg:row-start-2 lg:self-end lg:justify-start lg:gap-6">
          <div className="flex gap-2">
            <button type="button" aria-label="Previous review" disabled={index === 0} onClick={() => go(index - 1)} className={btn}>
              <ArrowLeft aria-hidden="true" size={20} />
            </button>
            <button type="button" aria-label="Next review" disabled={index === items.length - 1} onClick={() => go(index + 1)} className={btn}>
              <ArrowRight aria-hidden="true" size={20} />
            </button>
          </div>
          <ul className="flex items-center">
            {items.map((t, i) => (
              <li key={t.author}>
                <button
                  type="button"
                  aria-label={`Show review ${i + 1} of ${items.length}, ${t.author}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                  className="group/dot inline-flex size-6 items-center justify-center"
                >
                  <span className={cn('block h-2 transition-all duration-300', i === index ? 'w-6 bg-red-600' : 'w-2 bg-navy-300/60 group-hover/dot:bg-white')} />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume automatic sliding' : 'Pause automatic sliding'}
            className={cn(btn, 'ml-auto lg:ml-0', reduce && 'hidden')}
          >
            {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
          </button>
        </div>
      </div>
    </section>
  )
}

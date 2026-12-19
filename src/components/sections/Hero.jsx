import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import Button from '@/components/ui/Button'
import Reveal from '@/components/motion/Reveal'
import LeadForm from '@/components/forms/LeadForm'
import { hero } from '@/content/home'
import { site } from '@/config/site'
import { useSmoothScroll } from '@/context/smoothScroll'

/** Decorative brand arc (an original line, NOT the logo). GSAP ScrollTrigger retracts it as the hero scrolls away. */
function HeroArc({ sectionRef }) {
  const path = useRef(null)
  const reduce = useReducedMotion()
  const { lenis } = useSmoothScroll()

  useEffect(() => {
    if (reduce) return undefined
    let ctx
    let cancelled = false
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      if (lenis) lenis.on('scroll', ScrollTrigger.update)
      ctx = gsap.context(() => {
        gsap.to(path.current, {
          strokeDashoffset: 1,
          ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
    })
    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [reduce, lenis, sectionRef])

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 800 700"
      preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute right-0 top-0 h-[calc(100%-9rem)] w-full opacity-25 [mask-image:linear-gradient(to_bottom,#000_72%,transparent)] lg:w-[62%] lg:opacity-100"
    >
      <g fill="none" stroke="var(--color-navy-700)" strokeWidth="1">
        <circle cx="820" cy="720" r="300" />
        <circle cx="820" cy="720" r="470" />
        <circle cx="820" cy="720" r="640" />
      </g>
      <path
        ref={path}
        d="M-40 650 C 230 640 430 430 570 250 S 760 50 860 20"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset="0"
        fill="none"
        stroke="var(--color-red-600)"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Hero() {
  const ref = useRef(null)
  return (
    <section ref={ref} data-surface="dark" className="relative overflow-hidden bg-background text-foreground">
      <HeroArc sectionRef={ref} />
      <div className="container-page relative pb-14 pt-14 md:pt-20 lg:pb-20 lg:pt-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal y={10}>
              <p className="eyebrow">Debt settlement in Dubai &amp; the UAE</p>
            </Reveal>
            <Reveal as="h1" delay={0.08} className="mt-6 max-w-3xl font-display text-[clamp(2.5rem,1.1rem+4.4vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.025em]">
              Take Control of Your <em className="font-medium italic text-accent-text">Financial Future</em>
            </Reveal>
            <Reveal as="p" delay={0.18} className="mt-7 max-w-2xl text-lead text-muted-foreground">
              {hero.description}
            </Reveal>
            <Reveal delay={0.28} className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button to="/#consultation" arrow>Get Free Consultation</Button>
              <Button to="/#services" variant="secondary">Explore Our Services</Button>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-5">
            <LeadForm
              id="consultation"
              source="home-hero"
              heading="Start with a conversation"
              className="shadow-overlay"
            />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-14 lg:mt-20">
          <ul className="grid border-t border-border sm:grid-cols-3">
            {site.trust.map((t, i) => (
              <li
                key={t.figure}
                className={`py-6 sm:py-8 ${i > 0 ? 'border-t border-border sm:border-l sm:border-t-0 sm:pl-8' : ''} ${i < 2 ? 'sm:pr-8' : ''}`}
              >
                <p className="font-display text-[2.5rem] font-medium leading-none text-heading md:text-5xl">{t.figure}</p>
                <p className="mt-3 text-[0.9375rem] font-medium text-foreground">
                  {t.label}
                  {t.detail && <span className="text-muted-foreground"> &mdash; {t.detail}</span>}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

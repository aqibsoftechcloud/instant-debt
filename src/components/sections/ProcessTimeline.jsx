import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useReducedMotionSsr } from '@/lib/ssrSafe'
import { cn } from '@/lib/utils'

/**
 * Vertical step timeline. As the visitor scrolls, each step's node lights up when it reaches the
 * reading line and the connector below it fills with brand navy. Reduced motion: everything shown filled.
 */
function Step({ step, index, last, reduced }) {
  const ref = useRef(null)
  const [reached, setReached] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 62%', 'end 62%'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setReached(v > 0))
  const on = reduced || reached

  return (
    <li ref={ref} className="relative grid grid-cols-[2.75rem_1fr] gap-4 pb-8 last:pb-0 md:gap-6 md:pb-10">
      {!last && (
        <span aria-hidden="true" className="absolute left-[1.375rem] top-11 -ml-px h-[calc(100%-2.75rem)] w-0.5 bg-border">
          <motion.span
            className="block size-full origin-top bg-navy-600"
            style={reduced ? undefined : { scaleY: scrollYProgress }}
          />
        </span>
      )}
      <span
        aria-hidden="true"
        className={cn(
          'relative z-10 inline-flex size-11 items-center justify-center rounded-full border-2 font-display text-base font-medium transition-colors duration-300',
          on
            ? last ? 'border-red-600 bg-red-600 text-white' : 'border-navy-600 bg-navy-600 text-white'
            : 'border-border bg-white text-navy-600',
        )}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="pt-1">
        <span className="inline-block bg-mist px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-navy-600">Step {index + 1}</span>
        <h3 className="mt-2 text-h3 font-display font-medium">{step.title}</h3>
        <p className="mt-2 max-w-2xl text-muted-foreground">{step.text}</p>
      </div>
    </li>
  )
}

export default function ProcessTimeline({ steps }) {
  const reduced = useReducedMotionSsr()
  return (
    <ol>
      {steps.map((s, i) => <Step key={s.title} step={s} index={i} last={i === steps.length - 1} reduced={reduced} />)}
    </ol>
  )
}

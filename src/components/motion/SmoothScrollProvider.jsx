import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { SmoothScrollContext } from '@/context/smoothScroll'

/**
 * Lenis smooth scrolling. Loaded lazily AFTER first paint, skipped entirely under
 * prefers-reduced-motion, and only affects wheel scrolling (touch stays native).
 */
export default function SmoothScrollProvider({ children }) {
  const reduce = useReducedMotion()
  const [lenis, setLenis] = useState(null)

  useEffect(() => {
    if (reduce) return undefined
    let instance
    let raf
    let cancelled = false
    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return
      instance = new Lenis({ lerp: 0.1, wheelMultiplier: 1 })
      const tick = (t) => {
        instance.raf(t)
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
      setLenis(instance)
    })
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      instance?.destroy()
      setLenis(null)
    }
  }, [reduce])

  return <SmoothScrollContext.Provider value={{ lenis }}>{children}</SmoothScrollContext.Provider>
}

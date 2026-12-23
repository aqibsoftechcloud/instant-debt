import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { MotionConfig, motion } from 'motion/react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/ui/FloatingActions'
import SmoothScrollProvider from '@/components/motion/SmoothScrollProvider'
import { useSmoothScroll } from '@/context/smoothScroll'

/** On navigation: scroll to top / hash target and move focus to <main> for keyboard + screen-reader users. */
function RouteEffects({ mainRef }) {
  const { pathname, hash, key } = useLocation()
  const { lenis } = useSmoothScroll()
  useEffect(() => {
    if (key === 'default' && !hash) return // initial load: browser defaults
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) {
      lenis ? lenis.scrollTo(target) : target.scrollIntoView()
    } else {
      lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0)
      mainRef.current?.focus({ preventScroll: true })
    }
  }, [pathname, hash, key, lenis, mainRef])
  return null
}

function Shell() {
  const location = useLocation()
  const mainRef = useRef(null)
  const minimal = location.pathname === '/thank-you' // logo-only header, no footer
  return (
    <>
      <a
        href="#main"
        className="absolute left-4 top-0 z-50 -translate-y-full bg-white px-4 py-3 font-semibold text-heading shadow-overlay focus:translate-y-4"
      >
        Skip to main content
      </a>
      <Header minimal={minimal} />
      <RouteEffects mainRef={mainRef} />
      <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
        <motion.div
          key={location.pathname}
          initial={location.key === 'default' ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.div>
      </main>
      {!minimal && <Footer />}
      <FloatingActions />
    </>
  )
}

export default function MainLayout() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <Shell />
      </SmoothScrollProvider>
    </MotionConfig>
  )
}

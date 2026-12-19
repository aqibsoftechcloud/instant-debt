import { useSyncExternalStore } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const noop = () => () => {}
/** false during SSR/prerender and hydration, true on the client afterwards. */
const useIsClient = () => useSyncExternalStore(noop, () => true, () => false)

/**
 * Subtle one-time entrance (fade + small rise). Progressive enhancement:
 * server/no-JS output and reduced-motion users get fully visible content; only the
 * client arms the animation.
 */
export default function Reveal({ as = 'div', delay = 0, y = 18, className, children, ...props }) {
  const reduce = useReducedMotion()
  const armed = useIsClient() && !reduce
  const Tag = motion[as]
  if (!armed) return <Tag className={className} {...props}>{children}</Tag>
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      {...props}
    >
      {children}
    </Tag>
  )
}

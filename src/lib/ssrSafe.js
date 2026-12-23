import { useSyncExternalStore } from 'react'
import { useReducedMotion } from 'motion/react'

const noop = () => () => {}

/** false while prerendering and during hydration, true on the client afterwards (no hydration mismatch). */
export const useIsClient = () => useSyncExternalStore(noop, () => true, () => false)

/**
 * prefers-reduced-motion that is safe to use in rendered markup. The server cannot know the preference, so it is
 * reported as false until hydration has finished; this keeps server and first client render identical.
 */
export function useReducedMotionSsr() {
  const client = useIsClient()
  const reduced = useReducedMotion()
  return client && !!reduced
}

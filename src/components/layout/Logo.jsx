import logo from '@/assets/brand/idms-logo.png'
import { cn } from '@/lib/utils'

/** The supplied logo, unmodified. Needs a light background (transparent PNG; no reversed version supplied yet). */
export default function Logo({ className }) {
  return (
    <img
      src={logo}
      width="248"
      height="93"
      alt="IDMS Group - Instant Debt Management Services"
      className={cn('h-11 w-auto lg:h-12', className)}
    />
  )
}

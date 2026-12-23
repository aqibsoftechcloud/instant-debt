import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-button font-semibold leading-none transition-colors duration-300 disabled:pointer-events-none disabled:opacity-40 select-none'

const variants = {
  // The ONE main CTA per view. White on red-600 = 5.11:1.
  primary: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-700',
  // Works on light and dark surfaces: `heading` token flips with data-surface.
  secondary:
    'border border-heading text-heading hover:bg-heading hover:text-background',
  inverse: 'bg-paper text-navy-600 hover:bg-white',
  ghost: 'text-accent-text underline underline-offset-4 decoration-1 hover:decoration-2 px-0 min-h-0',
}

const sizes = {
  md: 'min-h-11 px-5 text-[0.9375rem]',
  lg: 'min-h-[3.25rem] px-7 text-base',
}

/**
 * Renders <Link> (to), <a> (href) or <button>. Keep one primary per section.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'lg',
  arrow = false,
  className,
  children,
  ...props
}) {
  const cls = cn(base, variants[variant], variant !== 'ghost' && sizes[size], className)
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  )
  if (to) return <Link to={to} className={cls} {...props}>{content}</Link>
  if (href) return <a href={href} className={cls} {...props}>{content}</a>
  return <button type="button" className={cls} {...props}>{content}</button>
}

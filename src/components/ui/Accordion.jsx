import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Accessible disclosure accordion. Items open independently; closed panels are `inert`. */
export default function Accordion({ items, className }) {
  const base = useId()
  const [open, setOpen] = useState(() => new Set())
  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })

  return (
    <div className={cn('border-t border-border', className)}>
      {items.map((item, i) => {
        const isOpen = open.has(i)
        const bid = `${base}-b-${i}`
        const pid = `${base}-p-${i}`
        return (
          <div key={item.q} className="border-b border-border">
            <h3 className="m-0">
              <button
                type="button"
                id={bid}
                aria-expanded={isOpen}
                aria-controls={pid}
                onClick={() => toggle(i)}
                className="flex min-h-12 w-full items-center justify-between gap-6 py-4 text-left font-display text-[1.0625rem] leading-snug text-heading transition-colors hover:text-accent-text md:text-[1.1875rem]"
              >
                <span>{item.q}</span>
                <Plus
                  aria-hidden="true"
                  size={22}
                  className={cn('shrink-0 text-accent-text transition-transform duration-300', isOpen && 'rotate-45')}
                />
              </button>
            </h3>
            <div
              id={pid}
              role="region"
              aria-labelledby={bid}
              inert={!isOpen}
              className={cn(
                'grid transition-[grid-template-rows] duration-300 ease-out-expo',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
            >
              <div className="overflow-hidden">
                <p className="prose-measure pb-5 pr-10 text-muted-foreground">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

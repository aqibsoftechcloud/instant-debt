import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

/** crumbs: [{label, to?}] - last item is the current page. */
export default function Breadcrumbs({ crumbs }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1
          return (
            <li key={c.label} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-foreground">{c.label}</span>
              ) : (
                <Link to={c.to} className="underline-offset-4 hover:text-foreground hover:underline">{c.label}</Link>
              )}
              {!last && <ChevronRight aria-hidden="true" size={14} />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

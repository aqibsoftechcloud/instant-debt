import { cn } from '@/lib/utils'
import Reveal from '@/components/motion/Reveal'

export default function SectionHeading({ eyebrow, title, intro, as: Tag = 'h2', className, id }) {
  return (
    <Reveal className={cn('max-w-3xl', className)}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <Tag id={id} className="text-h2 font-display font-medium">{title}</Tag>
      {intro && <p className="mt-3 text-lead text-muted-foreground prose-measure">{intro}</p>}
    </Reveal>
  )
}

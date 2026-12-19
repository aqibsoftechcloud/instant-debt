import Accordion from '@/components/ui/Accordion'
import Button from '@/components/ui/Button'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/motion/Reveal'

export default function FaqSection({ heading = 'Frequently Asked Questions', items, id = 'faq', surface, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} data-surface={surface} className={`section-y ${className}`}>
      <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading eyebrow="FAQ" title={heading} id={`${id}-title`} />
            <Reveal className="mt-6">
              <p className="text-muted-foreground">Can&rsquo;t find the answer you need?</p>
              <Button to="/contact" variant="ghost" className="mt-2 inline-flex min-h-11 items-center font-semibold">
                Speak with our team
              </Button>
            </Reveal>
          </div>
        </div>
        <Reveal className="lg:col-span-8">
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  )
}

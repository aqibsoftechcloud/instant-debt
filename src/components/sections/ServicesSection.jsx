import { Link } from 'react-router-dom'
import { ArrowRight, CreditCard, Landmark, MessagesSquare } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/motion/Reveal'
import { services } from '@/content/home'

const icons = { MessagesSquare, Landmark, CreditCard }

/**
 * Hover / keyboard-focus: the whole card fades to brand navy #293468 and the icon tile to brand red #D62221.
 * Contrast on hover: white on navy 11.8:1, navy-200 body on navy 7.2:1, white icon on red 5.1:1.
 */
export default function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow="Services" title={services.heading} id="services-title" />
        <Reveal as="ul" className="mt-8 grid auto-rows-fr gap-4 lg:mt-10 lg:grid-cols-3 lg:gap-5">
          {services.items.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <li
                key={s.id}
                className="group relative flex flex-col overflow-hidden rounded-card border border-border bg-white transition-colors duration-300 ease-out hover:border-navy-600 hover:bg-navy-600 focus-within:border-navy-600 focus-within:bg-navy-600"
              >
                {s.image && <img src={s.image.src} alt={s.image.alt} width={s.image.width} height={s.image.height} loading="lazy" decoding="async" className="aspect-[5/2] w-full object-cover" />}
                <div className="flex flex-1 flex-col p-5 lg:p-6">
                <div className="flex items-start justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-button bg-navy-600 text-white transition-colors duration-300 group-hover:bg-red-600 group-focus-within:bg-red-600">
                    <Icon aria-hidden="true" size={20} strokeWidth={1.6} />
                  </span>
                  <span aria-hidden="true" className="font-display text-base text-muted-foreground transition-colors duration-300 group-hover:text-navy-200 group-focus-within:text-navy-200">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-[1.25rem] font-display font-medium leading-tight transition-colors duration-300 group-hover:text-white group-focus-within:text-white lg:text-[1.375rem]">{s.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] font-medium text-foreground transition-colors duration-300 group-hover:text-white group-focus-within:text-white">{s.subtitle}</p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-navy-200 group-focus-within:text-navy-200">{s.description}</p>
                <Link
                  to={s.cta.to}
                  className="mt-auto inline-flex items-center gap-2 pt-5 text-[0.9375rem] font-semibold text-heading transition-colors duration-300 after:absolute after:inset-0 after:content-[''] group-hover:text-white group-focus-within:text-white focus-visible:outline-white"
                >
                  {s.cta.label}
                  <ArrowRight aria-hidden="true" size={17} />
                </Link>
                </div>
              </li>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}

import Button from '@/components/ui/Button'
import Reveal from '@/components/motion/Reveal'
import { consultationCta } from '@/config/navigation'
import { site } from '@/config/site'

/** Consultation band shown above the footer. Contact channels appear only when supplied in site config. */
export default function CtaSection({ heading, description }) {
  const { phone, whatsapp } = site.contact
  return (
    <section data-surface="brand" aria-labelledby="cta-title" className="section-y bg-background text-foreground">
      <div className="container-page grid items-end gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <p className="eyebrow mb-3">Free consultation</p>
          <h2 id="cta-title" className="max-w-3xl text-h1 font-display font-medium">{heading}</h2>
          <p className="mt-4 max-w-2xl text-lead text-muted-foreground">{description}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-4 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
          <Button to={consultationCta.to} arrow>{consultationCta.label}</Button>
          {phone && <Button href={`tel:${phone.replace(/\s/g, '')}`} variant="secondary">Call {phone}</Button>}
          {whatsapp && <Button href={`https://wa.me/${whatsapp}`} variant="secondary">WhatsApp us</Button>}
        </Reveal>
      </div>
    </section>
  )
}

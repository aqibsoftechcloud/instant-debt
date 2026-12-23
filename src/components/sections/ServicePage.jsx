import { Link } from 'react-router-dom'
import { Check, Info } from 'lucide-react'
import Seo from '@/components/seo/Seo'
import { breadcrumbJsonLd, faqJsonLd } from '@/components/seo/jsonLd'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import Button from '@/components/ui/Button'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/motion/Reveal'
import FaqSection from './FaqSection'
import CtaSection from './CtaSection'
import ProcessTimeline from './ProcessTimeline'
import LeadForm from '@/components/forms/LeadForm'
import { consultationCta } from '@/config/navigation'
import { site } from '@/config/site'

const Num = ({ n }) => (
  <span aria-hidden="true" className="font-display text-[2.25rem] font-medium leading-none text-accent-text">{String(n).padStart(2, '0')}</span>
)

/** Shared template for dedicated service landing pages. All copy comes from `content` (src/content/services.js). */
export default function ServicePage({ content: c }) {
  const crumbs = [{ label: 'Home', to: '/' }, { label: c.breadcrumb }]
  return (
    <>
      <Seo
        title={c.meta.title}
        description={c.meta.description}
        path={c.path}
        jsonLd={[breadcrumbJsonLd([{ label: 'Home', to: '/' }, { label: c.breadcrumb, to: c.path }]), faqJsonLd(c.faqs)]}
      />

      {/* 1. Hero */}
      <section data-surface="dark" className="relative overflow-hidden bg-[linear-gradient(115deg_in_oklab,var(--color-navy-600)_0%,var(--color-red-700)_100%)] text-foreground">
        <div className="container-page relative pb-12 pt-6 md:pb-16 lg:pb-20">
          <Breadcrumbs crumbs={crumbs} />
          <div className={c.showForm ? 'mt-8 grid items-start gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12' : undefined}>
          <Reveal className={c.showForm ? 'lg:col-span-7' : 'mt-8 max-w-4xl lg:mt-14'}>
            <p className="eyebrow mb-5 !text-white/90">{c.hero.eyebrow}</p>
            <h1 className="text-h1 font-display font-medium">{c.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lead text-white/90">{c.hero.lead}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              {c.showForm
                ? <Button href="#consultation" arrow>{consultationCta.label}</Button>
                : <Button to={consultationCta.to} arrow>{consultationCta.label}</Button>}
              <Button href="#faq" variant="secondary">Read the FAQs</Button>
            </div>
            {c.distinction && (
              <p className="mt-10 max-w-xl border-l-2 border-white/60 pl-4 text-[0.9375rem] text-white/90">
                {c.distinction.text}{' '}
                <Link to={c.distinction.to} className="font-semibold text-foreground underline underline-offset-4">{c.distinction.linkLabel}</Link>.
              </p>
            )}
          </Reveal>
          {c.showForm && (
            <Reveal className="lg:col-span-5">
              <LeadForm glass id="consultation" heading="Get Your Free Consultation" defaultService={c.formService} />
            </Reveal>
          )}
          </div>
        </div>
      </section>

      {/* 2. Introduction */}
      <section aria-labelledby="intro-title" className="section-y">
        <div className={c.overviewImage ? 'container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-14' : 'container-page grid gap-8 lg:grid-cols-12 lg:gap-12'}>
          {c.overviewImage ? (
            <>
              <div className="lg:col-span-7">
                <SectionHeading eyebrow={c.intro.eyebrow} title={c.intro.heading} id="intro-title" />
                <Reveal className="mt-6 space-y-5">
                  {c.intro.paragraphs.map((p, i) => (
                    <p key={i} className={i === 0 ? 'text-lead text-foreground' : 'text-lead text-muted-foreground'}>{p}</p>
                  ))}
                </Reveal>
              </div>
              <Reveal className="lg:col-span-5">
                <figure>
                  <img src={c.overviewImage.src} alt={c.overviewImage.alt} width={c.overviewImage.width} height={c.overviewImage.height} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-card object-cover" />
                </figure>
              </Reveal>
            </>
          ) : (
            <>
              <SectionHeading eyebrow={c.intro.eyebrow} title={c.intro.heading} id="intro-title" className="lg:col-span-5" />
              <Reveal className="space-y-6 lg:col-span-7">
                {c.intro.paragraphs.map((p, i) => (
                  <p key={i} className={i === 0 ? 'text-lead text-foreground' : 'text-lead text-muted-foreground'}>{p}</p>
                ))}
              </Reveal>
            </>
          )}
        </div>
      </section>

      {/* 3. Challenges */}
      <section aria-labelledby="challenges-title" className="section-y bg-mist">
        <div className="container-page">
          <SectionHeading eyebrow={c.challenges.eyebrow} title={c.challenges.heading} intro={c.challenges.intro} id="challenges-title" />
          <Reveal as="ol" className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
            {c.challenges.items.map((it, i) => (
              <li
                key={it.title}
                className="group flex flex-col rounded-card border border-border bg-white p-5 transition-colors duration-300 ease-out hover:border-navy-600 hover:bg-navy-600 focus-within:border-navy-600 focus-within:bg-navy-600 lg:p-6"
              >
                <span aria-hidden="true" className="inline-flex size-11 items-center justify-center rounded-button bg-navy-600 font-display text-base font-medium text-white transition-colors duration-300 group-hover:bg-red-600">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 text-balance text-[1.1875rem] font-display font-medium leading-snug transition-colors duration-300 group-hover:text-white sm:min-h-[2lh] lg:text-[1.25rem]">{it.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-navy-200">{it.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 4. How IDMS helps */}
      <section data-surface="dark" aria-labelledby="help-title" className="section-y bg-background text-foreground">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-12">
          <SectionHeading eyebrow={c.help.eyebrow} title={c.help.heading} intro={c.help.intro} id="help-title" className="lg:col-span-5" />
          <Reveal as="ul" className="lg:col-span-7">
            {c.help.points.map((p) => (
              <li key={p.title} className="grid gap-2 border-t border-border py-4 first:border-t-0 first:pt-0 md:grid-cols-[1fr_1.6fr] md:gap-8">
                <h3 className="text-h3 font-display font-medium">{p.title}</h3>
                <p className="text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 5. Process */}
      <section aria-labelledby="process-title" className="section-y">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={c.process.eyebrow} title={c.process.heading} intro={c.process.intro} id="process-title" className="lg:sticky lg:top-28" />
          </div>
          <Reveal className="lg:col-span-8">
            <ProcessTimeline steps={c.process.steps} />
            <p className="pt-6 text-sm text-muted-foreground">{c.process.footnote}</p>
          </Reveal>
        </div>
      </section>

      {/* 6. Benefits and considerations */}
      <section aria-labelledby="benefits-title" className="section-y bg-mist">
        <div className="container-page">
          <SectionHeading eyebrow={c.benefits.eyebrow} title={c.benefits.heading} id="benefits-title" />
          <Reveal className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-[5fr_6fr] lg:gap-5">
            <div className="rounded-card border border-border bg-white p-5 md:p-7">
              <h3 className="text-h3 font-display font-medium">Benefits</h3>
              <ul className="mt-5 space-y-5">
                {c.benefits.benefits.map((b) => (
                  <li key={b} className="flex gap-3"><Check aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-success" /><span>{b}</span></li>
                ))}
              </ul>
            </div>
            <div className="rounded-card border border-border bg-white p-5 md:p-7">
              <h3 className="text-h3 font-display font-medium">Things to consider</h3>
              <ul className="mt-4 space-y-3">
                {c.benefits.considerations.map((b) => (
                  <li key={b} className="flex gap-3"><Info aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-heading" /><span>{b}</span></li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Why choose IDMS */}
      <section aria-labelledby="why-title" className="section-y">
        <div className="container-page">
          <SectionHeading eyebrow={c.why.eyebrow} title={c.why.heading} intro={c.why.intro} id="why-title" />
          <Reveal as="ul" className="mt-8 grid rounded-card border border-border bg-white px-6 sm:grid-cols-3 lg:mt-10 lg:px-8">
            {site.trust.map((t, i) => (
              <li key={t.figure} className={`py-5 sm:py-6 ${i > 0 ? 'border-t border-border sm:border-l sm:border-t-0 sm:pl-8' : ''}`}>
                <p className="font-display text-[2.5rem] font-medium leading-none text-heading md:text-5xl">{t.figure}</p>
                <p className="mt-3 font-medium">{t.label}{t.detail && <span className="text-muted-foreground"> &mdash; {t.detail}</span>}</p>
              </li>
            ))}
          </Reveal>
          <Reveal as="ul" className="mt-6 grid gap-6 md:grid-cols-3">
            {c.why.points.map((p) => (
              <li key={p.title}>
                <h3 className="text-h3 font-display font-medium">{p.title}</h3>
                <p className="mt-2 text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 8. FAQs */}
      <FaqSection heading="Frequently asked questions" items={c.faqs} className="bg-mist" />

      {/* 9. CTA */}
      <CtaSection heading={c.cta.heading} description={c.cta.description} />
    </>
  )
}

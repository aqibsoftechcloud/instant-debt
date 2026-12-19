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
import { consultationCta } from '@/config/navigation'
import { site } from '@/config/site'

function Decor() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 800 700" preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute inset-y-0 right-0 h-full w-full opacity-30 [mask-image:linear-gradient(to_bottom,#000_70%,transparent)] lg:w-[55%] lg:opacity-100">
      <g fill="none" stroke="var(--color-navy-700)" strokeWidth="1">
        <circle cx="820" cy="720" r="300" /><circle cx="820" cy="720" r="470" /><circle cx="820" cy="720" r="640" />
      </g>
      <path d="M-40 650 C 230 640 430 430 570 250 S 760 50 860 20" fill="none" stroke="var(--color-red-600)" strokeWidth="7" strokeLinecap="round" />
    </svg>
  )
}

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
      <section data-surface="dark" className="relative overflow-hidden bg-background text-foreground">
        <Decor />
        <div className="container-page relative pb-12 pt-6 md:pb-16 lg:pb-20">
          <Breadcrumbs crumbs={crumbs} />
          <Reveal className="mt-8 max-w-4xl lg:mt-14">
            <p className="eyebrow mb-5">{c.hero.eyebrow}</p>
            <h1 className="text-h1 font-display font-medium">{c.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lead text-muted-foreground">{c.hero.lead}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button to={consultationCta.to} arrow>{consultationCta.label}</Button>
              <Button href="#faq" variant="secondary">Read the FAQs</Button>
            </div>
            {c.distinction && (
              <p className="mt-10 max-w-xl border-l-2 border-red-300 pl-4 text-[0.9375rem] text-muted-foreground">
                {c.distinction.text}{' '}
                <Link to={c.distinction.to} className="font-semibold text-foreground underline underline-offset-4">{c.distinction.linkLabel}</Link>.
              </p>
            )}
          </Reveal>
        </div>
      </section>

      {/* 2. Introduction */}
      <section aria-labelledby="intro-title" className="section-y">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-12">
          <SectionHeading eyebrow={c.intro.eyebrow} title={c.intro.heading} id="intro-title" className="lg:col-span-5" />
          <Reveal className="space-y-6 lg:col-span-7">
            {c.intro.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-lead text-foreground' : 'text-lead text-muted-foreground'}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 3. Challenges */}
      <section aria-labelledby="challenges-title" className="section-y bg-mist">
        <div className="container-page">
          <SectionHeading eyebrow={c.challenges.eyebrow} title={c.challenges.heading} intro={c.challenges.intro} id="challenges-title" />
          <Reveal as="ol" className="mt-8 grid gap-x-8 gap-y-7 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
            {c.challenges.items.map((it, i) => (
              <li key={it.title} className="border-t border-slate-600 pt-5">
                <Num n={i + 1} />
                <h3 className="mt-3 text-h3 font-display font-medium">{it.title}</h3>
                <p className="mt-3 text-muted-foreground">{it.text}</p>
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
            <ol>
            {c.process.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3.25rem_1fr] gap-4 border-t border-border py-5 last:border-b md:grid-cols-[5rem_1fr]">
                <Num n={i + 1} />
                <div>
                  <h3 className="text-h3 font-display font-medium">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground">{s.text}</p>
                </div>
              </li>
            ))}
            </ol>
            <p className="pt-5 text-sm text-muted-foreground">{c.process.footnote}</p>
          </Reveal>
        </div>
      </section>

      {/* 6. Benefits and considerations */}
      <section aria-labelledby="benefits-title" className="section-y bg-mist">
        <div className="container-page">
          <SectionHeading eyebrow={c.benefits.eyebrow} title={c.benefits.heading} id="benefits-title" />
          <Reveal className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-2 lg:gap-5">
            <div className="border border-border bg-white p-5 md:p-7">
              <h3 className="text-h3 font-display font-medium">Benefits</h3>
              <ul className="mt-4 space-y-3">
                {c.benefits.benefits.map((b) => (
                  <li key={b} className="flex gap-3"><Check aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-success" /><span>{b}</span></li>
                ))}
              </ul>
            </div>
            <div className="border border-border bg-white p-5 md:p-7">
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
          <Reveal as="ul" className="mt-8 grid border-t border-border sm:grid-cols-3 lg:mt-10">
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

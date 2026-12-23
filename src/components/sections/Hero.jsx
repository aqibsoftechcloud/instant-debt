import { Clock, ShieldCheck, Users } from 'lucide-react'
import Button from '@/components/ui/Button'
import Reveal from '@/components/motion/Reveal'
import LeadForm from '@/components/forms/LeadForm'
import { hero } from '@/content/home'
import { site } from '@/config/site'

// Optional background photo: drop a file named hero-bg.(jpg|jpeg|png|webp) into src/assets/images and it is shown
// behind the gradient at low opacity. Without it the hero is the brand gradient alone.
const bgFiles = import.meta.glob('../../assets/images/hero-bg.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
const heroBg = Object.values(bgFiles)[0]

const trustIcons = [ShieldCheck, Users, Clock]

export default function Hero() {
  return (
    <section
      data-surface="dark"
      className="relative overflow-hidden bg-[linear-gradient(115deg_in_oklab,var(--color-navy-600)_0%,var(--color-red-700)_100%)] text-foreground"
    >
      {heroBg && <img src={heroBg} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full object-cover opacity-15 mix-blend-luminosity" />}
      <div className="container-page relative pb-12 pt-12 md:pt-16 lg:pb-16 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal y={10}>
              <p className="eyebrow !text-white/90">Debt Settlement Services in Dubai & Across the UAE</p>
            </Reveal>
            <Reveal as="h1" delay={0.08} className="mt-5 max-w-3xl font-display text-[clamp(2.25rem,1.1rem+4vw,4.25rem)] font-bold leading-[1.08] tracking-[-0.015em] !text-white">
              Take Control of Your Financial Future
            </Reveal>
            <Reveal as="p" delay={0.18} className="mt-6 max-w-2xl text-lead text-white/90">
              {hero.description}
            </Reveal>
            <Reveal delay={0.28} className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button to="/#consultation" arrow>Get Free Consultation</Button>
              <Button to="/#services" variant="inverse">Explore Our Services</Button>
            </Reveal>

            <Reveal delay={0.35} className="mt-10">
              <ul className="grid gap-5 sm:grid-cols-3">
                {site.trust.map((t, i) => {
                  const Icon = trustIcons[i] ?? ShieldCheck
                  return (
                    <li key={t.figure} className="flex items-center gap-3">
                      <Icon aria-hidden="true" size={32} strokeWidth={1.5} className="shrink-0 text-red-300" />
                      <p>
                        <span className="block font-bold text-white">{t.detail ? `${t.figure} ${t.label}` : t.figure}</span>
                        <span className="block text-[0.9375rem] text-white/85">{t.detail || t.label}</span>
                      </p>
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-5">
            <LeadForm id="consultation" glass heading="Get Your Free Consultation" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

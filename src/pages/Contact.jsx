import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Seo from '@/components/seo/Seo'
import { breadcrumbJsonLd } from '@/components/seo/jsonLd'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import Reveal from '@/components/motion/Reveal'
import LeadForm from '@/components/forms/LeadForm'
import { site } from '@/config/site'
import { debtCounselling } from '@/content/services'

// "What happens next": existing, client-approved consultation steps (Debt Counselling process: share details, free consultation, next steps).
const nextSteps = [0, 1, 5].map((i) => debtCounselling.process.steps[i])

/** Contact channels render only if supplied in src/config/site.js. Nothing is invented. */
export default function Contact() {
  const { phone, whatsapp, email, address, hours } = site.contact
  const channels = [
    phone && { Icon: Phone, label: 'Phone', text: phone, href: `tel:${phone.replace(/\s/g, '')}` },
    whatsapp && { Icon: MessageCircle, label: 'WhatsApp', text: 'Message us on WhatsApp', href: `https://wa.me/${whatsapp}` },
    email && { Icon: Mail, label: 'Email', text: email, href: `mailto:${email}` },
    address && { Icon: MapPin, label: 'Address', text: address },
  ].filter(Boolean)

  return (
    <>
      <Seo
        title="Contact Us"
        path="/contact"
        description="Request a free consultation with IDMS about credit card settlement or personal loan settlement in Dubai and the UAE."
        jsonLd={breadcrumbJsonLd([{ label: 'Home', to: '/' }, { label: 'Contact Us', to: '/contact' }])}
      />
      <section className="section-y !pt-8">
        <div className="container-page">
          <Breadcrumbs crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />
          <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <p className="eyebrow mb-4">Get in touch</p>
              <h1 className="text-h1 font-display font-medium">Contact Us</h1>
              <p className="mt-6 text-lead text-muted-foreground prose-measure">
                Speak with our team to understand your options and explore a debt settlement solution suited to your financial situation.
                Tell us a little about yourself and the service you need.
              </p>
              <section aria-labelledby="next-title" className="mt-10 max-w-xl">
                <h2 id="next-title" className="text-h3 font-display font-medium">What happens next</h2>
                <ol className="mt-5 space-y-4">
                  {nextSteps.map((st, i) => (
                    <li key={st.title} className="flex gap-4">
                      <span aria-hidden="true" className="inline-flex size-8 shrink-0 items-center justify-center rounded-button bg-navy-600 text-sm font-semibold text-white">{i + 1}</span>
                      <div>
                        <p className="font-semibold text-heading">{st.title}</p>
                        <p className="mt-0.5 text-[0.9375rem] text-muted-foreground">{st.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
              {channels.length > 0 && (
                <ul className="mt-10 border-t border-border">
                  {channels.map(({ Icon, label, text, href }) => (
                    <li key={label} className="flex items-start gap-4 border-b border-border py-5">
                      <Icon aria-hidden="true" size={22} className="mt-1 text-accent-text" />
                      <div>
                        <p className="eyebrow !text-muted-foreground">{label}</p>
                        {href ? <a href={href} className="mt-1 inline-block min-h-11 text-lg font-medium text-heading underline-offset-4 hover:underline">{text}</a> : <p className="mt-1 text-lg">{text}</p>}
                      </div>
                    </li>
                  ))}
                  {hours && <li className="py-5 text-muted-foreground">{hours}</li>}
                </ul>
              )}
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6">
              <LeadForm id="consultation" headingLevel="h2" heading="Request your free consultation" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

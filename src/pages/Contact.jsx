import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Seo from '@/components/seo/Seo'
import { breadcrumbJsonLd } from '@/components/seo/jsonLd'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import Reveal from '@/components/motion/Reveal'
import LeadForm from '@/components/forms/LeadForm'
import { site } from '@/config/site'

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
              <LeadForm id="consultation" source="contact-page" headingLevel="h2" heading="Request your free consultation" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

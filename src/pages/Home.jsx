import Seo from '@/components/seo/Seo'
import { faqJsonLd } from '@/components/seo/jsonLd'
import Hero from '@/components/sections/Hero'
import ServicesSection from '@/components/sections/ServicesSection'
import Testimonials from '@/components/sections/Testimonials'
import FaqSection from '@/components/sections/FaqSection'
import CtaSection from '@/components/sections/CtaSection'
import { faqs, finalCta } from '@/content/home'

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        description="IDMS provides debt counselling, credit card settlement and loan services in Dubai and the UAE. Confidential, transparent and with no upfront service fees. Book a free consultation."
        jsonLd={faqJsonLd(faqs.items)}
      />
      <Hero />
      <ServicesSection />
      <Testimonials />
      <FaqSection heading={faqs.heading} items={faqs.items} />
      <CtaSection heading={finalCta.heading} description={finalCta.description} />
    </>
  )
}

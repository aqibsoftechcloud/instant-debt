import Seo from '@/components/seo/Seo'
import { thankYou } from '@/content/forms'
import photo from '@/assets/images/thank-you.webp'

/**
 * Shown after the enquiry form is submitted (logo-only header, no footer - see MainLayout). Not indexable.
 * Wide screens: full-width photo with the message card laid over it. The card is positioned in percentages of the photo
 * and its type scales with the photo width (container units), so it always covers the same spot at any width.
 * Phones: photo on top, card underneath.
 */
export default function ThankYou() {
  return (
    <section data-surface="dark" className="min-h-[calc(100dvh-5rem)] bg-white md:min-h-[calc(100dvh-127px)]">
      <Seo title="Thank you" path="/thank-you" noindex canonical={false} />
      <div className="@container relative">
      <img
        src={photo}
        alt=""
        width="1354"
        height="494"
        className="h-56 w-full object-cover object-left sm:h-72 md:h-auto"
      />
      <div
        className="bg-navy-600 p-6 text-white md:absolute md:left-[67.6%] md:top-[10.2%] md:min-h-[50.2%] md:w-[25.2%] md:rounded-[12px] md:p-[max(14px,1.85cqw)] md:text-[max(0.8125rem,1.18cqw)] md:leading-[1.5]"
      >
        <h1 tabIndex={-1} className="font-sans text-base font-normal !text-white md:text-[1em]">{thankYou.message}</h1>
        <p className="mt-6 md:mt-[1.8em]"><strong className="font-semibold">Email:</strong> <a href={`mailto:${thankYou.email}`} className="hover:underline">{thankYou.email}</a></p>
        <p className="mt-6 md:mt-[1.8em]">Call: <a href={`tel:${thankYou.phone.replace(/\s/g, '')}`} className="hover:underline">{thankYou.phone}</a></p>
      </div>
      </div>
    </section>
  )
}

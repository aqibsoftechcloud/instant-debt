import { Link } from 'react-router-dom'
import Logo from './Logo'
import { serviceLinks } from '@/config/navigation'
import { site } from '@/config/site'

const col = 'text-sm text-muted-foreground transition-colors hover:text-foreground underline-offset-4 hover:underline'

export default function Footer() {
  const { phone, email, whatsapp, address } = site.contact
  return (
    <footer data-surface="deep" className="bg-background text-foreground">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 lg:py-20">
        <div className="md:col-span-5">
          {/* The logo is supplied for light backgrounds only, so so on this dark footer it is rendered as a single-colour white mark via CSS (source file untouched). */}
          <Link to="/" aria-label="IDMS - home" className="inline-block">
            <Logo className="h-12 brightness-0 invert lg:h-14" />
          </Link>
          <p className="mt-6 max-w-sm text-muted-foreground">{site.tagline}.</p>
        </div>

        <nav aria-label="Services" className="md:col-span-3">
          <h2 className="eyebrow !text-slate-300 mb-4 font-sans">Services</h2>
          <ul className="space-y-2.5">
            {serviceLinks.map((l) => (
              <li key={l.label}><Link to={l.to} className={col}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="md:col-span-2">
          <h2 className="eyebrow !text-slate-300 mb-4 font-sans">Company</h2>
          <ul className="space-y-2.5">
            <li><Link to="/" className={col}>Home</Link></li>
            <li><Link to="/blogs" className={col}>Blogs</Link></li>
            <li><Link to="/contact" className={col}>Contact Us</Link></li>
          </ul>
        </nav>

        {(phone || email || whatsapp || address) && (
          <address className="not-italic md:col-span-2">
            <h2 className="eyebrow !text-slate-300 mb-4 font-sans">Contact</h2>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {phone && <li><a className={col} href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a></li>}
              {email && <li><a className={col} href={`mailto:${email}`}>{email}</a></li>}
              {whatsapp && <li><a className={col} href={`https://wa.me/${whatsapp}`}>WhatsApp</a></li>}
              {address && <li>{address}</li>}
            </ul>
          </address>
        )}
      </div>

      <div className="border-t border-border">
        <div className="container-page space-y-3 py-8 text-sm text-muted-foreground max-sm:pr-[5rem]">
          {/* Draft disclaimer - wording to be approved by IDMS / legal counsel. */}
          <p className="max-w-4xl">
            The information on this website is general in nature and is not legal or financial advice. Outcomes depend on individual
            circumstances, eligibility and the decisions of creditors.
          </p>
          <p>&copy; {new Date().getFullYear()} {site.name} ({site.shortName}). All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

import { useId, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AlertCircle, BadgeCheck, Briefcase, Check, ChevronDown, Globe, Loader2, Mail, Phone, ShieldCheck, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { serviceOptions } from '@/content/forms'
import { submitLead, LeadNotConfiguredError } from '@/lib/submitLead'
import { site } from '@/config/site'
import Button from '@/components/ui/Button'

const EMPTY = { name: '', email: '', phone: '', nationality: '', service: '' }

const validators = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Enter your full name.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email, e.g. name@example.com.'),
  phone: (v) => {
    const digits = v.replace(/\D/g, '')
    return /^[+\d\s()-]+$/.test(v.trim()) && digits.length >= 7 && digits.length <= 15
      ? ''
      : 'Enter a valid number with country code.'
  },
  nationality: (v) => (v.trim().length >= 2 ? '' : 'Enter your nationality.'),
  service: (v) => (serviceOptions.some((o) => o.value === v) ? '' : 'Select the service you need.'),
}

const labels = { name: 'Full name', email: 'Email address', phone: 'Phone number', nationality: 'Nationality', service: 'Select required service' }

// White fields on the navy card. The label lives inside the field and floats up on focus / when filled,
// so every field keeps a permanent visible label without adding height.
const controlCls =
  'peer block h-[3.25rem] w-full rounded-sm border bg-white pl-11 pr-3 pt-[1.1rem] text-[0.9375rem] text-navy-950 placeholder:text-transparent focus:placeholder:text-slate-600/60 transition-colors duration-200 hover:border-navy-300 focus:outline-offset-2'
const iconCls =
  'pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600 transition-colors duration-200 peer-focus:text-navy-600'
const labelBase =
  'pointer-events-none absolute left-11 origin-left whitespace-nowrap text-slate-600 transition-all duration-200 ease-out-expo'
const labelRest = 'top-1/2 -translate-y-1/2 text-[0.9375rem]'
const labelUp = 'top-[0.4rem] translate-y-0 text-[0.625rem] font-semibold uppercase tracking-[0.1em] !text-navy-600'

function Field({ id, label, error, filled, Icon, className, children }) {
  return (
    <div className={className}>
      <div className="relative">
        {children}
        <Icon aria-hidden="true" size={17} strokeWidth={1.7} className={iconCls} />
        <label
          htmlFor={id}
          className={cn(labelBase, filled ? labelUp : cn(labelRest, 'peer-focus:top-[0.4rem] peer-focus:translate-y-0 peer-focus:text-[0.625rem] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-[0.1em] peer-focus:!text-navy-600'))}
        >
          {label}
          <span aria-hidden="true"> *</span>
          <span className="sr-only"> (required)</span>
        </label>
      </div>
      {error && (
        <p id={`${id}-err`} className="mt-1 flex items-start gap-1.5 text-[0.8125rem] font-medium text-accent-text">
          <AlertCircle aria-hidden="true" size={14} className="mt-[3px] shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}

/**
 * Reusable compact enquiry form (name, email, phone, nationality, service).
 * Always renders as a navy card with white fields, so it looks the same on the dark hero and on light pages.
 *  - source: label sent with the lead ('home-hero' | 'contact-page' | ...)
 *  - heading: centred title (optional); headingLevel: 'h2' (default) | 'h3' to keep a correct outline
 */
export default function LeadForm({ source = 'website', heading, headingLevel: H = 'h2', id: idProp, className }) {
  const uid = useId()
  const id = idProp || `lead-${uid}`
  const { pathname } = useLocation()
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [failure, setFailure] = useState('')
  const [submittedName, setSubmittedName] = useState('')

  const set = (k) => (e) => {
    const v = e.target.value
    setValues((p) => ({ ...p, [k]: v }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: validators[k](v) }))
  }
  const onBlur = (k) => () => setErrors((p) => ({ ...p, [k]: values[k] === '' && !p[k] ? '' : validators[k](values[k]) }))

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = Object.fromEntries(Object.keys(validators).map((k) => [k, validators[k](values[k])]))
    setErrors(found)
    const firstBad = Object.keys(found).find((k) => found[k])
    if (firstBad) {
      setStatus('idle')
      document.getElementById(`${id}-${firstBad}`)?.focus() // announces the label + its inline error
      return
    }
    if (new FormData(e.currentTarget).get('company')) { // honeypot tripped: pretend success, send nothing
      setSubmittedName(values.name.trim())
      setStatus('success')
      return
    }
    setStatus('submitting')
    setFailure('')
    try {
      await submitLead({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        nationality: values.nationality.trim(),
        service: values.service,
        serviceLabel: serviceOptions.find((o) => o.value === values.service)?.label,
        source,
        page: pathname,
        submittedAt: new Date().toISOString(),
      })
      setSubmittedName(values.name.trim())
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setFailure(
        err instanceof LeadNotConfiguredError
          ? 'Online enquiries are not available at the moment, so your request has not been sent.'
          : 'Something went wrong and your request has not been sent. Please try again.',
      )
    }
  }

  const { phone, whatsapp, email } = site.contact
  const hasAlt = phone || whatsapp || email
  const chosen = serviceOptions.find((o) => o.value === values.service)
  const border = (k) => (errors[k] ? 'border-red-300' : 'border-transparent')
  const common = (k) => ({
    id: `${id}-${k}`,
    name: k,
    required: true,
    value: values[k],
    onChange: set(k),
    onBlur: onBlur(k),
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `${id}-${k}-err` : undefined,
  })

  return (
    <div id={id} data-surface="dark" className={cn('relative border border-navy-700 bg-navy-800 p-5 text-foreground sm:p-6', className)}>
      {status === 'success' ? (
        <div role="status" tabIndex={-1} className="py-8 text-center">
          <span className="mx-auto flex size-14 items-center justify-center bg-white text-navy-600">
            <Check aria-hidden="true" size={28} strokeWidth={1.75} />
          </span>
          <p className="mt-5 font-display text-2xl font-medium leading-tight text-white">Thank you, {submittedName}.</p>
          <p className="mx-auto mt-2 max-w-xs text-muted-foreground">
            We have received your request{chosen ? <> about <strong className="font-semibold text-white">{chosen.label}</strong></> : null} and will be in touch about your consultation.
          </p>
        </div>
      ) : (
        <form noValidate onSubmit={onSubmit} aria-labelledby={heading ? `${id}-title` : undefined} aria-label={heading ? undefined : 'Consultation request'} className="@container">
          {heading && (
            <H id={`${id}-title`} className="mb-4 text-center font-display text-[1.5rem] font-medium leading-tight !text-white sm:text-[1.625rem]">
              {heading}
            </H>
          )}

          <div className="grid gap-3 @sm:grid-cols-2">
            <Field id={`${id}-name`} label={labels.name} error={errors.name} filled={!!values.name} Icon={User} className="@sm:col-span-2">
              <input {...common('name')} type="text" autoComplete="name" placeholder="e.g. Alex Morgan" className={cn(controlCls, border('name'))} />
            </Field>
            <Field id={`${id}-email`} label={labels.email} error={errors.email} filled={!!values.email} Icon={Mail} className="@sm:col-span-2">
              <input {...common('email')} type="email" inputMode="email" autoComplete="email" placeholder="name@example.com" className={cn(controlCls, border('email'))} />
            </Field>
            <Field id={`${id}-phone`} label={labels.phone} error={errors.phone} filled={!!values.phone} Icon={Phone}>
              <input {...common('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="+971 50 123 4567" className={cn(controlCls, border('phone'))} />
            </Field>
            <Field id={`${id}-nationality`} label={labels.nationality} error={errors.nationality} filled={!!values.nationality} Icon={Globe}>
              <input {...common('nationality')} type="text" autoComplete="off" placeholder="Your nationality" className={cn(controlCls, border('nationality'))} />
            </Field>
            <Field id={`${id}-service`} label={labels.service} error={errors.service} filled={!!values.service} Icon={Briefcase} className="@sm:col-span-2">
              <select {...common('service')} className={cn(controlCls, 'cursor-pointer appearance-none pr-10', border('service'))}>
                <option value="" disabled />
                {serviceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <ChevronDown aria-hidden="true" size={18} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-navy-600" />
            </Field>
          </div>

          {/* Honeypot: real visitors never see or fill this. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>Company<input name="company" type="text" tabIndex={-1} autoComplete="off" /></label>
          </div>

          <Button type="submit" arrow={status !== 'submitting'} disabled={status === 'submitting'} className="mt-4 w-full whitespace-nowrap px-4 text-[0.9375rem] sm:text-base">
            {status === 'submitting' ? (<><Loader2 aria-hidden="true" size={18} className="animate-spin" /> Sending&hellip;</>) : 'Request a free consultation'}
          </Button>

          {status === 'error' && (
            <p role="alert" className="mt-3 flex items-start gap-2 border-l-2 border-red-300 bg-white/5 p-3 text-sm">
              <AlertCircle aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-accent-text" />
              <span>
                {failure}
                {hasAlt && ' You can also reach us directly using the contact details on this site.'}
              </span>
            </p>
          )}

          {/* Reassurance: both points are facts supplied by IDMS. */}
          <ul className="mt-3.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[0.8125rem] text-muted-foreground">
            <li className="flex items-center gap-1.5"><ShieldCheck aria-hidden="true" size={15} /> Confidential process</li>
            <li className="flex items-center gap-1.5"><BadgeCheck aria-hidden="true" size={15} /> No upfront service fees</li>
          </ul>
        </form>
      )}
    </div>
  )
}

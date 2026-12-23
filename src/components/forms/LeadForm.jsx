import { useEffect, useId, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, BadgeCheck, Briefcase, ChevronDown, Globe, Loader2, Mail, Phone, ShieldCheck, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { serviceOptions } from '@/content/forms'
import { getAttribution } from '@/lib/attribution'
import { site } from '@/config/site'
import Button from '@/components/ui/Button'

// LeadSyncPro constants sent with every submission (service_id is added per selected service).
const CRM_FIELDS = { status: '1', location_id: '3', business_id: '4', source_id: '7', customer_type: 'new_customer' }
const SUBMIT_TIMEOUT_MS = 20000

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
  'peer block h-[3.25rem] w-full rounded-control border bg-white pl-11 pr-3 pt-[1.1rem] text-[0.9375rem] text-navy-950 placeholder:text-transparent focus:placeholder:text-slate-600/60 transition-colors duration-200 hover:border-navy-300 focus:outline-offset-2'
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
 * `glass` = translucent frosted-glass card for use over a coloured/photo background (homepage hero).
 * Otherwise always renders as a navy card with white fields, so it looks the same on the dark hero and on light pages.
 * Submits with a standard HTML form POST to LeadSyncPro (site.leadEndpoint). The response loads into a hidden iframe, then the
 * visitor is taken to /thank-you. The browser cannot read that cross-origin response: success means the POST was delivered.
 *  - heading: centred title (optional); headingLevel: 'h2' (default) | 'h3' to keep a correct outline
 */
export default function LeadForm({ glass = false, defaultService, heading, headingLevel: H = 'h2', id: idProp, className }) {
  const uid = useId()
  const id = idProp || `lead-${uid}`
  const frameName = `${id}-sink`
  const form = useRef(null)
  const awaiting = useRef(false)
  const timer = useRef(0)
  const submittedName = useRef('')
  const [values, setValues] = useState(() => (defaultService && serviceOptions.some((o) => o.value === defaultService) ? { ...EMPTY, service: defaultService } : EMPTY))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const navigate = useNavigate()

  const set = (k) => (e) => {
    const v = e.target.value
    setValues((p) => ({ ...p, [k]: v }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: validators[k](v) }))
  }
  const onBlur = (k) => () => setErrors((p) => ({ ...p, [k]: values[k] === '' && !p[k] ? '' : validators[k](values[k]) }))

  useEffect(() => () => clearTimeout(timer.current), [])

  const finish = (next) => {
    if (!awaiting.current) return
    awaiting.current = false
    clearTimeout(timer.current)
    if (next === 'success') navigate('/thank-you', { state: { name: submittedName.current } })
    else setStatus(next)
  }

  const onSubmit = (e) => {
    const found = Object.fromEntries(Object.keys(validators).map((k) => [k, validators[k](values[k])]))
    setErrors(found)
    const firstBad = Object.keys(found).find((k) => found[k])
    if (firstBad) {
      e.preventDefault()
      setStatus('idle')
      document.getElementById(`${id}-${firstBad}`)?.focus() // announces the label + its inline error
      return
    }
    if (new FormData(e.currentTarget).get('company')) { // honeypot tripped: pretend success, send nothing
      e.preventDefault()
      navigate('/thank-you', { state: { name: values.name.trim() } })
      return
    }
    // Valid: fill the tracking fields, then let the browser perform the normal form POST (no preventDefault).
    const attr = getAttribution()
    Object.entries(attr).forEach(([k, v]) => { e.currentTarget.elements[k].value = v })
    submittedName.current = values.name.trim()
    setStatus('submitting')
    awaiting.current = true
    timer.current = setTimeout(() => finish('error'), SUBMIT_TIMEOUT_MS)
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
    <div id={id} data-surface="dark" className={cn(
        'relative rounded-panel border p-5 text-foreground sm:p-6',
        glass
          ? 'border-white/30 bg-white/10 shadow-overlay backdrop-blur-xl [&_input]:bg-white/90 [&_select]:bg-white/90 [&_ul]:text-white/85'
          : 'border-white/15 bg-navy-800 shadow-overlay',
        className,
      )}>
      {/* Hidden target for the form POST, then the visitor is taken to /thank-you. */}
      <iframe name={frameName} title="Form submission" hidden onLoad={() => finish('success')} />
      <form ref={form} method="POST" action={site.leadEndpoint} target={frameName} acceptCharset="UTF-8" noValidate onSubmit={onSubmit} aria-labelledby={heading ? `${id}-title` : undefined} aria-label={heading ? undefined : 'Consultation request'} className="@container">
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

          {/* LeadSyncPro fields. Tracking values are filled from the URL / referrer just before submit. */}
          {Object.entries(CRM_FIELDS).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
          <input type="hidden" name="service_id" value={chosen?.crmId ?? ''} />
          {['utm_source', 'utm_campaign', 'utm_medium', 'utm_term', 'site_link'].map((k) => <input key={k} type="hidden" name={k} />)}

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
                Something went wrong and your request may not have been sent. Please try again.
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
    </div>
  )
}

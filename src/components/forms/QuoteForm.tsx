import { useRef, useState, type FormEvent, type JSX } from 'react'
import { useSearchParams } from 'react-router-dom'
import { business, whatsappAbout } from '../../data/business'
import { services } from '../../data/services'
import { Icon } from '../ui/icons'
import { SiteLink } from '../ui/links'

type Values = { name: string; email: string; phone: string; service: string; details: string; timeline: string; budget: string }
type Field = keyof Values

const FORMSPARK_ACTION_URL = 'https://submit-form.com/RYHyzaTr'
const serviceOptions = [...services.map((service) => service.name), 'Custom products', 'Digital Solutions', 'Not sure yet']
/** In Jamaican dollars. The submitted value says so, for whoever reads the request. */
const budgets = ['Under $10,000', '$10,000 - $100,000', '$100,000 - $500,000', '$500,000 - $1,000,000', '$1,000,000+']

function check(values: Values): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!values.email.trim()) errors.email = 'Enter an email address so we can send the quote.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'This email address looks incomplete. Check it has an @ and a domain.'
  if (!values.phone.trim()) errors.phone = 'Enter a phone number.'
  if (!values.service) errors.service = 'Choose the closest service, or "Not sure yet".'
  if (!values.details.trim()) errors.details = 'Tell us a little about the job: what it is, how many, and what size.'
  if (!values.timeline.trim()) errors.timeline = 'Tell us when you need it, even roughly.'
  return errors
}

/** Quote request. Same Formspark endpoint and fields as before. */
export function QuoteForm(): JSX.Element {
  const [params] = useSearchParams()
  const form = useRef<HTMLFormElement>(null)
  const asked = params.get('service')
  const about = params.get('about')
  const [values, setValues] = useState<Values>({
    name: '', email: '', phone: '',
    service: asked && serviceOptions.includes(asked) ? asked : '',
    details: about ? `I'm asking about: ${about}\n\n` : '',
    timeline: '', budget: '',
  })
  const [fileName, setFileName] = useState('')
  const [tried, setTried] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const errors = tried ? check(values) : {}

  const set = (field: Field) => (event: { target: { value: string } }) => setValues((previous) => ({ ...previous, [field]: event.target.value }))
  const describe = (field: Field, hint?: string) => [errors[field] ? `${field}-error` : '', hint ?? ''].filter(Boolean).join(' ') || undefined

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setTried(true)
    const found = check(values)
    const first = Object.keys(found)[0]
    if (first) {
      form.current?.querySelector<HTMLElement>(`#${first}`)?.focus()
      return
    }
    setStatus('sending')
    try {
      const response = await fetch(FORMSPARK_ACTION_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, budget: values.budget || 'Not specified' }),
      })
      if (!response.ok) throw new Error('Submission failed.')
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-done" role="status" tabIndex={-1} ref={(node) => node?.focus()}>
        <span className="form-done-mark"><Icon name="check" size={28} /></span>
        <h2 className="d-2">Request received</h2>
        <p className="lead">Thank you, {values.name.split(' ')[0]}. We'll reply to {values.email} with how we'd make it and what it costs.</p>
        {fileName ? (
          <p>
            One more step: this form doesn't carry files, so please send <strong>{fileName}</strong> to{' '}
            <a className="text-link" href={`mailto:${business.email}?subject=${encodeURIComponent(`Files for my quote request (${values.name})`)}`}>{business.email}</a> or on{' '}
            <SiteLink to={whatsappAbout(`my quote request (${values.name})`)} className="text-link">WhatsApp</SiteLink>.
          </p>
        ) : null}
      </div>
    )
  }

  const field = (id: Field, label: string, input: JSX.Element, hint?: string, wide = false) => (
    <div className={`field ${wide ? 'span-2' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {hint ? <span id={`${id}-hint`} className="hint block">{hint}</span> : null}
      {input}
      {errors[id] ? <p id={`${id}-error`} className="field-error">{errors[id]}</p> : null}
    </div>
  )

  return (
    <form ref={form} className="form" noValidate onSubmit={submit} aria-labelledby="quote-title">
      <h2 id="quote-title" className="d-3 span-2">Request a quote</h2>
      {field('name', 'Name', <input id="name" className="control" autoComplete="name" value={values.name} onChange={set('name')} aria-invalid={Boolean(errors.name)} aria-describedby={describe('name')} />)}
      {field('email', 'Email', <input id="email" type="email" className="control" autoComplete="email" inputMode="email" autoCapitalize="none" value={values.email} onChange={set('email')} aria-invalid={Boolean(errors.email)} aria-describedby={describe('email')} />)}
      {field('phone', 'Phone', <input id="phone" type="tel" className="control" autoComplete="tel" value={values.phone} onChange={set('phone')} aria-invalid={Boolean(errors.phone)} aria-describedby={describe('phone')} />)}
      {field('service', 'Service needed',
        <select id="service" className="control" value={values.service} onChange={set('service')} aria-invalid={Boolean(errors.service)} aria-describedby={describe('service')}>
          <option value="">Choose a service</option>
          {serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>)}
      {field('details', 'Project details',
        <textarea id="details" className="control" rows={6} value={values.details} onChange={set('details')} aria-invalid={Boolean(errors.details)} aria-describedby={describe('details', 'details-hint')} />,
        'What it is, how many, rough size, material if you know it.', true)}
      {field('timeline', 'When do you need it?', <input id="timeline" className="control" placeholder="e.g. 2 weeks, before graduation" value={values.timeline} onChange={set('timeline')} aria-invalid={Boolean(errors.timeline)} aria-describedby={describe('timeline')} />)}
      {field('budget', 'Budget range in JMD (optional)',
        <select id="budget" className="control" value={values.budget} onChange={set('budget')}>
          <option value="">Prefer not to say</option>
          {budgets.map((budget) => <option key={budget} value={`${budget} JMD`}>{budget}</option>)}
        </select>)}
      <div className="field span-2">
        <span className="block font-medium" id="file-label">Drawings or photos (optional)</span>
        <div className="file-drop">
          <input id="file-upload" type="file" aria-labelledby="file-label" aria-describedby="file-hint" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? '')} />
          <span>{fileName ? <><strong>{fileName}</strong> selected</> : 'Choose a file'}</span>
          <span className="mono mute">Choose</span>
        </div>
        <p id="file-hint" className="hint mt-2">Files can't be sent through this form yet. Choose one to keep its name, and after you submit we'll show you where to email or WhatsApp it.</p>
      </div>
      {status === 'failed' ? (
        <div className="notice notice--error span-2" role="alert">
          The request didn't send, and nothing was lost: your details are still here. Try again, or reach us directly on{' '}
          <SiteLink to={business.whatsapp} className="text-link">WhatsApp</SiteLink> or at <a className="text-link" href={`mailto:${business.email}`}>{business.email}</a>.
        </div>
      ) : null}
      {tried && Object.keys(errors).length ? <p className="field-error span-2" role="alert">Check the {Object.keys(errors).length === 1 ? 'field' : `${Object.keys(errors).length} fields`} marked above.</p> : null}
      <div className="span-2 form-submit">
        <button type="submit" className="btn" disabled={status === 'sending'}>
          <span>{status === 'sending' ? 'Sending' : status === 'failed' ? 'Try again' : 'Send request'}</span>
          {status === 'sending' ? <span className="spinner" aria-hidden="true" /> : <Icon name="arrow" />}
        </button>
        <span className="sr-only" role="status">{status === 'sending' ? 'Sending your request' : ''}</span>
      </div>
    </form>
  )
}

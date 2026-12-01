'use client'

import { useRef, useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'

const formName = 'partnership-inquiry'
const fields = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', max: 100, required: true },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', max: 254, required: true },
  { name: 'organisation', label: 'Organisation', type: 'text', autoComplete: 'organization', max: 150, required: false },
  { name: 'message', label: 'How would you like to partner?', type: 'textarea', max: 3000, required: true },
] as const

type FieldName = (typeof fields)[number]['name']
type Errors = Partial<Record<FieldName, string>>

export function PartnerForm({ email }: { email: string }) {
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const sending = useRef(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    const problems: Errors = {}
    for (const field of fields) {
      const value = String(data.get(field.name) || '').trim()
      data.set(field.name, value)
      if (field.required && !value) problems[field.name] = 'Please complete this field.'
      else if (value.length > field.max) problems[field.name] = `Use ${field.max} characters or fewer.`
      else if (field.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        problems.email = 'Enter a valid email address.'
      }
    }

    setErrors(problems)
    const firstError = fields.find(({ name }) => problems[name])
    if (firstError) {
      setStatus('idle')
      const input = form.elements.namedItem(firstError.name) as HTMLElement | null
      input?.focus()
      return
    }

    sending.current = true
    setStatus('sending')
    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(Array.from(data, ([key, value]) => [key, String(value)])),
      })
      if (!response.ok) throw new Error('Submission failed')
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      sending.current = false
    }
  }

  return (
    <form name={formName} method="post" action="/__forms.html" noValidate onSubmit={submit} className="partner-form">
      <input type="hidden" name="form-name" value={formName} />
      <div hidden aria-hidden="true"><label>Leave blank <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => {
          const inputId = `partner-${field.name}`
          const error = errors[field.name]
          const props = {
            id: inputId,
            name: field.name,
            required: field.required,
            maxLength: field.max,
            'aria-invalid': error ? true : undefined,
            'aria-describedby': error ? `${inputId}-error` : undefined,
          }
          return <div key={field.name} className={field.name === 'organisation' || field.name === 'message' ? 'sm:col-span-2' : undefined}>
            <label htmlFor={inputId}>{field.label}{!field.required && <span className="ml-1 text-slate"> (optional)</span>}</label>
            {field.type === 'textarea'
              ? <textarea {...props} rows={5} />
              : <input {...props} type={field.type} autoComplete={field.autoComplete} />}
            {error && <p id={`${inputId}-error`} className="mt-1 text-sm text-red-800" role="alert">{error}</p>}
          </div>
        })}
      </div>
      <button type="submit" className="action action-primary mt-5" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send inquiry'} <ArrowRight aria-hidden="true" />
      </button>
      <p className="mt-3 text-sm text-slate">We’ll use these details to respond to your inquiry.</p>
      <p role="status" className={status === 'success' ? 'mt-3 font-semibold text-teal' : 'sr-only'}>
        {status === 'success' ? 'Your inquiry was received. Thank you for getting in touch.' : ''}
      </p>
      {status === 'error' && <p className="mt-3 font-semibold text-red-800" role="alert">
        Your inquiry couldn’t be sent. Try again or email <a className="underline" href={`mailto:${email}`}>{email}</a>.
      </p>}
    </form>
  )
}

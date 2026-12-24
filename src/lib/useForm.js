import { useState } from 'react'
import { contact } from './site'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE = /^\+?[\d\s().-]{10,20}$/
const ZIP = /^\d{5}(-\d{4})?$/

function check(rules, value) {
  const v = String(value ?? '').trim()
  if (rules.required && !v) return `${rules.label} is required.`
  if (!v) return ''
  if (rules.type === 'email' && !EMAIL.test(v)) return 'Enter a valid email address.'
  if (rules.type === 'tel' && !(PHONE.test(v) && v.replace(/\D/g, '').length >= 10)) return 'Enter a phone number with at least 10 digits.'
  if (rules.type === 'zip' && !ZIP.test(v)) return 'Enter a 5-digit ZIP code.'
  return ''
}

/** Open the visitor's email app with a message to CTA. The site has no backend, so nothing is sent automatically. */
export function openEmail(subject, body) {
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function useForm(fields, initial, onValid) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const change = (event) => {
    const { name, value, type, checked } = event.target
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }))
    setErrors((e) => ({ ...e, [name]: '' }))
    setSent(false)
  }

  const submit = (event) => {
    event.preventDefault()
    const found = {}
    for (const [name, rules] of Object.entries(fields)) {
      const message = check(rules, values[name])
      if (message) found[name] = message
    }
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      const control = event.target.elements[first]
      // A radio group is a list of inputs, so focus its first one.
      return (control?.focus ? control : control?.[0])?.focus()
    }
    onValid(values)
    setSent(true)
  }

  const bind = (name) => ({
    name,
    id: `f-${name}`,
    value: values[name] ?? '',
    onChange: change,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `f-${name}-error` : undefined,
    'aria-required': fields[name]?.required || undefined,
  })

  return { values, errors, sent, change, submit, bind }
}

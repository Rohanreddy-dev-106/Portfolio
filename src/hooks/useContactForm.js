import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { PERSONAL } from '../data/portfolioData'
import { useLanguage } from '../i18n/LanguageContext'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_1mfr4ri'
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_7sajb06'
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'NByaPrvL9zncZbdjn'

// Every submitted message is delivered here. The EmailJS template must either
// use {{to_email}} in its "To" field or have this address set in the dashboard.
const CONTACT_INBOX = import.meta.env.VITE_CONTACT_INBOX || PERSONAL.email

const INITIAL = { name: '', email: '', subject: '', message: '' }

export function useContactForm() {
  const { t } = useLanguage()
  const [form, setForm] = useState(INITIAL)
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (status !== 'idle') setStatus('idle')
  }

  const validate = () => {
    if (!form.name.trim()) return t.contact.form.validationName
    if (!form.email.trim()) return t.contact.form.validationEmailRequired
    if (!/\S+@\S+\.\S+/.test(form.email)) return t.contact.form.validationEmailInvalid
    if (!form.message.trim()) return t.contact.form.validationMessage
    return null
  }

  const handleSubmit = async (e) => {
    e?.preventDefault()

    const validationError = validate()
    if (validationError) {
      setStatus({ type: 'error', msg: validationError })
      return
    }

    setStatus('sending')

    const name = form.name.trim()
    const email = form.email.trim()
    const subject = form.subject.trim() || 'Portfolio Contact'
    const message = form.message.trim()

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          to_name: PERSONAL.name,
          to_email: CONTACT_INBOX,
          name,
          user_name: name,
          from_name: name,
          email,
          user_email: email,
          from_email: email,
          reply_to: email,
          title: subject,
          subject,
          message,
        },
        { publicKey: PUBLIC_KEY }
      )
      setStatus('success')
      setForm(INITIAL)
    } catch (err) {
      console.error('[EmailJS Error]', err)
      setStatus('error')
    }
  }

  const reset = () => {
    setForm(INITIAL)
    setStatus('idle')
  }

  return { form, status, handleChange, handleSubmit, reset }
}

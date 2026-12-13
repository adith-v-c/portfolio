import { createElement, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { useReveal } from '../hooks/useReveal'
import {
  AlertCircleIcon,
  BoxIcon,
  BriefcaseIcon,
  CheckCircleIcon,
  GithubIcon,
  MailIcon,
  MapPinIcon,
  SendIcon,
} from '../components/Icons'

// ── EmailJS config ── reads from VITE_EMAILJS_* env vars with defaults
const EJS_SERVICE  = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_iwrvkhd'
const EJS_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_ggl454v'
const EJS_KEY      = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '7fXHbrDxnrk4PWbI0'

const CONTACT_ITEMS = [
  { Icon: MailIcon, label: 'Email', val: 'adithchandrasekar@gmail.com', href: 'mailto:adithchandrasekar@gmail.com' },
  { Icon: BriefcaseIcon, label: 'LinkedIn', val: 'ADITH V C', href: 'https://www.linkedin.com/in/adith-v-c-5ab4a1317/' },
  { Icon: GithubIcon, label: 'GitHub', val: 'adith-v-c', href: 'https://github.com/adith-v-c' },
  { Icon: BoxIcon, label: 'Docker Hub', val: 'adithvc', href: 'https://hub.docker.com/u/adithvc' },
  { Icon: MapPinIcon, label: 'Location', val: 'India', href: null },
]

function ContactForm() {
  const formRef = useRef()
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus('')
    try {
      await emailjs.sendForm(EJS_SERVICE, EJS_TEMPLATE, formRef.current, EJS_KEY)
      setStatus('success')
      formRef.current.reset()
      setTimeout(() => setStatus(''), 4000)
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
      setTimeout(() => setStatus(''), 4000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group"><input type="text" name="from_name" placeholder="Your Name" required /></div>
        <div className="form-group"><input type="email" name="from_email" placeholder="Your Email" required /></div>
      </div>
      <div className="form-group"><input type="text" name="subject" placeholder="Subject" /></div>
      <div className="form-group"><textarea rows="5" name="message" placeholder="Your Message" required /></div>
      <button type="submit" className="btn-primary btn-full btn-icon-inline" disabled={loading}>
        {loading ? (
          <span>Sending...</span>
        ) : status === 'success' ? (
          <><CheckCircleIcon size={16} /><span>Sent</span></>
        ) : status === 'error' ? (
          <><AlertCircleIcon size={16} /><span>Failed — Try again</span></>
        ) : (
          <><SendIcon size={16} /><span>Send Message</span></>
        )}
      </button>
      {status === 'success' && <p className="form-status success">Message sent! I'll get back to you soon.</p>}
      {status === 'error'   && <p className="form-status error">Something went wrong. Please try again.</p>}
    </form>
  )
}

export default function ContactPage() {
  const [contactRef, contactVisible] = useReveal(0.05)

  return (
    <section id="contact" className="section page-section">
      <div ref={contactRef} className={`contact-wrapper ${contactVisible ? 'revealed' : ''}`}>
        <div className="section-header">
          <span className="section-label">Let's Talk</span>
          <h2 className="section-title">Get In <span className="gradient-text">Touch</span></h2>
          <p className="section-sub">Have a project in mind? I'd love to hear about it.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            {CONTACT_ITEMS.map(({ Icon, label, val, href }) =>
              href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="contact-card contact-card-link"
                >
                  <span className="contact-icon" aria-hidden="true">{createElement(Icon, { size: 20 })}</span>
                  <div><strong>{label}</strong><p>{val}</p></div>
                </a>
              ) : (
                <div key={label} className="contact-card">
                  <span className="contact-icon" aria-hidden="true">{createElement(Icon, { size: 20 })}</span>
                  <div><strong>{label}</strong><p>{val}</p></div>
                </div>
              )
            )}
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

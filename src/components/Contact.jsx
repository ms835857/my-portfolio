import './Brief.css';
import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const empty = { fullname: '', email: '', service: '', message: '', website: '', consent: false }
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const live = window.location.hostname === 'devhandyman.pages.dev'
  const isValid = form.fullname.trim().length >= 2 && form.email.trim() && form.message.trim().length >= 15 && form.service && form.consent
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const formRef = useRef(null);

  useGSAP(() => {
    gsap.from(titleRef.current, {
      y: -40,
      opacity: 0,
      scale: 0.95,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        scroller: '.side-content',
        start: 'top 80%',
      },
    });

    gsap.from(formRef.current?.querySelectorAll('.form-input, .cta-action-btn, .form-btn') || [], {
      y: 40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: formRef.current,
        scroller: '.side-content',
        start: 'top 80%',
      },
    });
  }, { dependencies: [], revertOnUpdate: true });

  const handleChange = ({target}) => {
    setStatus('')
    setForm({...form, [target.name]: target.type === 'checkbox' ? target.checked : target.value})
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (!live || busy || !isValid) return
    setBusy(true)
    setStatus('Sending your brief…')
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({...form, fullname: form.fullname.trim(), email: form.email.trim(), message: form.message.trim()}),
        signal: AbortSignal.timeout(15000)
      })
      if (response.status === 429) return setStatus('Too many requests. Please try later or email me directly.')
      if (response.status === 400) return setStatus('Please check your email and project details, then try again.')
      if (response.status !== 202) throw Error()
      const {reference} = await response.json()
      if (!/^[a-f0-9]{8}$/.test(reference)) throw Error()
      setForm(empty)
      setStatus('Thank you. Your brief was received for review. Reference ' + reference.toUpperCase() + '.')
    } catch {
      setStatus('I couldn’t confirm delivery. Your text is still here. Retry or use the email link above.')
    } finally { setBusy(false) }
  }

  const whatsappPhone = '923267671152';

  return (
    <div className="contact" ref={containerRef}>
      <header className="cta-section-header" ref={titleRef} style={{ marginBottom: '30px' }}>
        <span className="hero-badge-tag">LET'S WORK TOGETHER</span>
        <h2 className="h2 article-title" style={{ fontSize: '2.1rem', marginTop: '10px', lineHeight: '1.25' }}>
          What would you like to build?
        </h2>
        <p style={{ color: 'var(--light-gray)', fontSize: '1.05rem', lineHeight: '1.65', marginTop: '12px' }}>
          Describe the project, your deadline and any existing tools. I’ll suggest a first milestone and estimate the work.
        </p>
      </header>

      {/* Direct Quick Contact Buttons */}
      <div className="cta-buttons-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '35px' }}>
        <a 
          href="mailto:ms835857@gmail.com" 
          className="cta-action-btn"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '14px 20px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--jet)', borderRadius: '12px', color: 'var(--white-2)', textDecoration: 'none', fontWeight: '600', transition: 'all 0.3s ease' }}
        >
          <ion-icon name="mail-outline" style={{ fontSize: '20px', color: 'var(--orange-yellow-crayola)' }}></ion-icon>
          <span>Email me</span>
        </a>

        <a 
          href="https://www.linkedin.com/in/muhammad-saad-webdev/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="cta-action-btn"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '14px 20px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--jet)', borderRadius: '12px', color: 'var(--white-2)', textDecoration: 'none', fontWeight: '600', transition: 'all 0.3s ease' }}
        >
          <ion-icon name="logo-linkedin" style={{ fontSize: '20px', color: '#0A66C2' }}></ion-icon>
          <span>Connect on LinkedIn</span>
        </a>

        <a 
          href={`https://wa.me/${whatsappPhone}`}
          target="_blank" 
          rel="noopener noreferrer"
          className="cta-action-btn"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '14px 20px', background: 'rgba(37, 211, 102, 0.15)', border: '1px solid rgba(37, 211, 102, 0.3)', borderRadius: '12px', color: '#25D366', textDecoration: 'none', fontWeight: '600', transition: 'all 0.3s ease' }}
        >
          <ion-icon name="logo-whatsapp" style={{ fontSize: '20px' }}></ion-icon>
          <span>Instant WhatsApp Inquiry</span>
        </a>
      </div>

      {live ? <div className="contact-form" ref={formRef}>
        <h3 className="h3 form-title">Send a project brief</h3>
        <form className="form brief" onSubmit={handleSubmit} method="post" action="/api/enquiry">
          <fieldset disabled={busy}>
            <div className="input-wrapper">
              <label>Your name or company<input name="fullname" autoComplete="name" required minLength={2} maxLength={80} className="form-input" value={form.fullname} onChange={handleChange}/></label>
              <label>Reply email<input type="email" autoComplete="email" name="email" required maxLength={254} className="form-input" value={form.email} onChange={handleChange}/></label>
            </div>
            <label>What do you need?
              <select name="service" required className="form-input" value={form.service} onChange={handleChange}>
                <option disabled value="">Choose a service</option>
                {['Website','Mobile app','Automation','Other'].map(s=><option key={s}>{s}</option>)}
              </select>
            </label>
            <label>Project details · 15–2,500 characters
              <textarea name="message" className="form-input" required minLength={15} maxLength={2500} placeholder="What should change, and when do you need it? Please leave out passwords and sensitive information." value={form.message} onChange={handleChange}/>
            </label>
            <input hidden name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange}/>
            <label className="consent"><input type="checkbox" name="consent" required checked={form.consent} onChange={handleChange}/>
              <span>I agree to Muhammad Saad storing my brief and contacting me about this project.</span>
            </label>
            <p>Cloudflare queues your brief for transfer to my private CRM on Oracle in Dubai. Unanswered, unprocessed briefs expire after 90 days. Backups may persist longer. Email ms835857@gmail.com to request deletion.</p>
            <button className="form-btn" type="submit" disabled={!isValid || busy}><span>{busy ? 'Sending…' : 'Send project brief →'}</span></button>
          </fieldset>
          <p role="status" aria-live="polite">{status}</p>
        </form>
      </div> : <a className="form-btn" href="https://devhandyman.pages.dev/#contact">Send a project brief ↗</a>}
    </div>
  )
}
export default Contact

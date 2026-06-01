import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import Icon from '../components/Icon'

type FormState = { name: string; clinic: string; phone: string; email: string; size: string; message: string }
const init: FormState = { name: '', clinic: '', phone: '', email: '', size: '', message: '' }

export default function Contact() {
  useReveal()
  const [form, setForm] = useState<FormState>(init)
  const [sent, setSent] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <main>
      <section className="page-hero" style={{ backgroundImage: 'linear-gradient(135deg, #062E3C 0%, #EE7A66 150%)' }}>
        <div className="page-hero-inner">
          <p className="eyebrow" style={{ color: 'var(--coral)' }}>Get in touch</p>
          <h1><strong>Book a demo.</strong> See NearCare with your clinic in mind.</h1>
          <p>We\'ll walk through your specific clinic setup  --  queue size, number of doctors, branches  --  not generic slides.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div data-reveal>
              {sent ? (
                <div style={{ background: 'var(--teal-soft)', border: '1px solid var(--teal)', borderRadius: 'var(--r-lg)', padding: 40, textAlign: 'center' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>✓</div>
                  <h3 style={{ color: 'var(--teal-deep)', marginBottom: 8 }}>Thank you!</h3>
                  <p>We\'ve received your message and will be in touch within one business day.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ marginBottom: 24 }}>Tell us about your clinic</h3>
                  <div className="form-group">
                    <label htmlFor="name">Your name</label>
                    <input id="name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="Dr. Arjun Rao" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="clinic">Clinic name</label>
                    <input id="clinic" name="clinic" type="text" value={form.clinic} onChange={handleChange} placeholder="Sunrise Clinic" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone number</label>
                    <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email address</label>
                    <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="doctor@clinic.com" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="size">Clinic size</label>
                    <select id="size" name="size" value={form.size} onChange={handleChange} required>
                      <option value="">Select clinic size</option>
                      <option value="solo">Solo doctor</option>
                      <option value="small">2-5 doctors</option>
                      <option value="medium">6-15 doctors</option>
                      <option value="multi">Multi-branch clinic group</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Anything specific you\'d like to cover?</label>
                    <textarea id="message" name="message" value={form.message} onChange={handleChange} placeholder="e.g. multi-branch setup, staff management, patient app…" />
                  </div>
                  <button type="submit" className="form-submit">Book a demo →</button>
                </form>
              )}
            </div>

            <div data-reveal data-delay="2">
              <h3 style={{ marginBottom: 24 }}>Contact information</h3>
              <div className="contact-info-card">
                <div className="contact-info-icon"><Icon name="call" size={18} /></div>
                <div>
                  <div className="contact-info-label">Email</div>
                  <div className="contact-info-value">hello@nearcare.ai</div>
                </div>
              </div>
              <div className="contact-info-card">
                <div className="contact-info-icon"><Icon name="globe" size={18} /></div>
                <div>
                  <div className="contact-info-label">Sign in</div>
                  <div className="contact-info-value">client.nearcare.ai</div>
                </div>
              </div>

              <h4 style={{ margin: '32px 0 16px', fontSize: '0.88rem', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>What to expect</h4>
              <div className="expect-step">
                <div className="expect-num">1</div>
                <div>
                  <div className="expect-title">We\'ll review your clinic details</div>
                  <div className="expect-desc">Within one business day, a NearCare team member will reach out to schedule a call.</div>
                </div>
              </div>
              <div className="expect-step">
                <div className="expect-num">2</div>
                <div>
                  <div className="expect-title">30-minute live walkthrough</div>
                  <div className="expect-desc">We\'ll show you NearCare configured for your clinic size  --  queue, patients, appointments, and staff.</div>
                </div>
              </div>
              <div className="expect-step">
                <div className="expect-num">3</div>
                <div>
                  <div className="expect-title">Start your trial</div>
                  <div className="expect-desc">If it\'s a fit, we\'ll set up your clinic  --  usually within the same day. No IT team required.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

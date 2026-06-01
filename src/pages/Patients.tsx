import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'
import PhoneMock from '../components/PhoneMock'
import Icon from '../components/Icon'

export default function Patients() {
  useReveal()
  return (
    <main>
      <section className="page-hero" style={{ backgroundImage: 'linear-gradient(135deg, #062E3C 0%, #13897E 100%)' }}>
        <div className="page-hero-inner">
          <p className="eyebrow" style={{ color: 'var(--coral)' }}>Patient App</p>
          <h1>Your clinic, <strong>in your pocket.</strong></h1>
          <p>Book appointments, view prescriptions, set medicine reminders that work offline, and find nearby clinics  --  all from one lightweight app.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="app-inner">
            <div data-reveal>
              <p className="eyebrow">Overview</p>
              <h2>Designed for patients, not power users.</h2>
              <p style={{ marginTop: 12, marginBottom: 24 }}>The NearCare Patient App is simple on purpose. Patients log in with their phone number via OTP  --  no account creation, no password to forget. Everything they need is two taps away.</p>
              <ul className="feature-bullets" style={{ marginBottom: 28 }}>
                <li>OTP login  --  phone number is the identity</li>
                <li>View all upcoming and past appointments</li>
                <li>Access prescriptions shared by the doctor</li>
                <li>Set medicine reminders  --  works offline</li>
                <li>Find nearby clinics and pharmacies</li>
              </ul>
            </div>
            <div className="app-phones" data-reveal data-delay="2">
              <PhoneMock screen="home" />
              <PhoneMock screen="nearby" />
            </div>
          </div>
        </div>
      </section>

      <section className="section features-section">
        <div className="container">
          <p className="eyebrow">Features</p>
          <h2 style={{ marginBottom: 48 }}>Everything patients actually need.</h2>
          <div className="feature-row">
            <div className="feature-copy" data-reveal>
              <div className="feature-icon teal"><Icon name="cal" size={22} /></div>
              <h3>Appointments &amp; records  --  always in sync.</h3>
              <p>When a clinic books or updates an appointment, the patient sees it immediately in the app. Prescriptions written by the doctor appear the moment the consultation is marked complete.</p>
              <ul className="feature-bullets">
                <li>Real-time appointment sync</li>
                <li>Prescription history from all visits</li>
                <li>Book follow-up appointments from the app</li>
              </ul>
            </div>
            <div className="feature-visual" data-reveal data-delay="2">
              <PhoneMock screen="appointment" />
            </div>
          </div>

          <div className="feature-row reverse">
            <div className="feature-copy" data-reveal>
              <div className="feature-icon coral"><Icon name="bell" size={22} /></div>
              <h3>Medicine reminders that work offline.</h3>
              <p>Patients can set reminders for each medicine on a custom schedule. The reminders are stored locally on the device and fire even when there is no internet connection.</p>
              <ul className="feature-bullets">
                <li>Per-medicine reminders with custom schedules</li>
                <li>Fully offline  --  no network needed</li>
                <li>Snooze and mark as taken</li>
              </ul>
            </div>
            <div className="feature-visual" data-reveal data-delay="2">
              <PhoneMock screen="reminder" />
            </div>
          </div>

          <div className="feature-row">
            <div className="feature-copy" data-reveal>
              <div className="feature-icon teal"><Icon name="map" size={22} /></div>
              <h3>Nearby clinics &amp; pharmacies  --  powered by OpenStreetMap.</h3>
              <p>Patients can find care close to them without relying on Google Maps. NearCare uses OpenStreetMap data to surface clinics, hospitals, and pharmacies  --  accurate across tier-2 and tier-3 Indian cities.</p>
              <ul className="feature-bullets">
                <li>No Google Maps dependency</li>
                <li>Works in smaller cities and towns</li>
                <li>Shows clinics, hospitals, and pharmacies</li>
              </ul>
            </div>
            <div className="feature-visual" data-reveal data-delay="2">
              <PhoneMock screen="nearby" />
            </div>
          </div>

          <div className="feature-row reverse">
            <div className="feature-copy" data-reveal>
              <div className="feature-icon teal"><Icon name="lock" size={22} /></div>
              <h3>Secure OTP login  --  no password needed.</h3>
              <p>Patients authenticate with their registered mobile number. A one-time code is sent via SMS  --  no username, no password, no account to create. Losing the phone doesn\'t compromise data.</p>
              <ul className="feature-bullets">
                <li>One-time password via SMS (MSG91)</li>
                <li>No stored password to breach</li>
                <li>Works on any Android or iOS device</li>
              </ul>
            </div>
            <div className="feature-visual" data-reveal data-delay="2">
              <PhoneMock screen="home" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ background: 'var(--paper-2)', borderTop: '1px solid var(--line)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="eyebrow">Download</p>
          <h2>Coming to app stores soon.</h2>
          <p style={{ marginTop: 8, marginBottom: 32 }}>The NearCare Patient App is currently available to patients of registered clinics. Public app store listing coming soon.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <div className="btn-ghost" style={{ opacity: 0.5, cursor: 'default' }}>Google Play (coming soon)</div>
            <div className="btn-ghost" style={{ opacity: 0.5, cursor: 'default' }}>App Store (coming soon)</div>
          </div>
          <p style={{ marginTop: 16, fontSize: '0.85rem' }}>If your clinic uses NearCare, ask your doctor for a download link.</p>
        </div>
      </section>

      <div className="container">
        <div className="cta-box">
          <h2>Is your clinic on NearCare?</h2>
          <p>If you\'re a doctor or clinic owner and want to offer the patient app to your patients, book a demo to get started.</p>
          <Link to="/contact/" className="btn-primary btn-lg">Book a demo</Link>
        </div>
      </div>
    </main>
  )
}

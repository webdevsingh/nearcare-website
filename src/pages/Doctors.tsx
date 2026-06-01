import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'
import DashboardMock from '../components/DashboardMock'
import Icon from '../components/Icon'

const features = [
  { icon: 'list' as const, color: 'teal', title: 'Queue management', desc: 'Tokens auto-assign when patients arrive. Reception marks vitals done and you see the live queue update in real time.', bullets: ['Auto token assignment', 'Vitals collected at front desk', 'One-click to start consultation'] },
  { icon: 'users' as const, color: 'coral', title: 'Patient management', desc: 'Find any patient in one search by name, phone, or ID. Demographics, visit history, and prescriptions all in one place.', bullets: ['Phone-first patient IDs', 'Full visit and prescription history', 'Add new patients inline'] },
  { icon: 'cal' as const, color: 'teal', title: 'Appointments', desc: 'View and manage the day\'s appointments at a glance. Book new slots or reschedule without leaving the main screen.', bullets: ['Day and week views', 'Walk-in and pre-booked slots', 'Sync with queue automatically'] },
  { icon: 'doc' as const, color: 'teal-deep', title: 'Consultations and prescriptions', desc: 'Record consultation notes and write prescriptions directly in NearCare. Patients see their prescription in the app instantly.', bullets: ['Structured consultation notes', 'Quick-write prescriptions', 'Shared to patient app instantly'] },
  { icon: 'switch' as const, color: 'teal', title: 'Multi-branch clinic selector', desc: 'Switch between branches in one click. Each branch has its own queue and appointments but your patient records travel with you.', bullets: ['Per-branch queue and appointments', 'Shared patient records across branches', 'Doctor assignment per branch'] },
  { icon: 'users' as const, color: 'teal-deep', title: 'Doctor management', desc: 'Admins can add doctors, assign them to branches, manage schedules, and set role-based access from the same platform.', bullets: ['Role-based access control', 'Per-branch doctor assignment', 'Schedule management'] },
]

export default function Doctors() {
  useReveal()
  return (
    <main>
      <section className="page-hero" style={{ backgroundImage: 'linear-gradient(135deg, #062E3C 0%, #0E6B62 100%)' }}>
        <div className="page-hero-inner">
          <p className="eyebrow" style={{ color: 'var(--coral)' }}>Doctor Dashboard</p>
          <h1>The whole clinic day, <strong>on one screen.</strong></h1>
          <p>Queue, patients, appointments, prescriptions and staff management when you need it. NearCare keeps everything visible without making it complicated.</p>
          <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
            <a href="https://client.nearcare.ai/" className="btn-primary btn-lg" target="_blank" rel="noreferrer">Sign in to your clinic</a>
            <Link to="/contact/" className="btn-ghost btn-lg" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}>Book a demo</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <p className="eyebrow">Live preview</p>
            <h2>See what your clinic day looks like.</h2>
            <p style={{ marginTop: 8 }}>Click through the sidebar to explore queue, patients, appointments, and staff.</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <DashboardMock activeNav="queue" />
          </div>
        </div>
      </section>

      <section className="section features-section">
        <div className="container">
          <p className="eyebrow">What is included</p>
          <h2 style={{ marginBottom: 48 }}>Every feature your clinic needs.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {features.map(f => (
              <div key={f.title} className="security-card" data-reveal>
                <div className={['feature-icon', f.color].join(' ')} style={{ marginBottom: 14 }}>
                  <Icon name={f.icon} size={20} />
                </div>
                <h4 style={{ marginBottom: 8 }}>{f.title}</h4>
                <p style={{ fontSize: '0.88rem', marginBottom: 12 }}>{f.desc}</p>
                <ul className="feature-bullets">
                  {f.bullets.map(b => <li key={b}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <div className="cta-box">
          <h2>Ready to simplify your clinic day?</h2>
          <p>Sign in to your existing clinic or book a demo to see NearCare with your specific setup.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://client.nearcare.ai/" className="btn-primary btn-lg" target="_blank" rel="noreferrer">Sign in to your clinic</a>
            <Link to="/contact/" className="btn-ghost btn-lg" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}>Book a demo</Link>
          </div>
        </div>
      </div>
    </main>
  )
}
import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'
import Icon from '../components/Icon'

const securityCards = [
  { icon: 'shield' as const, title: 'Clinic-isolated data', desc: 'Each clinic has its own isolated data store. No other clinic can ever access your patient records, appointments, or staff data.' },
  { icon: 'lock' as const, title: 'OTP-only authentication', desc: 'No passwords. Doctors, patients, and admins all log in with a one-time code sent to their registered mobile number.' },
  { icon: 'db' as const, title: 'Encrypted at rest', desc: 'Patient data is encrypted in the database. Even if storage were physically compromised, records would be unreadable.' },
  { icon: 'globe' as const, title: 'India-hosted', desc: 'All data is stored on servers located within India. Nothing leaves the country. Compliant with Indian data localisation expectations.' },
  { icon: 'bell' as const, title: 'Automated backups', desc: 'Backups run automatically every day. Encrypted backups are retained for 30 days and can be restored on request.' },
  { icon: 'users' as const, title: 'Role-based access', desc: 'Doctors, receptionists, nurses, and admins each get access only to what they need. No one can access data outside their role.' },
]

const authFlows = [
  {
    title: 'Doctors & Staff',
    steps: [
      'Enter registered mobile number',
      'Receive OTP via SMS',
      'Enter OTP  --  session begins',
      'Role-based view loaded automatically',
    ],
  },
  {
    title: 'Patients',
    steps: [
      'Open NearCare Patient App',
      'Enter registered mobile number',
      'Receive OTP via SMS (MSG91)',
      'Access only own records and appointments',
    ],
  },
  {
    title: 'Clinic Admins',
    steps: [
      'Separate admin portal login',
      'OTP authentication required',
      'Full staff and branch management',
      'Cannot access clinical records',
    ],
  },
]

export default function Security() {
  useReveal()
  return (
    <main>
      <section className="page-hero" style={{ backgroundImage: 'linear-gradient(135deg, #062E3C 0%, #0B5249 100%)' }}>
        <div className="page-hero-inner">
          <p className="eyebrow" style={{ color: 'var(--coral)' }}>Security &amp; Trust</p>
          <h1>Your patients' data is <strong>safe with NearCare.</strong></h1>
          <p>Every design decision in NearCare starts with one question: is this safe for a patient\'s most sensitive information? Here is how we answer it.</p>
        </div>
      </section>

      {/* Metrics */}
      <section className="section-sm" style={{ background: 'var(--teal-tint)', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div className="metrics-grid">
            <div className="metric-card" data-reveal><div className="metric-value">99.9%</div><div className="metric-label">Uptime SLA</div></div>
            <div className="metric-card" data-reveal data-delay="1"><div className="metric-value">100%</div><div className="metric-label">Clinic-isolated data</div></div>
            <div className="metric-card" data-reveal data-delay="2"><div className="metric-value">OTP</div><div className="metric-label">Only login method</div></div>
            <div className="metric-card" data-reveal data-delay="3"><div className="metric-value">0</div><div className="metric-label">Shared patient records</div></div>
          </div>
        </div>
      </section>

      {/* Security cards */}
      <section className="section security-section">
        <div className="container">
          <p className="eyebrow">Security measures</p>
          <h2 style={{ marginBottom: 48 }}>Six layers of protection.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {securityCards.map(c => (
              <div key={c.title} className="security-card" data-reveal>
                <div className="security-card-icon"><Icon name={c.icon} size={18} /></div>
                <h4>{c.title}</h4>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Auth flows */}
      <section className="section" style={{ background: 'var(--paper-2)' }}>
        <div className="container">
          <p className="eyebrow">Authentication</p>
          <h2 style={{ marginBottom: 12 }}>How login works for every role.</h2>
          <p>No passwords, ever. Every person who accesses NearCare  --  doctor, patient, or admin  --  authenticates with a one-time code.</p>
          <div className="auth-cards">
            {authFlows.map(a => (
              <div key={a.title} className="auth-card" data-reveal>
                <h4>{a.title}</h4>
                <div className="auth-steps">
                  {a.steps.map((s, i) => (
                    <div key={i} className="auth-step">
                      <div className="auth-step-num">{i + 1}</div>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* India section */}
      <section className="section india-section">
        <div className="container">
          <p className="eyebrow india-eyebrow">Data residency</p>
          <h2>Data that stays in India.</h2>
          <p style={{ marginTop: 12, maxWidth: 560 }}>Patient health data is sensitive. We believe it should stay on Indian soil, under Indian jurisdiction, and never transit through foreign servers.</p>
          <div className="india-cards" style={{ marginTop: 40 }}>
            <div className="india-card" data-reveal>
              <div className="india-card-icon">🇮🇳</div>
              <h4>India-hosted infrastructure</h4>
              <p>All servers are hosted within India. Data does not leave the country for any normal operation.</p>
            </div>
            <div className="india-card" data-reveal data-delay="1">
              <div className="india-card-icon">🔒</div>
              <h4>No third-party data sharing</h4>
              <p>Patient records are never shared with insurers, pharma companies, or any third party. Your data is yours.</p>
            </div>
            <div className="india-card" data-reveal data-delay="2">
              <div className="india-card-icon">📋</div>
              <h4>Transparent privacy policy</h4>
              <p>We document exactly what we collect, how we use it, and how long we keep it. No surprises.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="cta-box">
          <h2>Questions about our security practices?</h2>
          <p>We are happy to walk through our security architecture with your clinic\'s IT or compliance team.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact/" className="btn-primary btn-lg">Contact us</Link>
            <Link to="/privacy/" className="btn-ghost btn-lg" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}>Read Privacy Policy</Link>
          </div>
        </div>
      </div>
    </main>
  )
}

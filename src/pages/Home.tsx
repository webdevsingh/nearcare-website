import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'
import DashboardMock from '../components/DashboardMock'
import PhoneMock from '../components/PhoneMock'
import Icon from '../components/Icon'

type Tab = 'doctors' | 'patients' | 'admins'
type FaqItem = { q: string; a: string }

const faqs: FaqItem[] = [
  {
    q: 'Is NearCare suitable for a solo practitioner?',
    a: 'Absolutely. NearCare was designed first for the solo doctor  --  one screen covers your entire day: queue, appointments, patients, and prescriptions. No team needed to run it.',
  },
  {
    q: 'How do patients access their records and appointments?',
    a: 'Patients use the NearCare Patient App (Android & iOS). They log in with OTP  --  no password to forget. They can view appointments, sync prescriptions, set medicine reminders, and find nearby clinics.',
  },
  {
    q: 'Can I manage multiple clinic branches from one account?',
    a: 'Yes. Multi-branch support is built in. Doctors can be assigned to specific branches, and the clinic selector lets you switch context in one click. Each branch has its own queue and appointments.',
  },
  {
    q: 'Where is my clinic data stored?',
    a: 'All data is stored on secure servers in India. Each clinic\'s data is fully isolated  --  no other clinic can ever access your patients or records. Backups run automatically.',
  },
  {
    q: 'Will NearCare work on modest hardware and slow internet?',
    a: 'Yes. NearCare is a lightweight web app, not a heavy desktop install. It works on any modern browser, including on older laptops and modest Android phones. It is optimised for the bandwidth realities of Indian clinics.',
  },
]

function FaqItem({ faq }: { faq: FaqItem }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="faq-item">
      <button className={['faq-q', open ? 'open' : ''].join(' ')} onClick={() => setOpen(!open)}>
        {faq.q}
        <span className="faq-q-icon"><Icon name="plus" size={18} /></span>
      </button>
      {open && <div className="faq-a">{faq.a}</div>}
    </div>
  )
}

export default function Home() {
  useReveal()
  const [tab, setTab] = useState<Tab>('doctors')

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow" data-reveal>Clinic management · built for India</p>
            <h1 data-reveal data-delay="1">Run your whole clinic from one <strong>calm screen.</strong></h1>
            <p className="hero-lede" data-reveal data-delay="2">NearCare is built so solo doctors and small multi-branch clinics spend less time on software and more time on care.</p>
            <div className="hero-ctas" data-reveal data-delay="3">
              <Link to="/contact/" className="btn-primary btn-lg">Book a demo</Link>
              <a href="#features" className="btn-ghost btn-lg">See the dashboard</a>
            </div>
            <div className="trust-row" data-reveal data-delay="4">
              <div className="trust-avatars">
                <div className="trust-avatar" style={{ background: '#13897E' }}>RS</div>
                <div className="trust-avatar" style={{ background: '#EE7A66' }}>AK</div>
                <div className="trust-avatar" style={{ background: '#0C3A48' }}>MP</div>
                <div className="trust-avatar" style={{ background: '#B07D3A' }}>DV</div>
              </div>
              <span className="trust-text">Trusted by independent clinics</span>
              <span className="trust-sep">·</span>
              <span className="trust-fee">No setup fee</span>
            </div>
          </div>
          <div className="hero-visual" data-reveal data-delay="2">
            <DashboardMock activeNav="appointments" />
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div className="trust-bar">
        <div className="trust-bar-inner">
          <span className="trust-bar-label">Built for the realities of Indian clinics</span>
          <div className="trust-bar-items">
            {[
              { icon: 'globe' as const, text: 'Hindi & regional names' },
              { icon: 'map' as const, text: 'OpenStreetMap nearby' },
              { icon: 'db' as const, text: 'Lightweight & fast' },
              { icon: 'shield' as const, text: 'Clinic-isolated data' },
              { icon: 'call' as const, text: 'OTP login  --  no password' },
            ].map(({ icon, text }) => (
              <div key={text} className="trust-bar-item">
                <Icon name={icon} size={16} />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Audience tabs */}
      <section className="section tabs-section">
        <div className="container">
          <p className="eyebrow">Who it\'s for</p>
          <h2 style={{ marginBottom: 32 }}>One platform, every role in the clinic.</h2>
          <div className="tabs-header">
            {(['doctors', 'patients', 'admins'] as Tab[]).map(t => (
              <button key={t} className={['tab-btn', tab === t ? 'active' : ''].join(' ')} onClick={() => setTab(t)}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          <div className="tab-content">
            {tab === 'doctors' && (
              <>
                <div className="tab-copy">
                  <h3>Everything a doctor needs  --  and nothing they don\'t.</h3>
                  <p>Your queue, today\'s appointments, patient history, and quick-write prescriptions are all a single click away. NearCare surfaces what matters right now.</p>
                  <ul className="tab-features">
                    <li>Live queue with token management</li>
                    <li>Full patient history in one search</li>
                    <li>Write and share prescriptions instantly</li>
                    <li>Multi-branch clinic switcher</li>
                  </ul>
                  <Link to="/doctors/" className="btn-teal">Explore Doctor Dashboard →</Link>
                </div>
                <div><DashboardMock activeNav="queue" /></div>
              </>
            )}
            {tab === 'patients' && (
              <>
                <div className="tab-copy">
                  <h3>Your health records, in your pocket  --  offline reminders included.</h3>
                  <p>Patients get the NearCare app to book appointments, view prescriptions, set medicine reminders that work offline, and find nearby clinics and pharmacies using OpenStreetMap.</p>
                  <ul className="tab-features">
                    <li>Book appointments from your phone</li>
                    <li>Offline medicine reminders</li>
                    <li>Find nearby clinics & pharmacies</li>
                    <li>OTP login  --  no password needed</li>
                  </ul>
                  <Link to="/patients/" className="btn-teal">Explore Patient App →</Link>
                </div>
                <div><PhoneMock screen="home" /></div>
              </>
            )}
            {tab === 'admins' && (
              <>
                <div className="tab-copy">
                  <h3>Run staff, shifts, and the whole clinic  --  from one admin view.</h3>
                  <p>Clinic admins get a separate portal to manage employees, assign roles, track attendance, handle leave, and oversee every branch  --  without touching clinical workflows.</p>
                  <ul className="tab-features">
                    <li>Employee management & role assignment</li>
                    <li>Attendance and leave tracking</li>
                    <li>Multi-branch overview</li>
                    <li>Separate admin portal login</li>
                  </ul>
                  <a href="https://client.nearcare.ai/" className="btn-teal" target="_blank" rel="noreferrer">Sign in to Admin Portal →</a>
                </div>
                <div><DashboardMock activeNav="employees" /></div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section features-section" id="features">
        <div className="container">
          <p className="eyebrow">Features</p>
          <h2 style={{ marginBottom: 64 }}>Built around how clinics actually work.</h2>

          <div className="feature-row">
            <div className="feature-copy" data-reveal>
              <div className="feature-icon coral"><Icon name="users" size={22} /></div>
              <h3>Every patient, one search away.</h3>
              <p>Phone number, name, or patient ID  --  one search surfaces the full record. Add new patients inline without leaving the consultation screen. Demographics, history, and prescriptions all in one place.</p>
              <ul className="feature-bullets">
                <li>Phone-first patient IDs</li>
                <li>Complete demographic records</li>
                <li>Book appointments directly from the patient card</li>
              </ul>
            </div>
            <div className="feature-visual" data-reveal data-delay="2">
              <DashboardMock activeNav="patients" />
            </div>
          </div>

          <div className="feature-row reverse">
            <div className="feature-copy" data-reveal>
              <div className="feature-icon teal"><Icon name="list" size={22} /></div>
              <h3>Live queue, always in order.</h3>
              <p>Tokens auto-assign when patients arrive. Reception marks vitals done, the doctor sees the queue update in real time  --  no phone calls between rooms needed.</p>
              <ul className="feature-bullets">
                <li>Auto token assignment</li>
                <li>Vitals recorded at reception</li>
                <li>Real-time status  --  no refresh needed</li>
              </ul>
            </div>
            <div className="feature-visual" data-reveal data-delay="2">
              <DashboardMock activeNav="queue" />
            </div>
          </div>

          <div className="feature-row">
            <div className="feature-copy" data-reveal>
              <div className="feature-icon teal-deep"><Icon name="users" size={22} /></div>
              <h3>Staff management without the spreadsheet.</h3>
              <p>Add doctors, nurses, and receptionists with defined roles. Mark attendance, approve leave, and see who\'s on duty  --  all in the same system your doctors use.</p>
              <ul className="feature-bullets">
                <li>Role-based access per employee</li>
                <li>Attendance and leave management</li>
                <li>Works across all branches</li>
              </ul>
            </div>
            <div className="feature-visual" data-reveal data-delay="2">
              <DashboardMock activeNav="employees" />
            </div>
          </div>

          <div className="feature-row reverse">
            <div className="feature-copy" data-reveal>
              <div className="feature-icon teal"><Icon name="switch" size={22} /></div>
              <h3>One doctor pool, every branch.</h3>
              <p>Doctors can be assigned to one branch or float across all of them. The clinic selector lets anyone switch context in one click  --  separate queues, same doctor profiles.</p>
              <ul className="feature-bullets">
                <li>Multi-branch clinic selector</li>
                <li>Per-branch queue and appointments</li>
                <li>Doctor assignment per branch</li>
              </ul>
            </div>
            <div className="feature-visual" data-reveal data-delay="2">
              <DashboardMock activeNav="appointments" />
            </div>
          </div>
        </div>
      </section>

      {/* India section */}
      <section className="section india-section">
        <div className="container">
          <p className="eyebrow india-eyebrow">Made in India, for India</p>
          <h2>Built for India.</h2>
          <p style={{ marginTop: 12, maxWidth: 560 }}>Healthcare in India doesn\'t look like healthcare in the West. NearCare is designed for the real conditions of Indian clinics.</p>
          <div className="india-cards">
            <div className="india-card" data-reveal>
              <div className="india-card-icon">🗣️</div>
              <h4>Hindi &amp; regional names</h4>
              <p>Patient names, addresses, and notes work correctly with Hindi and other regional scripts. No workarounds, no mangled characters.</p>
            </div>
            <div className="india-card" data-reveal data-delay="1">
              <div className="india-card-icon">🗺️</div>
              <h4>OpenStreetMap nearby</h4>
              <p>The patient app uses OSM to find nearby clinics and pharmacies  --  no Google Maps dependency, accurate across tier-2 and tier-3 cities.</p>
            </div>
            <div className="india-card" data-reveal data-delay="2">
              <div className="india-card-icon">⚡</div>
              <h4>Lightweight &amp; fast</h4>
              <p>Designed to run on modest hardware and variable connectivity. No heavy installs  --  just a browser tab, even on older laptops.</p>
            </div>
          </div>
          <div className="india-showcase" data-reveal>
            <div className="india-showcase-map">🗺️</div>
            <div>
              <h4>Find care nearby</h4>
              <p>Patients open the app, tap Nearby, and see clinics, hospitals, and pharmacies around them  --  powered by OpenStreetMap, works anywhere in India.</p>
            </div>
          </div>
        </div>
      </section>

      {/* App section */}
      <section className="section app-section">
        <div className="container">
          <div className="app-inner">
            <div data-reveal>
              <p className="eyebrow">Patient App</p>
              <h2>Your clinic, <strong>in your pocket.</strong></h2>
              <p style={{ marginTop: 12, marginBottom: 24 }}>The NearCare Patient App lets patients stay connected to their clinic  --  booking appointments, syncing prescriptions, setting offline medicine reminders, and finding nearby care.</p>
              <ul className="feature-bullets" style={{ marginBottom: 28 }}>
                <li>Appointments &amp; records  --  always in sync</li>
                <li>Medicine reminders that work offline</li>
                <li>Nearby clinics &amp; pharmacies via OSM</li>
                <li>OTP login  --  no password to forget</li>
              </ul>
              <Link to="/patients/" className="btn-teal">Learn about the Patient App →</Link>
            </div>
            <div className="app-phones" data-reveal data-delay="2">
              <PhoneMock screen="home" />
              <PhoneMock screen="reminder" />
            </div>
          </div>
        </div>
      </section>

      {/* Security teaser */}
      <section className="section security-section">
        <div className="container">
          <p className="eyebrow">Security</p>
          <h2>Your patients' data stays yours.</h2>
          <p style={{ marginTop: 12 }}>Every clinic on NearCare is completely isolated. No shared data, no cross-clinic access  --  ever.</p>
          <div className="security-cards">
            {[
              { icon: 'shield' as const, title: 'Clinic-isolated data', desc: 'Each clinic\'s data is stored separately. No other clinic can ever access your patients or records.' },
              { icon: 'lock' as const, title: 'OTP-only login', desc: 'No passwords to manage. Doctors and patients log in with a one-time code sent to their phone.' },
              { icon: 'db' as const, title: 'Encrypted at rest', desc: 'Patient data is encrypted in the database. Backups run automatically and are also encrypted.' },
              { icon: 'globe' as const, title: 'India-hosted', desc: 'All data lives on servers within India. No data leaves the country.' },
            ].map(c => (
              <div key={c.title} className="security-card" data-reveal>
                <div className="security-card-icon"><Icon name={c.icon} size={18} /></div>
                <h4>{c.title}</h4>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 32, textAlign: 'center' }}>
            <Link to="/security/" className="btn-ghost">Full security overview →</Link>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="section-sm" style={{ background: 'var(--teal-tint)' }}>
        <div className="container">
          <div className="metrics-grid">
            <div className="metric-card" data-reveal><div className="metric-value">99.9%</div><div className="metric-label">Uptime SLA</div></div>
            <div className="metric-card" data-reveal data-delay="1"><div className="metric-value">100%</div><div className="metric-label">Clinic-isolated data</div></div>
            <div className="metric-card" data-reveal data-delay="2"><div className="metric-value">OTP</div><div className="metric-label">Only login method</div></div>
            <div className="metric-card" data-reveal data-delay="3"><div className="metric-value">0</div><div className="metric-label">Shared patient data</div></div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <p className="eyebrow">What doctors say</p>
          <h2>Real clinics. Real results.</h2>
          <div className="testimonials-grid">
            {[
              { quote: 'NearCare made my mornings so much calmer. I open one tab and everything is there  --  queue, patients, appointments. I stopped dreading the start of the day.', name: 'Dr. Rajesh Sharma', role: 'General Practitioner · Sunrise Clinic, Mumbai', initials: 'RS', bg: '#13897E' },
              { quote: 'The queue management alone saved us an hour every morning. Staff stopped calling me to ask who is next  --  they can see it on screen.', name: 'Dr. Ananya Kulkarni', role: 'Physician · Lotus Health, Pune', initials: 'AK', bg: '#EE7A66' },
              { quote: 'Running three branches used to mean three different headaches. Now I switch between them in one click and the data is always there.', name: 'Dr. Meena Pillai', role: 'Pediatrician · Aarogya Clinics, Nagpur', initials: 'MP', bg: '#0C3A48' },
            ].map(t => (
              <div key={t.name} className="testimonial-card" data-reveal>
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar" style={{ background: t.bg }}>{t.initials}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section">
        <div className="container">
          <p className="eyebrow">FAQ</p>
          <h2 style={{ marginBottom: 8 }}>Common questions.</h2>
          <p>Everything you need to know before getting started.</p>
          <div className="faq-list">
            {faqs.map(f => <FaqItem key={f.q} faq={f} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="container">
        <div className="cta-box" data-reveal>
          <p className="eyebrow" style={{ color: 'var(--coral)' }}>Get started</p>
          <h2>See NearCare with your own clinic in mind.</h2>
          <p>Book a 30-minute demo. We\'ll walk through your specific clinic setup  --  no generic slides.</p>
          <Link to="/contact/" className="btn-primary btn-lg">Book a demo</Link>
        </div>
      </div>
    </main>
  )
}

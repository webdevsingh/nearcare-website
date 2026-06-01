import { useReveal } from '../hooks/useReveal'

const sections = [
  { title: '1. What we collect', body: 'We collect information provided when your clinic signs up or when patients register through the NearCare Patient App.', list: ['Clinic and doctor details (name, contact, specialisation)', 'Patient demographics (name, phone, date of birth, address)', 'Appointment and visit records', 'Prescriptions and consultation notes', 'Employee records for clinic staff'] },
  { title: '2. How we use it', body: 'We use the information solely to operate and improve NearCare.', list: ['To power the clinic dashboard: queue, appointments, patient records', 'To sync appointments and prescriptions to the Patient App', 'To send OTP authentication messages via SMS', 'To operate medicine reminders in the Patient App', 'To improve reliability and fix bugs'] },
  { title: '3. Storage and security', body: 'All data is stored on servers located within India. We encrypt patient data at rest. Automated backups run daily and are retained for 30 days.' },
  { title: '4. Who can access your data', body: 'Each clinic data store is completely isolated from all other clinics. No doctor or admin from one clinic can ever access another clinic data. Within a clinic, access is governed by role.' },
  { title: '5. Patient-controlled access', body: 'Patients access only their own records through the NearCare Patient App. They authenticate via OTP using their registered mobile number.' },
  { title: '6. Data retention', body: 'Clinic and patient data is retained for as long as your clinic is active on NearCare. If a clinic closes its account, data is retained for 90 days then permanently deleted.' },
  { title: '7. Third parties', body: 'We use a small number of third-party services to operate NearCare:', list: ['MSG91: for OTP SMS delivery only. No patient health data is shared.', 'OpenStreetMap: map data for nearby search. No user data is sent.', 'No analytics, advertising, or data broker integrations of any kind.'] },
  { title: '8. Changes and contact', body: 'We may update this policy as NearCare evolves. Material changes will be communicated to clinic administrators by email. For questions or data deletion requests, contact us at hello@nearcare.ai.' },
]

export default function Privacy() {
  useReveal()
  return (
    <main>
      <section className="page-hero privacy-hero">
        <div className="page-hero-inner">
          <p className="eyebrow" style={{ color: 'var(--teal-soft)' }}>Privacy Policy</p>
          <h1>How we handle <strong>your data.</strong></h1>
          <p>Last updated: June 2026. Written in plain language so patients and doctors know exactly how their information is used.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="privacy-body">
            {sections.map(s => (
              <div key={s.title} className="policy-section" data-reveal>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                {s.list && <ul>{s.list.map(item => <li key={item}>{item}</li>)}</ul>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

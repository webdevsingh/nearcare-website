interface Props {
  screen?: 'home' | 'appointment' | 'reminder' | 'nearby';
}

function HomeScreen() {
  return (
    <div className="phone-screen">
      <div className="phone-topbar">
        <span className="phone-clinic">Sunrise Clinic</span>
        <span className="phone-avatar">RS</span>
      </div>
      <div className="phone-card">
        <div className="phone-card-label">Next Appointment</div>
        <div className="phone-card-value">Mon, 2 Jun · 10:30 AM</div>
        <div className="phone-card-sub">Dr. Arjun Rao · Follow-up</div>
      </div>
      <div className="phone-section-title">Quick Actions</div>
      <div className="phone-actions">
        <div className="phone-action"><span>📅</span><span>Book</span></div>
        <div className="phone-action"><span>💊</span><span>Reminders</span></div>
        <div className="phone-action"><span>🗺️</span><span>Nearby</span></div>
        <div className="phone-action"><span>📋</span><span>Records</span></div>
      </div>
    </div>
  );
}

function AppointmentScreen() {
  return (
    <div className="phone-screen">
      <div className="phone-topbar"><span>Book Appointment</span></div>
      <div className="phone-list">
        {['9:00 AM  --  Available', '9:30 AM  --  Booked', '10:00 AM  --  Available', '10:30 AM  --  Available'].map((s, i) => (
          <div key={i} className={['phone-slot', s.includes('Booked') ? 'booked' : ''].join(' ')}>{s}</div>
        ))}
      </div>
      <button className="phone-cta">Confirm Booking</button>
    </div>
  );
}

function ReminderScreen() {
  return (
    <div className="phone-screen">
      <div className="phone-topbar"><span>Medicine Reminders</span></div>
      <div className="phone-list">
        {[
          { med: 'Metformin 500mg', time: '8:00 AM', done: true },
          { med: 'Amlodipine 5mg', time: '2:00 PM', done: false },
          { med: 'Metformin 500mg', time: '8:00 PM', done: false },
        ].map((r, i) => (
          <div key={i} className={['phone-reminder', r.done ? 'done' : ''].join(' ')}>
            <span className="phone-reminder-dot">{r.done ? '✓' : '○'}</span>
            <div>
              <div className="phone-med-name">{r.med}</div>
              <div className="phone-med-time">{r.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NearbyScreen() {
  return (
    <div className="phone-screen">
      <div className="phone-topbar"><span>Nearby Care</span></div>
      <div className="phone-map-placeholder">
        <div className="phone-map-label">OpenStreetMap</div>
        <div className="phone-map-pins">
          <span className="phone-pin" style={{ top: '30%', left: '40%' }}>🏥</span>
          <span className="phone-pin" style={{ top: '55%', left: '60%' }}>💊</span>
          <span className="phone-pin" style={{ top: '45%', left: '25%' }}>🏥</span>
        </div>
      </div>
      <div className="phone-list">
        <div className="phone-slot">Sunrise Clinic · 0.4 km</div>
        <div className="phone-slot">Apollo Pharmacy · 0.7 km</div>
      </div>
    </div>
  );
}

const screens: Record<string, React.ReactNode> = {
  home: <HomeScreen />,
  appointment: <AppointmentScreen />,
  reminder: <ReminderScreen />,
  nearby: <NearbyScreen />,
};

export default function PhoneMock({ screen = 'home' }: Props) {
  return (
    <div className="phone-mock">
      <div className="phone-frame">
        <div className="phone-notch" />
        <div className="phone-display">
          {screens[screen]}
        </div>
        <div className="phone-home-bar" />
      </div>
    </div>
  );
}

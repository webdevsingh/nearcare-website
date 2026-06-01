import { useState } from 'react';

type NavItem = 'queue' | 'patients' | 'appointments' | 'employees';

interface Props {
  activeNav?: NavItem;
}

const navItems: { id: NavItem; label: string; icon: string }[] = [
  { id: 'queue', label: 'Queue', icon: '🏥' },
  { id: 'patients', label: 'Patients', icon: '👥' },
  { id: 'appointments', label: 'Appointments', icon: '📅' },
  { id: 'employees', label: 'Employees', icon: '👤' },
];

function QueueView() {
  const patients = [
    { token: 'T-01', name: 'Priya Sharma', age: 34, status: 'In Consultation', vitals: true },
    { token: 'T-02', name: 'Rahul Verma', age: 52, status: 'Waiting', vitals: true },
    { token: 'T-03', name: 'Anjali Mehta', age: 28, status: 'Waiting', vitals: false },
    { token: 'T-04', name: 'Suresh Kumar', age: 67, status: 'Waiting', vitals: false },
  ];
  return (
    <div className="mock-content">
      <div className="mock-header">
        <span className="mock-title">Today\'s Queue</span>
        <span className="mock-badge teal">4 patients</span>
      </div>
      <div className="mock-table">
        {patients.map(p => (
          <div key={p.token} className={['mock-row', p.status === 'In Consultation' ? 'active-row' : ''].join(' ')}>
            <span className="mock-token">{p.token}</span>
            <span className="mock-name">{p.name}</span>
            <span className="mock-age">{p.age}y</span>
            <span className={['mock-status', p.status === 'In Consultation' ? 'status-active' : 'status-wait'].join(' ')}>{p.status}</span>
            {p.vitals ? <span className="mock-vitals-dot done">✓</span> : <span className="mock-vitals-dot"> -- </span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function PatientsView() {
  return (
    <div className="mock-content">
      <div className="mock-header">
        <span className="mock-title">Patients</span>
        <div className="mock-search">🔍 Search by name or phone…</div>
      </div>
      <div className="mock-table">
        {['Priya Sharma · F · 34', 'Rahul Verma · M · 52', 'Anjali Mehta · F · 28', 'Suresh Kumar · M · 67'].map((p, i) => (
          <div key={i} className="mock-row">
            <span className="mock-avatar">{p[0]}</span>
            <span className="mock-name">{p}</span>
            <span className="mock-chip">View</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AppointmentsView() {
  const slots = [
    { time: '9:00 AM', name: 'Priya Sharma', type: 'Follow-up' },
    { time: '9:30 AM', name: 'Rahul Verma', type: 'Consultation' },
    { time: '10:00 AM', name: ' -- ', type: 'Available' },
    { time: '10:30 AM', name: 'Anjali Mehta', type: 'New Patient' },
  ];
  return (
    <div className="mock-content">
      <div className="mock-header"><span className="mock-title">Appointments · Mon 2 Jun</span></div>
      <div className="mock-table">
        {slots.map((s, i) => (
          <div key={i} className={['mock-row', s.type === 'Available' ? 'row-avail' : ''].join(' ')}>
            <span className="mock-time">{s.time}</span>
            <span className="mock-name">{s.name}</span>
            <span className="mock-chip">{s.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EmployeesView() {
  const staff = [
    { name: 'Dr. Arjun Rao', role: 'Doctor', status: 'On Duty' },
    { name: 'Meera Singh', role: 'Nurse', status: 'On Duty' },
    { name: 'Vikram Das', role: 'Receptionist', status: 'On Duty' },
    { name: 'Sunita Pillai', role: 'Nurse', status: 'Leave' },
  ];
  return (
    <div className="mock-content">
      <div className="mock-header"><span className="mock-title">Staff</span><span className="mock-badge teal">3 on duty</span></div>
      <div className="mock-table">
        {staff.map((s, i) => (
          <div key={i} className="mock-row">
            <span className="mock-avatar">{s.name[0]}</span>
            <span className="mock-name">{s.name}</span>
            <span className="mock-role">{s.role}</span>
            <span className={['mock-status', s.status === 'Leave' ? 'status-leave' : 'status-active'].join(' ')}>{s.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const views: Record<NavItem, React.ReactNode> = {
  queue: <QueueView />,
  patients: <PatientsView />,
  appointments: <AppointmentsView />,
  employees: <EmployeesView />,
};

export default function DashboardMock({ activeNav: defaultNav = 'queue' }: Props) {
  const [active, setActive] = useState<NavItem>(defaultNav);
  return (
    <div className="dash-mock">
      <div className="dash-chrome">
        <div className="dash-dots"><span/><span/><span/></div>
        <div className="dash-url">client.nearcare.ai</div>
      </div>
      <div className="dash-body">
        <aside className="dash-sidebar">
          <div className="dash-brand">NearCare</div>
          {navItems.map(n => (
            <button
              key={n.id}
              className={['dash-nav-item', active === n.id ? 'active' : ''].join(' ')}
              onClick={() => setActive(n.id)}
            >
              <span>{n.icon}</span>
              <span>{n.label}</span>
            </button>
          ))}
        </aside>
        <main className="dash-main">
          {views[active]}
        </main>
      </div>
    </div>
  );
}

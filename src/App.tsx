import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Doctors from './pages/Doctors'
import Patients from './pages/Patients'
import Security from './pages/Security'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors/" element={<Doctors />} />
        <Route path="/patients/" element={<Patients />} />
        <Route path="/security/" element={<Security />} />
        <Route path="/contact/" element={<Contact />} />
        <Route path="/privacy/" element={<Privacy />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

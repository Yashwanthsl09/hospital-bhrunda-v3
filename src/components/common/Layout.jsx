import { NavLink, Outlet, Navigate, useParams, useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import { useData } from '../../DataContext'

const menus = {
  admin: { home: 'Home', doctors: 'Doctors list', patients: 'Patients', emergency: 'Emergency booking' },
  doctor: { home: 'Home', appointments: 'Appointments', patients: 'Patient list', emergency: 'Emergency' },
  patient: { home: 'Home', book: 'Doctor availability', slots: 'Slot booked', treatment: 'Treatment', emergency: 'Emergency' },
}

export default function Layout({ role }) {
  const { id } = useParams()
  const { pathname } = useLocation()
  const { user, setUser } = useData()
  // not logged in (or logged out): the back button cannot open the dashboard
  if (user?.role !== role || user.id !== id) return <Navigate to={role === 'patient' ? '/patient' : `/${role}/${id}`} replace />

  return (
    <>
      <nav className="print:hidden bg-teal-800 text-white p-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <b className="w-full md:w-auto md:mr-auto">Hospital Bhrunda</b>
        {Object.entries(menus[role]).map(([path, label]) => (
          <NavLink key={path} to={`/${role}/${id}/${path}`} replace className={({ isActive }) => isActive ? 'underline font-bold' : ''}>{label}</NavLink>
        ))}
        <button className="cursor-pointer" onClick={() => setUser(null)}>Logout</button>
      </nav>
      <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto p-4 flex flex-col gap-3">
        <Outlet />
      </motion.main>
    </>
  )
}

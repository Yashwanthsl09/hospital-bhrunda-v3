
import { NavLink, Outlet, Navigate, useParams, useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import { useData } from '../../DataContext'

const menus = {
  admin: {
    home: 'Home',
    doctors: 'Doctors list',
    patients: 'Patients',
    emergency: 'Emergency booking',
  },
  doctor: {
    home: 'Home',
    appointments: 'Appointments',
    patients: 'Patient list',
    emergency: 'Emergency',
  },
  patient: {
    home: 'Home',
    book: 'Doctor availability',
    slots: 'Slot booked',
    treatment: 'Treatment',
    emergency: 'Emergency',
  },
}

export default function Layout({ role }) {
  const { id } = useParams()
  const { pathname } = useLocation()
  const { user, setUser } = useData()

  if (user?.role !== role || String(user.id) !== id)
    return (
      <Navigate
        to={role === 'patient' ? '/patient' : `/${role}/${id}`}
        replace
      />
    )

  return (
    <>
      {/* Top hospital information */}
      <header className="print:hidden bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-2">

          <div className="text-center sm:text-left">
            <h1 className="text-xl sm:text-2xl font-bold text-teal-800">
              Hospital Bhrunda
            </h1>
            <p className="text-xs sm:text-sm text-gray-500">
              Your Health, Our Priority
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-gray-600">
            <a href="tel:9876543210" className="hover:text-teal-700">
              ☎ 9876543210
            </a>

            <span className="hidden sm:inline text-gray-300">|</span>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-teal-700"
            >
              Instagram
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-teal-700"
            >
              Facebook
            </a>
          </div>
        </div>
      </header>

      {/* Responsive navigation */}
      <nav className="print:hidden bg-teal-800 text-white px-3 sm:px-5 py-3">

        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center gap-3">

          <div className="flex items-center justify-between sm:hidden">
            <b className="text-sm">Dashboard</b>

            <button
              onClick={() => setUser(null)}
              className="bg-white text-teal-800 rounded-md px-3 py-1.5 text-sm font-semibold"
            >
              Logout
            </button>
          </div>

          <b className="hidden sm:block sm:mr-auto whitespace-nowrap">
            {role.charAt(0).toUpperCase() + role.slice(1)} Dashboard
          </b>

          <div className="flex items-center gap-5 overflow-x-auto whitespace-nowrap pb-1 sm:pb-0 text-sm sm:text-base">
            {Object.entries(menus[role]).map(([path, label]) => (
              <NavLink
                key={path}
                to={`/${role}/${id}/${path}`}
                replace
                className={({ isActive }) =>
                  `shrink-0 transition-all ${
                    isActive
                      ? 'font-bold underline underline-offset-4'
                      : 'text-teal-100 hover:text-white'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}

            <button
              onClick={() => setUser(null)}
              className="hidden sm:block shrink-0 hover:text-teal-200"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Page content */}
      <motion.main
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="w-full max-w-5xl mx-auto px-3 py-4 sm:px-5 sm:py-6 flex flex-col gap-3"
      >
        <Outlet />
      </motion.main>
    </>
  )
}

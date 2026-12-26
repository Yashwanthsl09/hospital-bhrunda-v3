import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import SelectList from './pages/SelectList'
import Password from './pages/Password'
import PatientLogin from './pages/PatientLogin'
import Layout from './components/common/Layout'
import AdminHome from './components/admin/AdminHome'
import AdminDoctors from './components/admin/AdminDoctors'
import AdminPatients from './components/admin/AdminPatients'
import Report from './components/admin/Report'
import EmergencyBooking from './components/admin/EmergencyBooking'
import DoctorHome from './components/doctor/DoctorHome'
import Appointments from './components/doctor/Appointments'
import Treatment from './components/doctor/Treatment'
import PatientList from './components/doctor/PatientList'
import DoctorEmergency from './components/doctor/DoctorEmergency'
import PatientHome from './components/patient/PatientHome'
import Book from './components/patient/Book'
import Slots from './components/patient/Slots'
import MyTreatment from './components/patient/MyTreatment'
import Help from './components/patient/Help'
import About from './pages/About'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/about" element={<About />} />
      <Route path="/patient" element={<PatientLogin />} />
      <Route path="/admin" element={<SelectList role="admin" />} />
      <Route path="/doctor" element={<SelectList role="doctor" />} />
      <Route path="/admin/:id" element={<Password role="admin" />} />
      <Route path="/doctor/:id" element={<Password role="doctor" />} />

      <Route path="/admin/:id" element={<Layout role="admin" />}>
        <Route path="home" element={<AdminHome />} />
        <Route path="doctors" element={<AdminDoctors />} />
        <Route path="patients" element={<AdminPatients />} />
        <Route path="patients/:aid" element={<Report />} />
        <Route path="emergency" element={<EmergencyBooking />} />
      </Route>
      <Route path="/doctor/:id" element={<Layout role="doctor" />}>
        <Route path="home" element={<DoctorHome />} />
        <Route path="appointments" element={<Appointments />} />
        <Route path="patients" element={<PatientList />} />
        <Route path="treat/:aid" element={<Treatment />} />
        <Route path="view/:aid" element={<Treatment />} />
        <Route path="emergency" element={<DoctorEmergency />} />
      </Route>
      <Route path="/patient/:id" element={<Layout role="patient" />}>
        <Route path="home" element={<PatientHome />} />
        <Route path="book" element={<Book />} />
        <Route path="slots" element={<Slots />} />
        <Route path="treatment" element={<MyTreatment />} />
        <Route path="emergency" element={<Help />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

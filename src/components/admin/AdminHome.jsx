import { useData } from '../../DataContext'
import { today } from '../../api'

export default function AdminHome() {
  const { db } = useData()
  return (
    <>
      <h1 className="text-2xl font-bold">Admin dashboard</h1>
      <p>Doctors: {db.doctors.length}</p>
      <p>Patients: {db.patients.length}</p>
      <p>Appointments today: {db.appointments.filter(a => a.date === today()).length}</p>
    </>
  )
}

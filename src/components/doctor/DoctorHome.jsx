import { useParams } from 'react-router-dom'
import { useData } from '../../DataContext'
import { today } from '../../api'

export default function DoctorHome() {
  const { id } = useParams()
  const { db } = useData()
  const mine = db.appointments.filter(a => String(a.doctorId) === id && a.status === 'booked')
  return (
    <>
      <h1 className="text-2xl font-bold">Welcome, {db.doctors.find(d => String(d.id) === id)?.name}</h1>
      <p>Waiting today: {mine.filter(a => a.date === today()).length}</p>
      <p>All waiting: {mine.length}</p>
    </>
  )
}

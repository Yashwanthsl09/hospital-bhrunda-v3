import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '@mui/material'
import { useData } from '../../DataContext'
import Reassign from '../common/Reassign'

export default function DoctorEmergency() {
  const { id } = useParams()
  const { db } = useData()
  const navigate = useNavigate()
  const waiting = db.appointments
    .filter(a => String(a.doctorId) === id && a.status === 'booked')
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
  const emergencies = waiting.filter(a => a.emergency)
  const others = waiting.filter(a => !a.emergency)

  return (
    <>
      <h1 className="text-2xl font-bold text-red-700">Emergency cases booked by admin</h1>
      {!emergencies.length && <p>No emergency cases.</p>}
      {emergencies.map(a => (
        <div key={a.id} className="flex flex-col gap-1">
          <Reassign item={a} />
          <Button variant="contained" color="error" onClick={() => navigate(`/doctor/${id}/treat/${a.id}`)}>Open and treat</Button>
        </div>
      ))}
      <h2 className="text-xl font-bold">Leaving urgently? Give remaining patients to another doctor</h2>
      {!others.length && <p>No other patients are waiting.</p>}
      {others.map(a => <Reassign key={a.id} item={a} />)}
    </>
  )
}

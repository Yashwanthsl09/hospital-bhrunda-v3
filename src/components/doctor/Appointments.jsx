import { useNavigate, useParams } from 'react-router-dom'
import { Paper, Button } from '@mui/material'
import { useData } from '../../DataContext'

export default function Appointments() {
  const { id } = useParams()
  const { db } = useData()
  const navigate = useNavigate()
  const list = db.appointments
    .filter(a => String(a.doctorId) === id && a.status === 'booked')
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
  if (!list.length) return <p>No appointments waiting.</p>
  return list.map(a => (
    <Paper key={a.id} className="p-3 flex flex-wrap justify-between gap-2" sx={a.emergency ? { bgcolor: '#fee2e2' } : {}}>
      <span>{a.phone}, {a.name}<br />{a.date} at {a.time} {a.emergency && `(Emergency: ${a.reason})`}</span>
      <Button variant="contained" onClick={() => navigate(`/doctor/${id}/treat/${a.id}`)}>Open</Button>
    </Paper>
  ))
}

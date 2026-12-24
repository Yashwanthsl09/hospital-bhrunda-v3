import { useNavigate, useParams } from 'react-router-dom'
import { Paper, Button } from '@mui/material'
import { useData } from '../../DataContext'
import { api } from '../../api'

export default function PatientList() {
  const { id } = useParams()
  const { db, reload } = useData()
  const navigate = useNavigate()
  const list = db.appointments.filter(a => String(a.doctorId) === id && a.status === 'done')

  async function remove(a) {
    if (!window.confirm(`Delete the record of ${a.name}? This cannot be undone.`)) return
    await api.delete(`/appointments/${a.id}`)
    reload()
  }

  if (!list.length) return <p>No treated patients yet.</p>
  return list.map(a => (
    <Paper key={a.id} className="p-3 flex flex-wrap items-center gap-2">
      <span className="mr-auto">{a.record.name}, {a.phone}, {a.date}</span>
      <Button onClick={() => navigate(`/doctor/${id}/view/${a.id}`)}>Open</Button>
      <Button onClick={() => navigate(`/doctor/${id}/treat/${a.id}`)}>Edit</Button>
      <Button color="error" onClick={() => remove(a)}>Delete</Button>
    </Paper>
  ))
}

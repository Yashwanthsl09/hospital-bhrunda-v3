import { useState } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { Button, TextField } from '@mui/material'
import { useData } from '../../DataContext'
import { api } from '../../api'
import MedicineTable from '../common/MedicineTable'
import Details, { FIELDS } from '../common/Details'

const newMedicine = { name: '', morning: false, afternoon: false, night: false }

export default function Treatment() {
  const { id, aid } = useParams()
  const { pathname } = useLocation()
  const { db, reload } = useData()
  const navigate = useNavigate()
  const item = db.appointments.find(a => String(a.id) === aid && String(a.doctorId) === id)
  const [form, setForm] = useState(item?.record || { name: item?.name, medicines: [newMedicine] })
  const [message, setMessage] = useState('')

  if (!item) return <p>Appointment not found.</p>

  if (pathname.includes('/view/') && item.record) return (
    <>
      <Details item={item} />
      <MedicineTable medicines={item.record.medicines} />
      <Button onClick={() => navigate(-1)}>Back</Button>
    </>
  )

  async function done() {
    if (Object.keys(FIELDS).some(key => !form[key])) return setMessage('Fill all patient details first.')
    const record = { ...form, medicines: form.medicines.filter(m => m.name.trim()) }
    await api.patch(`/appointments/${aid}`, { record, status: 'done' })
    await reload()
    navigate(`/doctor/${id}/patients`)
  }

  return (
    <>
      <p>Patient phone: {item.phone}</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {Object.entries(FIELDS).map(([key, label]) => (
          <TextField key={key} label={label} multiline={key === 'description'} value={form[key] || ''} onChange={e => setForm({ ...form, [key]: e.target.value })} />
        ))}
      </div>
      <MedicineTable medicines={form.medicines} onChange={medicines => setForm({ ...form, medicines })} />
      <p>Tap a time box to add or remove the green tick.</p>
      <Button onClick={() => setForm({ ...form, medicines: [...form.medicines, newMedicine] })}>Add medicine</Button>
      <Button variant="contained" onClick={done}>Done</Button>
      <p className="text-red-700">{message}</p>
    </>
  )
}

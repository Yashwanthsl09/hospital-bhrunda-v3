import { useState } from 'react'
import { Button, TextField, MenuItem } from '@mui/material'
import { useData } from '../../DataContext'
import { api, isFree, today } from '../../api'
import SlotPicker from '../common/SlotPicker'

const empty = { name: '', phone: '', reason: '', doctorId: '', date: today(), time: '' }

export default function EmergencyBooking() {
  const { db, reload } = useData()
  const [form, setForm] = useState(empty)
  const [message, setMessage] = useState('')
  const set = (key, value) => setForm(old => ({ ...old, [key]: value }))

  // earlier treatments of this patient, to help choose the doctor
  const history = db.appointments.filter(a => a.phone === form.phone && a.status === 'done')

  async function book() {
    if (!form.name || !/^\d{10}$/.test(form.phone) || !form.reason || !form.time) return setMessage('Fill every field (phone needs 10 digits).')
    const latest = await reload()
    if (!latest || !isFree(latest, form.doctorId, form.date, form.time)) return setMessage('That slot is no longer free.')
    if (!latest.patients.some(p => p.phone === form.phone)) await api.post('/patients', { name: form.name, phone: form.phone })
    await api.post('/appointments', { ...form, emergency: true, status: 'booked', bookedAt: Date.now() })
    await reload()
    setForm(empty)
    setMessage('Emergency slot booked.')
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Emergency case booking</h1>
      <TextField label="Patient name" value={form.name} onChange={e => set('name', e.target.value)} />
      <TextField label="Patient phone" type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} />
      {history.map(a => (
        <p key={a.id} className="bg-white rounded p-2">Past visit {a.date}, {db.doctors.find(d => d.id === a.doctorId)?.name}: {a.record.description}</p>
      ))}
      <TextField label="Reason" value={form.reason} onChange={e => set('reason', e.target.value)} />
      <TextField select label="Doctor" value={form.doctorId} onChange={e => setForm({ ...form, doctorId: e.target.value, time: '' })}>
        {db.doctors.map(d => <MenuItem key={d.id} value={d.id}>{d.name}{d.blocked.includes(form.date) && ' (unavailable)'}</MenuItem>)}
      </TextField>
      <SlotPicker admin doctorId={form.doctorId} date={form.date} time={form.time} onDate={v => set('date', v)} onTime={v => set('time', v)} />
      <Button variant="contained" color="error" onClick={book}>Book emergency slot</Button>
      <p>{message}</p>
    </>
  )
}

import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '@mui/material'
import { useData } from '../../DataContext'
import { api, isFree } from '../../api'
import SlotPicker from '../common/SlotPicker'

export default function Book() {
  const { id } = useParams()
  const { db, reload } = useData()
  const navigate = useNavigate()
  const [doctorId, setDoctorId] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [message, setMessage] = useState('')
  const patient = db.patients.find(p => String(p.id) === id)

  async function book() {
    const latest = await reload()
    const blocked = latest?.doctors.find(d => d.id === doctorId)?.blocked.includes(date)
    if (!latest || blocked || !isFree(latest, doctorId, date, time)) return setMessage('That slot is no longer free. Choose another.')
    await api.post('/appointments', { doctorId, date, time, phone: patient.phone, name: patient.name, status: 'booked', bookedAt: Date.now() })
    await reload()
    navigate(`/patient/${id}/slots`)
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Choose a doctor</h1>
      {db.doctors.map(d => (
        <Button key={d.id} variant={d.id === doctorId ? 'contained' : 'outlined'} onClick={() => { setDoctorId(d.id); setTime('') }}>{d.name}</Button>
      ))}
      {doctorId && <SlotPicker doctorId={doctorId} date={date} time={time} onDate={setDate} onTime={setTime} />}
      {time && <Button variant="contained" onClick={book}>Book slot</Button>}
      <p>{message}</p>
    </>
  )
}

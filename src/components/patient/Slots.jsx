import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Paper, Button } from '@mui/material'
import { useData } from '../../DataContext'
import { api, isFree } from '../../api'
import SlotPicker from '../common/SlotPicker'

export default function Slots() {
  const { id } = useParams()
  const { db, reload } = useData()
  const [edit, setEdit] = useState(null) // the slot being changed
  const [now, setNow] = useState(Date.now())

  // update the clock every second
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const phone = db.patients.find(p => String(p.id) === id)?.phone
  const list = db.appointments.filter(a => a.phone === phone && a.status === 'booked')
  const canChange = a => !a.emergency && Date.now() - a.bookedAt < 60 * 60 * 1000

  // time left to change the slot, shown as mm:ss
  function timeLeft(a) {
    const seconds = Math.max(0, Math.floor((a.bookedAt + 60 * 60 * 1000 - now) / 1000))
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0')
    const secs = String(seconds % 60).padStart(2, '0')
    return `${mins}:${secs}`
  }

  async function save() {
    const latest = await reload()
    const blocked = latest?.doctors.find(d => d.id === edit.doctorId)?.blocked.includes(edit.date)
    if (!latest || !canChange(edit) || blocked || !isFree(latest, edit.doctorId, edit.date, edit.time, edit.id)) return window.alert('This slot cannot be changed to that time.')
    await api.patch(`/appointments/${edit.id}`, { date: edit.date, time: edit.time })
    await reload()
    setEdit(null)
  }

  if (!list.length) return <p>No booked slots.</p>
  return list.map(a => {
    const doctor = db.doctors.find(d => d.id === a.doctorId)
    return (
      <Paper key={a.id} className="p-3 flex flex-col gap-2" sx={a.emergency ? { bgcolor: '#fee2e2', color: '#b91c1c' } : {}}>
        <p>{a.emergency && <b>Emergency: </b>}{doctor?.name}, {a.date} at {a.time}</p>
        {doctor?.blocked.includes(a.date) && <p>The doctor may be unavailable. The hospital will call you.</p>}
        {canChange(a) && (
          <p className="font-semibold text-teal-700">Time left to change: {timeLeft(a)}</p>
        )}
        {edit?.id === a.id && canChange(a) ? (
          <>
            <SlotPicker doctorId={a.doctorId} date={edit.date} time={edit.time} skipId={a.id} onDate={date => setEdit(old => ({ ...old, date }))} onTime={time => setEdit(old => ({ ...old, time }))} />
            <Button variant="contained" disabled={!edit.time} onClick={save}>Save new time</Button>
          </>
        ) : canChange(a) ? <Button onClick={() => setEdit(a)}>Change slot</Button> : <small>Changes are closed</small>}
      </Paper>
    )
  })
}

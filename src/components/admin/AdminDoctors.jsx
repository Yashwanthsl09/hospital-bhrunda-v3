import { useState } from 'react'
import { Paper, Button, TextField } from '@mui/material'
import { useData } from '../../DataContext'
import { api, today } from '../../api'
import Reassign from '../common/Reassign'

export default function AdminDoctors() {
  const { db, reload } = useData()
  const [dates, setDates] = useState({})

  async function save(doctor, blocked) {
    await api.patch(`/doctors/${doctor.id}`, { blocked })
    reload()
  }

  return db.doctors.map(d => (
    <Paper key={d.id} className="p-3 flex flex-col gap-2">
      <b>{d.name}</b>
      <a href={`tel:${d.phone}`} className="underline">{d.phone}</a>
      <div className="flex flex-wrap gap-2">
        <TextField type="date" size="small" value={dates[d.id] || ''} slotProps={{ htmlInput: { min: today() } }} onChange={e => setDates({ ...dates, [d.id]: e.target.value })} />
        <Button variant="contained" disabled={!dates[d.id] || d.blocked.includes(dates[d.id])} onClick={() => save(d, [...d.blocked, dates[d.id]])}>Block date</Button>
      </div>
      {d.blocked.filter(date => date >= today()).map(date => (
        <div key={date} className="flex flex-col gap-2">
          <Button color="error" onClick={() => save(d, d.blocked.filter(x => x !== date))}>{date} blocked. Unblock</Button>
          {db.appointments.filter(a => a.doctorId === d.id && a.date === date && a.status === 'booked').map(a => <Reassign key={a.id} item={a} />)}
        </div>
      ))}
    </Paper>
  ))
}

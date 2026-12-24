import { Paper, TextField, MenuItem, Button } from '@mui/material'
import { useData } from '../../DataContext'
import { api, isFree } from '../../api'

// One booked appointment with call buttons and "give to another doctor"
export default function Reassign({ item }) {
  const { db, reload } = useData()
  const doctor = db.doctors.find(d => d.id === item.doctorId)
  const others = db.doctors.filter(d => d.id !== item.doctorId && !d.blocked.includes(item.date) && isFree(db, d.id, item.date, item.time, undefined, true))

  async function move(doctorId) {
    if (!window.confirm('Give this patient to the selected doctor?')) return
    await api.patch(`/appointments/${item.id}`, { doctorId })
    reload()
  }

  return (
    <Paper className="p-3 flex flex-col gap-2" sx={item.emergency ? { bgcolor: '#fee2e2' } : {}}>
      <p>{item.name}, {item.phone}, {item.date} at {item.time} ({doctor?.name})</p>
      {item.emergency && <b className="text-red-700">Emergency: {item.reason}</b>}
      <div className="flex flex-wrap gap-2">
        <Button href={`tel:${item.phone}`}>Call patient</Button>
        <Button href={`tel:${doctor?.phone}`}>Call doctor</Button>
      </div>
      <TextField select size="small" label="Alternate doctor" value="" onChange={e => move(e.target.value)}>
        {others.map(d => <MenuItem key={d.id} value={d.id}>{d.name}</MenuItem>)}
      </TextField>
    </Paper>
  )
}

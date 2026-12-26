import { useState } from 'react'
import { Paper, Button } from '@mui/material'
import { useData } from '../../DataContext'
import { api, today } from '../../api'
import Reassign from '../common/Reassign'

const pad = n => String(n).padStart(2, '0')
const label = (date, opts) => new Date(`${date}T00:00`).toLocaleDateString('en-IN', opts)

export default function AdminDoctors() {
  const { db, reload } = useData()
  const [doctorId, setDoctorId] = useState(null)
  const [picked, setPicked] = useState('')
  const [month, setMonth] = useState(() => today().slice(0, 7))

  async function save(doctor, blocked) {
    await api.patch(`/doctors/${doctor.id}`, { blocked })
    setPicked('')
    reload()
  }

  const doctor = db.doctors.find(d => d.id === doctorId) || db.doctors[0]
  if (!doctor) return <p className="text-slate-500">No doctors added yet.</p>

  const [year, mon] = month.split('-').map(Number)
  const offset = new Date(year, mon - 1, 1).getDay()
  const days = new Date(year, mon, 0).getDate()
  const upcoming = doctor.blocked.filter(date => date >= today()).sort()
  const booked = date => db.appointments.filter(a => a.doctorId === doctor.id && a.date === date && a.status === 'booked')

  const shift = step => {
    const next = new Date(year, mon - 1 + step, 1)
    setMonth(`${next.getFullYear()}-${pad(next.getMonth() + 1)}`)
  }

  return (
    <Paper variant="outlined" sx={{ borderRadius: 4, overflow: 'hidden' }} className="flex flex-col md:flex-row">
      <nav className="md:w-64 bg-slate-900 p-3 flex md:flex-col gap-1 overflow-x-auto">
        {db.doctors.map(d => (
          <button
            key={d.id}
            aria-pressed={d.id === doctor.id}
            onClick={() => { setDoctorId(d.id); setPicked('') }}
            className={`shrink-0 text-left rounded-lg px-3 py-2 ${d.id === doctor.id ? 'bg-white text-slate-900' : 'text-slate-300 hover:bg-slate-800'}`}
          >
            <span className="block font-medium">{d.name}</span>
            <span className="block text-xs opacity-70">{d.phone}</span>
          </button>
        ))}
      </nav>

      <div className="flex-1 p-4 flex flex-col gap-4">
        <header className="flex items-center justify-between gap-2">
          <h2 className="text-xl font-semibold">{doctor.name}</h2>
          <Button variant="outlined" href={`tel:${doctor.phone}`}>Call</Button>
        </header>

        <div className="flex items-center justify-between">
          <Button disabled={month <= today().slice(0, 7)} onClick={() => shift(-1)}>Previous</Button>
          <b>{label(`${month}-01`, { month: 'long', year: 'numeric' })}</b>
          <Button onClick={() => shift(1)}>Next</Button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-sm">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(w => <span key={w} className="text-slate-400">{w}</span>)}
          {Array.from({ length: offset }, (_, i) => <span key={`gap${i}`} />)}
          {Array.from({ length: days }, (_, i) => {
            const date = `${month}-${pad(i + 1)}`
            const off = doctor.blocked.includes(date)
            const count = booked(date).length
            const tone = off ? 'bg-rose-100 text-rose-700' : picked === date ? 'bg-blue-600 text-white' : 'bg-slate-50 hover:bg-blue-50'
            return (
              <button key={date} disabled={off || date < today()} onClick={() => setPicked(date)} className={`h-14 rounded-lg disabled:cursor-default ${tone} ${date < today() ? 'opacity-30' : ''}`}>
                <span className="block">{i + 1}</span>
                <span className="block text-[10px]">{off ? 'Blocked' : count ? `${count} booked` : ''}</span>
              </button>
            )
          })}
        </div>

        {picked && (
          <Button variant="contained" onClick={() => save(doctor, [...doctor.blocked, picked])}>
            Block {label(picked, { day: 'numeric', month: 'short' })}
          </Button>
        )}

        {upcoming.map(date => (
          <div key={date} className="border-l-4 border-rose-400 pl-3 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span>{label(date, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
              <Button color="error" size="small" onClick={() => save(doctor, doctor.blocked.filter(x => x !== date))}>Unblock</Button>
            </div>
            {booked(date).map(a => <Reassign key={a.id} item={a} />)}
          </div>
        ))}
      </div>
    </Paper>
  )
}

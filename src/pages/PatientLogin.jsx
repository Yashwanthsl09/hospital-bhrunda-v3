import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { Button, TextField } from '@mui/material'
import { api } from '../api'
import { useData } from '../DataContext'

export default function PatientLogin() {
  const { reload, user, setUser } = useData()
  const [phone, setPhone] = useState('')
  const [name, setName] = useState('')
  const [isNew, setIsNew] = useState(false)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  if (user?.role === 'patient') return <Navigate to={`/patient/${user.id}/home`} replace />

  async function login(e) {
    e.preventDefault()
    if (!/^\d{10}$/.test(phone)) return setMessage('Enter a 10-digit phone number')
    const db = await reload()
    if (!db) return
    let patient = db.patients.find(p => p.phone === phone)
    if (!patient) {
      if (!isNew) { setIsNew(true); return setMessage('New number. Add your name to continue.') }
      if (!name.trim()) return setMessage('Name is required')
      patient = (await api.post('/patients', { name: name.trim(), phone })).data
      await reload()
    }
    setUser({ role: 'patient', id: String(patient.id) })
  }

  return (
    <form onSubmit={login} className="max-w-sm mx-auto p-6 flex flex-col gap-3">
      <h1 className="text-2xl font-bold">Patient login</h1>
      <TextField label="Phone number" type="tel" value={phone} onChange={e => { setPhone(e.target.value); setIsNew(false); setMessage('') }} />
      {isNew && <TextField label="Your name" value={name} onChange={e => setName(e.target.value)} />}
      {message && <p>{message}</p>}
      <Button type="submit" variant="contained">{isNew ? 'Login to continue' : 'Login'}</Button>
      <Button onClick={() => navigate('/')}>Back</Button>
    </form>
  )
}

import { useState } from 'react'
import { useNavigate, useParams, Navigate } from 'react-router-dom'
import { Button, TextField } from '@mui/material'
import { useData } from '../DataContext'

export default function Password({ role }) {
  const { id } = useParams()
  const { db, user, setUser } = useData()
  const [password, setPassword] = useState('')
  const [wrong, setWrong] = useState(false)
  const navigate = useNavigate()
  const person = db[role + 's'].find(p => String(p.id) === id)

  if (!person) return <Navigate to={'/' + role} replace />
  if (user?.role === role && user.id === id) return <Navigate to={`/${role}/${id}/home`} replace />

  function login(e) {
    e.preventDefault()
    if (password === person.password) setUser({ role, id })
    else setWrong(true)
  }

  return (
    <form onSubmit={login} className="max-w-sm mx-auto p-6 flex flex-col gap-3">
      <h1 className="text-2xl font-bold">{person.name}</h1>
      <TextField type="password" label="Password" value={password} error={wrong} helperText={wrong && 'Wrong password'} onChange={e => setPassword(e.target.value)} />
      <Button type="submit" variant="contained">Enter</Button>
      <Button onClick={() => navigate('/' + role)}>Back</Button>
    </form>
  )
}

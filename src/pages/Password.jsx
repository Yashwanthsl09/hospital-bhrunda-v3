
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

  if (user?.role === role && user.id === id)
    return <Navigate to={`/${role}/${id}/home`} replace />

  // Change background according to role
  const backgroundImage =
    role === 'doctor' ? '/s1.png' : '/a1.jpg'

  function login(e) {
    e.preventDefault()

    if (password === person.password) {
      setUser({ role, id })
    } else {
      setWrong(true)
    }
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden p-4">

      {/* Background image */}
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center blur-[2px] brightness-[0.65]"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Login card */}
      <form
        onSubmit={login}
        className="relative z-10 w-full max-w-sm mx-auto p-7 flex flex-col gap-4 rounded-2xl border border-white/40 bg-white/90 shadow-2xl backdrop-blur-md"
      >
        <div className="text-center mb-2">
          

        <p className="mt-2 text-sm text-slate-500">
            Sign in to continue as {role}
          </p>
        </div>

        <h2 className="text-xl font-semibold text-slate-800">
          {person.name}
        </h2>

        <TextField
          fullWidth
          type="password"
          label="Password"
          value={password}
          error={wrong}
          helperText={wrong && 'Wrong password'}
          onChange={e => {
            setPassword(e.target.value)
            setWrong(false)
          }}
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          sx={{
            py: 1.3,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
          }}
        >
          Sign In
        </Button>

        <Button
          onClick={() => navigate('/' + role)}
          sx={{
            textTransform: 'none',
            fontWeight: 600,
          }}
        >
          Back
        </Button>
      </form>
    </main>
  )
}

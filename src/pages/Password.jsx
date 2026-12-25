
import { useState } from 'react'
import { useNavigate, useParams, Navigate } from 'react-router-dom'
import {
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material'
import { useData } from '../DataContext'

export default function Password({ role }) {
  const { id } = useParams()
  const { db, user, setUser } = useData()

  const [password, setPassword] = useState('')
  const [wrong, setWrong] = useState(false)

  // Forgot password states
  const [open, setOpen] = useState(false)
  const [otp, setOtp] = useState('')
  const [generatedOtp, setGeneratedOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otpError, setOtpError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const navigate = useNavigate()

  const person = db[role + 's']?.find(
    p => String(p.id) === id
  )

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

  // Generate demo OTP
  function sendOtp() {
    const confirmSend = window.confirm(
      `Do you want to send an OTP to your registered mobile number?`
    )

    if (!confirmSend) return

    const newOtp = String(
      Math.floor(100000 + Math.random() * 900000)
    )

    setGeneratedOtp(newOtp)
    setOtpSent(true)
    setOtp('')
    setOtpError('')
    setShowPassword(false)

    // Demo OTP - check browser console
    console.log('Demo OTP:', newOtp)

    alert('OTP generated! Check the browser console for demo OTP.')
  }

  // Verify OTP
  function verifyOtp() {
    if (otp === generatedOtp) {
      setShowPassword(true)
      setOtpError('')
    } else {
      setShowPassword(false)
      setOtpError('Incorrect OTP. Please try again.')
    }
  }

  function closeDialog() {
    setOpen(false)
    setOtp('')
    setGeneratedOtp('')
    setOtpSent(false)
    setOtpError('')
    setShowPassword(false)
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

        {/* Forgot Password */}
        <div className="flex justify-end -mt-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline"
          >
            Forgot Password?
          </button>
        </div>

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
          type="button"
          onClick={() => navigate('/' + role)}
          sx={{
            textTransform: 'none',
            fontWeight: 600,
          }}
        >
          Back
        </Button>
      </form>

      {/* Forgot Password Dialog */}
      <Dialog
        open={open}
        onClose={closeDialog}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle className="font-bold">
          Forgot Password?
        </DialogTitle>

        <DialogContent>
          <p className="text-sm text-slate-600 mb-4">
            Verify your identity using the OTP sent to your
            registered mobile number.
          </p>

          <p className="text-sm font-semibold text-slate-800 mb-4">
            Mobile Number: {person.phone || 'Not registered'}
          </p>

          {otpSent && (
            <div className="flex flex-col gap-3 mt-3">
              <TextField
                fullWidth
                label="Enter 6-digit OTP"
                value={otp}
                onChange={e => {
                  setOtp(
                    e.target.value.replace(/\D/g, '').slice(0, 6)
                  )
                  setOtpError('')
                }}
              />

              {otpError && (
                <p className="text-sm text-red-600">
                  {otpError}
                </p>
              )}

              <Button
                variant="contained"
                onClick={verifyOtp}
                disabled={otp.length !== 6}
              >
                Verify OTP
              </Button>

              {showPassword && (
                <div className="rounded-xl border border-green-200 bg-green-50 p-4">
                  <p className="text-sm font-semibold text-green-700">
                    OTP Verified Successfully!
                  </p>

                  <p className="text-sm text-slate-600 mt-2">
                    Your Password:
                  </p>

                  <p className="text-lg font-bold text-slate-900 mt-1">
                    {person.password}
                  </p>
                </div>
              )}
            </div>
          )}
        </DialogContent>

        <DialogActions className="p-4">
          <Button
            color="inherit"
            onClick={closeDialog}
          >
            Cancel
          </Button>

          {!otpSent && (
            <Button
              variant="contained"
              onClick={sendOtp}
              disabled={!person.phone}
            >
              OK
            </Button>
          )}

          
        </DialogActions>
      </Dialog>
    </main>
  )
}

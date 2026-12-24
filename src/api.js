import axios from 'axios'
// same computer address as the website, so phones work too
export const api = axios.create({
  baseURL: import.meta.env.PROD
    ? 'https://hospital-bhrunda-v3.onrender.com'
    : `http://${window.location.hostname}:3001`
})

export const TIMES = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00']
export const today = () => new Date().toLocaleDateString('en-CA') // YYYY-MM-DD

// is this doctor's slot free? (skipId = appointment being changed)
export function isFree(db, doctorId, date, time, skipId, allowPast) {
  const past = !allowPast && new Date(`${date}T${time}`) < new Date()
  const taken = db.appointments.some(a => a.id !== skipId && a.doctorId === doctorId && a.date === date && a.time === time)
  return !past && !taken
}

import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '@mui/material'
import { useData } from '../../DataContext'

export default function PatientHome() {
  const { id } = useParams()
  const { db } = useData()
  const navigate = useNavigate()
  return (
    <>
      <h1 className="text-2xl font-bold">Welcome, {db.patients.find(p => String(p.id) === id)?.name}</h1>
      <Button variant="contained" onClick={() => navigate(`/patient/${id}/book`)}>Book an appointment</Button>
    </>
  )
}

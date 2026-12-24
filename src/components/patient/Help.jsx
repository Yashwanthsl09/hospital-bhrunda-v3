import { Button } from '@mui/material'
import { useData } from '../../DataContext'

export default function Help() {
  const { db } = useData()
  return (
    <>
      <h1 className="text-2xl font-bold">Emergency</h1>
      <Button size="large" variant="contained" href={`tel:${db.contacts.admin}`}>Call admin: {db.contacts.admin}</Button>
      <Button size="large" variant="contained" color="error" href={`tel:${db.contacts.ambulance}`}>Call ambulance: {db.contacts.ambulance}</Button>
    </>
  )
}

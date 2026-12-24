import { useParams } from 'react-router-dom'
import { useData } from '../../DataContext'
import Details from '../common/Details'
import MedicineTable from '../common/MedicineTable'

export default function MyTreatment() {
  const { id } = useParams()
  const { db } = useData()
  const phone = db.patients.find(p => String(p.id) === id)?.phone
  const list = db.appointments.filter(a => a.phone === phone && a.status === 'done')
  if (!list.length) return <p>No treatment records yet.</p>
  return list.map(a => (
    <section key={a.id} className="flex flex-col gap-2">
      <h2 className="font-bold">{a.date}, {db.doctors.find(d => d.id === a.doctorId)?.name}</h2>
      <Details item={a} />
      <MedicineTable medicines={a.record.medicines} />
    </section>
  ))
}

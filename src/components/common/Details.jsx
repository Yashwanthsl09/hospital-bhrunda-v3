export const FIELDS = { name: 'Name', age: 'Age', height: 'Height (cm)', weight: 'Weight (kg)', pulse: 'Pulse', sugar: 'Sugar', bp: 'BP', description: 'Description' }

export default function Details({ item }) {
  return (
    <dl className="bg-white rounded p-3 grid sm:grid-cols-2 gap-2">
      {Object.entries(FIELDS).map(([key, label]) => (
        <div key={key}><dt className="font-bold">{label}</dt><dd className="break-words">{item.record[key]}</dd></div>
      ))}
    </dl>
  )
}

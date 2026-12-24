export const PARTS = ['morning', 'afternoon', 'night']

// Pass onChange to make it editable; without it the table is read only
export default function MedicineTable({ medicines, onChange }) {
  const update = (i, key, value) => onChange(medicines.map((m, n) => n === i ? { ...m, [key]: value } : m))
  return (
    <div className="overflow-x-auto">
      <table className="w-full bg-white text-center [&_td]:border [&_th]:border [&_td]:p-2 [&_th]:p-1">
        <thead><tr><th>No.</th><th>Medicine</th>{PARTS.map(p => <th key={p} className="capitalize">{p}</th>)}</tr></thead>
        <tbody>
          {medicines.map((m, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{onChange ? <input className="w-full min-w-28 border rounded p-1" aria-label="Medicine name" value={m.name} onChange={e => update(i, 'name', e.target.value)} /> : m.name}</td>
              {PARTS.map(p => (
                <td key={p} aria-label={`${p} ${m[p] ? 'yes' : 'no'}`} onClick={() => onChange && update(i, p, !m[p])} className="cursor-pointer text-2xl text-green-600">{m[p] ? '✔' : ''}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

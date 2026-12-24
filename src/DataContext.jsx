import { createContext, useContext, useEffect, useState } from 'react'
import { api } from './api'

const DataContext = createContext()
export const useData = () => useContext(DataContext)

export function DataProvider({ children }) {
  const [db, setDb] = useState(null)
  const [error, setError] = useState('')
  const [user, setUser] = useState(JSON.parse(sessionStorage.getItem('user')))

  async function reload() {
    try {
      const res = await api.get('/db')
      setDb(res.data)
      setError('')
      return res.data
    } catch {
      setError('Cannot reach the data server. Run: npm run server')
    }
  }

  useEffect(() => {
    reload()
    const timer = setInterval(reload, 5000) // shows changes made on other devices
    return () => clearInterval(timer)
  }, [])

  useEffect(() => { sessionStorage.setItem('user', JSON.stringify(user)) }, [user])

  if (!db) return <p className="p-6">{error || 'Loading...'}</p>
  return <DataContext.Provider value={{ db, reload, user, setUser }}>{children}</DataContext.Provider>
}

import { useEffect, useState } from 'react'
import { fetchAPI } from '../utils/fetchAPI'

export default function DashboardDeveloper({ sessionId }) {
  const [users, setUsers] = useState([])
  useEffect(() => {
    fetch('/functions/users').then(r => r.json()).then(setUsers)
  }, [])

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Dashboard Developer</h1>
      <table className="w-full table-auto border">
        <thead>
          <tr>
            <th>Username</th>
            <th>Saldo Koin</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.username}</td>
              <td>{u.coins}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
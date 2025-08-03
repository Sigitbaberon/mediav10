import { useEffect, useState } from 'react'
import { fetchAPI } from '../utils/fetchAPI'

export default function TaskList({ sessionId }) {
  const [tasks, setTasks] = useState([])
  useEffect(() => {
    fetchAPI('/functions/tasks', { action: 'list', sessionId }).then(setTasks)
  }, [sessionId])

  const submitTask = async (taskId) => {
    const res = await fetchAPI('/functions/tasks', { action: 'submit', sessionId, taskId })
    if (res.success && res.link) window.open(res.link, '_blank')
    // update list
    fetchAPI('/functions/tasks', { action: 'list', sessionId }).then(setTasks)
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Daftar Tugas</h1>
      <table className="w-full table-auto border">
        <thead>
          <tr>
            <th>Konten</th>
            <th>Target Like</th>
            <th>Like Saat Ini</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(t => (
            <tr key={t.id}>
              <td><a href={t.link} target="_blank" rel="noreferrer">{t.link}</a></td>
              <td>{t.like_target}</td>
              <td>{t.current_like}</td>
              <td>
                {t.status === 'open' && <button className="btn" onClick={() => submitTask(t.id)}>Selesaikan & Dapat Koin</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
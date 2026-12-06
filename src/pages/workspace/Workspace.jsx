import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import CourseBanner from '../../components/workspace/CourseBanner'
import './styles.css'

const storageKey = 'company-workspace-tasks'

function readTasks() {
  try {
    const tasks = JSON.parse(localStorage.getItem(storageKey))
    return Array.isArray(tasks) ? tasks : []
  } catch {
    return []
  }
}

function App() {
  const [tasks, setTasks] = useState(readTasks)
  const [title, setTitle] = useState('')
  const [saveFailed, setSaveFailed] = useState(false)
  const remaining = tasks.filter((task) => !task.done).length

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks))
      setSaveFailed(false)
    } catch {
      setSaveFailed(true)
    }
  }, [tasks])

  function addTask(event) {
    event.preventDefault()
    const name = title.trim()
    if (!name) return
    const task = { id: crypto.randomUUID(), name, done: false }
    setTasks((current) => [...current, task])
    setTitle('')
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) => task.id === id ? { ...task, done: !task.done } : task)
    )
  }

  function removeTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <>
      <main>
        <CourseBanner />
        <div className="workspace" id="workspace">
          <h2>Tasks</h2>
          <p className="summary" aria-live="polite">{remaining} remaining · {tasks.length - remaining} complete</p>
          <section className="panel" aria-label="Task list">
            <form onSubmit={addTask}>
              <label htmlFor="task">New task</label>
              <div className="form-row">
                <input id="task" value={title} onChange={(event) => setTitle(event.target.value)}
                  placeholder="What needs to get done?" required maxLength={160} />
                <button className="add" disabled={!title.trim()}>Add task</button>
              </div>
            </form>
            {saveFailed && <p role="status">Browser storage is unavailable. Tasks may disappear on reload.</p>}
            {tasks.length === 0 ? <p className="empty">Your task list is empty.</p> : (
              <ul>
                {tasks.map((task) => (
                  <li key={task.id}>
                    <label className="task">
                      <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
                      <span>{task.name}</span>
                    </label>
                    <button type="button" className="remove" aria-label={`Remove ${task.name}`}
                      onClick={() => removeTask(task.id)}>Remove</button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)

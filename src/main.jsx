import React from 'react'
import { createRoot } from 'react-dom/client'
import { loadPublicPage } from './routes/publicRoutes'

async function mount() {
  const path = location.pathname.replace(/\/$/, '')
  if (path === '/workspace') {
    await import('./pages/workspace/Workspace')
    return
  }
  const [{ default: Travel }] = await Promise.all([
    import('./app/Travel'),
    loadPublicPage(location.pathname),
  ])
  createRoot(document.getElementById('root')).render(<Travel />)
}
mount()

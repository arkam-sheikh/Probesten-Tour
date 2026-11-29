import React from 'react'
import { createRoot } from 'react-dom/client'
import Travel from './Travel'

if (location.pathname.replace(/\/$/, '') === '/workspace') {
  import('./Workspace')
} else {
  createRoot(document.getElementById('root')).render(<Travel />)
}

import React from 'react'
import { createRoot } from 'react-dom/client'
import Travel from './Travel'
import './travel.css'

if (location.pathname.replace(/\/$/, '') === '/workspace') {
  import('./Workspace')
} else {
  createRoot(document.getElementById('root')).render(<Travel />)
}

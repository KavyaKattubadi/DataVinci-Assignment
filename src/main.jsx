import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import DebugPanel from './components/DebugPanel.jsx'
import './styles/global.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
)

// mount debug panel separately to avoid breaking layout
const dbg = document.createElement('div')
dbg.id = 'debug-panel-root'
document.body.appendChild(dbg)
import { createRoot as createRoot2 } from 'react-dom/client'
createRoot2(document.getElementById('debug-panel-root')).render(<DebugPanel />)

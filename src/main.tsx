import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/funnel-display'
import '@fontsource-variable/funnel-sans'
import './styles/globals.css'
import { App } from './app/App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

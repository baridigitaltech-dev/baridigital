import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const saved = localStorage.getItem('bari-theme')
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches
const theme = saved === 'light' || saved === 'dark' ? saved : prefersLight ? 'light' : 'dark'
document.documentElement.setAttribute('data-theme', theme)
document.documentElement.classList.add(theme)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

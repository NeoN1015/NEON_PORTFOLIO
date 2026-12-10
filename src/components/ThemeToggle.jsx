import { useEffect, useState } from 'react'
import { ScrollTrigger } from '../motion.jsx'

const MODES = [['dark', 'Emerge'], ['light', 'Framed']]

function saved() {
  try { return localStorage.getItem('theme') || 'dark' } catch { return 'dark' }
}

export default function ThemeToggle() {
  const [mode, setMode] = useState(saved)

  useEffect(() => {
    document.documentElement.dataset.theme = mode
    try { localStorage.setItem('theme', mode) } catch { /* storage blocked: still switches */ }
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [mode])

  return (
    <div className="modes" role="radiogroup" aria-label="Theme">
      {MODES.map(([id, label]) => (
        <button key={id} type="button" role="radio" aria-checked={mode === id} onClick={() => setMode(id)}>
          <i aria-hidden="true" />{label}
        </button>
      ))}
    </div>
  )
}

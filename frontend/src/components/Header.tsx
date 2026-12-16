import { useEffect, useState } from 'react'

function preferredTheme(): boolean {
  try {
    const saved = localStorage.getItem('analyst-theme')
    if (saved === 'dark' || saved === 'light') return saved === 'dark'
  } catch { /* Fall back to the system preference. */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

interface Props {
  health: 'checking' | 'online' | 'unavailable'
  refreshing: boolean
  onRefresh: () => void
}

export function Header({ health, refreshing, onRefresh }: Props) {
  const [dark, setDark] = useState(preferredTheme)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])

  function toggleTheme() {
    const next = !dark
    setDark(next)
    try { localStorage.setItem('analyst-theme', next ? 'dark' : 'light') } catch { /* Optional preference. */ }
  }

  return (
    <header className="topbar">
      <div className="breadcrumb"><span>Workspace</span><b>/</b><strong>Overview</strong></div>
      <div className="header-actions">
        <button type="button" className={`api-status ${health}`} onClick={onRefresh} disabled={refreshing}
          aria-label="Refresh backend status and datasets" title="Check API status and reload datasets">
          <span className="status-dot" aria-hidden="true" />
          {health === 'online' ? 'Demo API online' : health === 'checking' ? 'Checking API' : 'Demo API unavailable'}
          <span className="refresh-symbol" aria-hidden="true">↻</span>
        </button>
        <button type="button" className="theme-button" onClick={toggleTheme}
          aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} title={`Switch to ${dark ? 'light' : 'dark'} mode`}>
          {dark ? '☼' : '☾'}
        </button>
        <div className="avatar" title="Local workspace">DP</div>
      </div>
    </header>
  )
}

import { useEffect, useState } from 'react'
import { ApiError, getDatabases, getHealth, queryAgent } from './api/client'
import type { Dataset, QueryRequest } from './api/types'
import { Header } from './components/Header'
import { DatasetSelector } from './components/DatasetSelector'
import { QuestionForm } from './components/QuestionForm'
import { ExampleQuestions } from './components/ExampleQuestions'
import { AnswerCard, type CompletedQuery } from './components/AnswerCard'
import { exampleQuestions } from './examples'

export default function App() {
  const [datasets, setDatasets] = useState<Dataset[]>([])
  const [selected, setSelected] = useState('')
  const [question, setQuestion] = useState('')
  const [discovering, setDiscovering] = useState(true)
  const [discoveryError, setDiscoveryError] = useState<string | null>(null)
  const [health, setHealth] = useState<'checking' | 'online' | 'unavailable'>('checking')
  const [busy, setBusy] = useState(false)
  const [slow, setSlow] = useState(false)
  const [result, setResult] = useState<CompletedQuery | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [lastRequest, setLastRequest] = useState<QueryRequest | null>(null)

  async function discover() {
    setDiscovering(true)
    setDiscoveryError(null)
    setHealth('checking')
    const [profiles, status] = await Promise.allSettled([getDatabases(), getHealth()])
    if (profiles.status === 'fulfilled') {
      setDatasets(profiles.value)
      setSelected(previous => profiles.value.some(item => item.id === previous) ? previous : profiles.value[0].id)
    } else {
      setDiscoveryError('We couldn’t load the demo datasets. Check that the API is available, then retry.')
    }
    setHealth(status.status === 'fulfilled' && status.value ? 'online' : 'unavailable')
    setDiscovering(false)
  }

  useEffect(() => { void discover() }, [])
  useEffect(() => {
    if (!busy) { setSlow(false); return }
    const timer = window.setTimeout(() => setSlow(true), 10000)
    return () => window.clearTimeout(timer)
  }, [busy])

  async function submit(request: QueryRequest) {
    if (busy || !request.question.trim() || request.question.length > 4000) return
    setBusy(true)
    setResult(null)
    setError(null)
    setLastRequest(request)
    const datasetName = datasets.find(item => item.id === request.database)?.name || request.database
    try {
      const answer = await queryAgent(request)
      setResult({ answer, question: request.question, datasetName })
      setHealth('online')
    } catch (failure) {
      setError(failure instanceof ApiError ? failure.message : 'The request could not be completed. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  const canSubmit = !!selected && !!question.trim() && question.length <= 4000 && !busy && !discovering
  const selectedDataset = datasets.find(item => item.id === selected)

  return (
    <div className="app-shell">
      <a href="#main" className="skip-link">Skip to workspace</a>
      <aside className="sidebar">
        <a href="#overview" className="sidebar-brand" aria-label="DataPilot AI home">
          <span className="brand-mark"><span /><span /><span /></span>
          <span className="brand-name">DataPilot<span>AI</span><small>INTELLIGENCE WORKSPACE</small></span>
        </a>
        <div className="sidebar-section-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="side-link active" href="#overview"><span className="nav-icon">◫</span> Overview</a>
          <a className="side-link" href="#ask-data"><span className="nav-icon">⌕</span> AI Analyst</a>
          <a className="side-link" href="#datasets"><span className="nav-icon">▤</span> Datasets</a>
          <a className="side-link" href="#how-it-works"><span className="nav-icon">⌘</span> How it works</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="secure-note"><span className="secure-icon">✓</span><div><strong>Read-only by design</strong><small>Queries cannot modify your data.</small></div></div>
          <div className="sidebar-version">DATAPILOT AI <span>LOCAL WORKSPACE</span></div>
        </div>
      </aside>

      <div className="main-column">
        <Header health={health} refreshing={discovering || busy} onRefresh={() => void discover()} />
        <main id="main" className="page-main">
          <section id="overview" className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot" /> YOUR DATA, IN CONVERSATION</div>
              <h1>Ask your data.<br /><span>Get a clear answer.</span></h1>
              <p className="welcome-copy">Ask business questions in plain English. Your AI analyst explores the schema, runs guarded read-only SQL and turns results into clear answers.</p>
            </div>
            <div className="welcome-chip"><span className="chip-spark">✳</span><div><strong>AI-powered analysis</strong><small>Natural language to insights</small></div></div>
          </section>

          <section className="metric-strip" aria-label="Workspace status">
            <div className="metric-card"><span className="metric-icon purple">▤</span><div><small>AVAILABLE DATASETS</small><strong>{discovering ? '…' : datasets.length}</strong><span>Connected profiles</span></div></div>
            <div className="metric-card"><span className="metric-icon green">⌁</span><div><small>API STATUS</small><strong className={`status-value ${health}`}>{health === 'online' ? 'Online' : health === 'checking' ? 'Checking' : 'Offline'}</strong><span>Backend connection</span></div></div>
            <div className="metric-card"><span className="metric-icon amber">◈</span><div><small>QUERY MODE</small><strong>Read-only</strong><span>Protected SQL execution</span></div></div>
          </section>

          <div className="section-heading" id="datasets">
            <div><span className="section-kicker">01 / DATA SOURCE</span><h2>Choose your dataset</h2></div>
            <span className="section-hint">Select a data environment to explore</span>
          </div>

          <section className="workspace-grid" id="ask-data">
            <div className="left-stack">
              <section className="surface-card dataset-card" aria-label="Dataset selection">
                <div className="card-heading"><div><span className="section-kicker">CONNECTED SOURCES</span><h3>Explore your data</h3></div><span className="live-label"><i /> LIVE</span></div>
                {discovering && !datasets.length ? <p className="discovery-status">Loading available datasets…</p> : null}
                {discoveryError && <div className="discovery-error" role="alert"><p>{discoveryError}</p><button className="secondary-button" type="button" disabled={discovering} onClick={() => void discover()}>Retry connection</button></div>}
                {!!datasets.length && <DatasetSelector datasets={datasets} selected={selected} disabled={busy || discovering} onSelect={setSelected} />}
                {selectedDataset && <div className="selected-source"><span className="source-check">✓</span><span>Selected source</span><strong>{selectedDataset.name}</strong></div>}
              </section>

              <section className="surface-card ask-card">
                <div className="card-heading"><div><span className="section-kicker">02 / ASK YOUR DATA</span><h3>What would you like to know?</h3></div><span className="ai-pill">✳ AI ANALYST</span></div>
                <QuestionForm question={question} busy={busy} canSubmit={canSubmit} onChange={setQuestion}
                  onSubmit={() => void submit({ question: question.trim(), database: selected })} />
                <ExampleQuestions questions={exampleQuestions[selected] || []} disabled={busy || discovering} onChoose={setQuestion} />
              </section>
            </div>

            <div className="right-stack">
              <AnswerCard result={result} busy={busy} slow={slow} error={error}
                onRetry={() => { if (lastRequest) void submit(lastRequest) }} />
              <section className="surface-card process-card" id="how-it-works">
                <div className="card-heading"><div><span className="section-kicker">UNDER THE HOOD</span><h3>From question to clarity</h3></div></div>
                <div className="process-steps">
                  <div><span>01</span><p><strong>Understand</strong><small>Discover tables, columns and relationships.</small></p></div>
                  <div><span>02</span><p><strong>Analyze</strong><small>Generate and execute constrained SQL.</small></p></div>
                  <div><span>03</span><p><strong>Explain</strong><small>Return an answer grounded in query results.</small></p></div>
                </div>
              </section>
            </div>
          </section>
          <footer className="page-footer"><span>DataPilot AI · Ask better questions of your data.</span><span>Local development workspace · Synthetic datasets</span></footer>
        </main>
      </div>
    </div>
  )
}

import { useState } from 'react'
import './App.css'

interface Stage {
  name: string
  status: 'pending' | 'running' | 'success' | 'failed'
}

const initialStages: Stage[] = [
  { name: 'Checkout', status: 'success' },
  { name: 'Build', status: 'success' },
  { name: 'Test', status: 'failed' },
  { name: 'Deploy', status: 'pending' },
]

function App() {
  const [stages, setStages] = useState<Stage[]>(initialStages)

  const runPipeline = () => {
    // simple simulation: cycle each stage through statuses
    setStages((prev) =>
      prev.map((s) => {
        if (s.status === 'pending') return { ...s, status: 'running' }
        if (s.status === 'running') return { ...s, status: 'success' }
        if (s.status === 'failed') return { ...s, status: 'running' }
        return s
      })
    )
  }

  return (
    <div id="app">
      <header className="header">
        <h1 className="title">CI/CD Testing Dashboard</h1>
      </header>

      <main>
        <section className="pipeline">
          {stages.map((stage) => (
            <div key={stage.name} className={`stage ${stage.status}`}>
              <span className="stage-name">{stage.name}</span>
              <span className="stage-status">{stage.status}</span>
            </div>
          ))}
        </section>
        <button className="run" onClick={runPipeline}>
          Run Pipeline
        </button>
      </main>

      <footer className="footer">
        <p>Designed for CI/CD learning & testing</p>
      </footer>
    </div>
  )
}

export default App

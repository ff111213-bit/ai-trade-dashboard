import { useState } from 'react'
import PixelOffice from '../components/office/PixelOffice'
import AgentCard from '../components/agents/AgentCard'
import SystemConsole from '../components/agents/SystemConsole'
import { mockAgents, mockConsoleLogs, mockKPI } from '../data/mockData'
import { useApi } from '../hooks/useApi'

export default function AIAgents() {
  const { data: agents } = useApi('/api/agents',        mockAgents,      15000)
  const { data: logs }   = useApi('/api/agents/logs',   mockConsoleLogs,  5000)
  const { data: kpi }    = useApi('/api/dashboard/kpi', mockKPI,         30000)
  const [view, setView]  = useState('office')
  const [localAgents, setLocalAgents] = useState(null)

  const displayed = localAgents ?? agents ?? []

  async function handleAction(agentId, action) {
    try {
      const res = await fetch(`/api/agents/${agentId}/action/${action}`, { method: 'POST' })
      if (res.ok) {
        const json = await res.json()
        setLocalAgents(prev =>
          (prev ?? displayed).map(a => a.id === agentId ? { ...a, status: json.new_status } : a)
        )
        return
      }
    } catch { /* mock fallback */ }
    setLocalAgents(prev =>
      (prev ?? displayed).map(a => {
        if (a.id !== agentId) return a
        const s = action.includes('start') || action.includes('resume') ? 'working'
                : action.includes('stop')  || action.includes('halt')   ? 'stopped'
                : a.status
        return { ...a, status: s }
      })
    )
  }

  if (view === 'grid') {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-5">
        <div className="flex justify-end">
          <button onClick={() => setView('office')}
            className="px-btn-green text-[10px]">🎮 Office View</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {displayed.map(agent => (
            <AgentCard key={agent.id} agent={agent} onAction={handleAction} />
          ))}
        </div>
        <SystemConsole logs={logs ?? []} title="AGENT CONSOLE" />
      </div>
    )
  }

  return (
    // No wrapper — PixelOffice manages its own full-screen height
    <div className="relative">
      {/* View toggle — top-right float */}
      <div className="absolute top-2 right-3 z-30 flex gap-1">
        <button onClick={() => setView('office')}
          className="text-[10px] px-2 py-1 rounded border bg-px-green/15 text-px-green border-px-green/30">
          🎮 Office
        </button>
        <button onClick={() => setView('grid')}
          className="text-[10px] px-2 py-1 rounded border text-px-muted border-px-muted/20 hover:border-px-muted/40">
          ⊞ Grid
        </button>
      </div>

      <PixelOffice
        agents={displayed}
        logs={logs ?? []}
        kpi={kpi}
        onAction={handleAction}
      />
    </div>
  )
}

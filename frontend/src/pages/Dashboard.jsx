import { useState } from 'react'
import KPICards from '../components/trading/KPICards'
import EquityCurve from '../components/trading/EquityCurve'
import DailyPnL from '../components/trading/DailyPnL'
import SessionClock from '../components/trading/SessionClock'
import RiskCalculator from '../components/trading/RiskCalculator'
import DrawdownMeter from '../components/trading/DrawdownMeter'
import AIAnalysis from '../components/trading/AIAnalysis'
import CryptoWatchlist from '../components/trading/CryptoWatchlist'
import SystemConsole from '../components/agents/SystemConsole'
import StatusDot from '../components/common/StatusDot'
import PixelCard from '../components/common/PixelCard'
import { mockKPI, mockEquity, mockDailyPnL, mockConsoleLogs, mockAgents } from '../data/mockData'
import { useApi } from '../hooks/useApi'

// Tooltip wrapper
function TipCard({ title, tooltip, children, className }) {
  return (
    <div className={`group relative ${className ?? ''}`} title={tooltip}>
      {children}
      {tooltip && (
        <div className="absolute bottom-full left-0 mb-1 z-50 hidden group-hover:block w-56 bg-px-surface border border-px-border rounded px-2 py-1.5 text-[9px] text-px-dim leading-relaxed shadow-xl pointer-events-none">
          {tooltip}
        </div>
      )}
    </div>
  )
}

// Status badge
function SystemStatus({ agents }) {
  const working = (agents ?? []).filter(a => ['working','scanning','thinking'].includes(a.status)).length
  const total   = (agents ?? []).length
  const allOk   = working === total - 1 // XAUGOD stopped is expected
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded border text-[10px] ${
      allOk ? 'bg-px-green/10 border-px-green/30 text-px-green' : 'bg-px-yellow/10 border-px-yellow/30 text-px-yellow'
    }`}>
      <span className={`w-1.5 h-1.5 rounded-full ${allOk ? 'bg-px-green animate-pulse' : 'bg-px-yellow animate-pulse'}`} />
      {working}/{total} agents active
    </div>
  )
}

export default function Dashboard({ tick, connected }) {
  const { data: kpi }    = useApi('/api/dashboard/kpi',       mockKPI,         30000)
  const { data: equity } = useApi('/api/dashboard/equity',    mockEquity,      60000)
  const { data: daily }  = useApi('/api/dashboard/daily-pnl', mockDailyPnL,    60000)
  const { data: agents } = useApi('/api/agents',              mockAgents,      15000)
  const { data: logs }   = useApi('/api/agents/logs',         mockConsoleLogs,  5000)
  const [showCalc, setShowCalc] = useState(false)

  const currentPrice = tick?.bid ?? 2332

  return (
    <div className="space-y-5">

      {/* ── Page header ── */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-px-text">ภาพรวมระบบ</h1>
          <p className="text-xs text-px-muted mt-0.5">บัญชี XAU v2 · UT-Bot × Claude (magic 27182) · อัปเดตอัตโนมัติ</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <SystemStatus agents={agents} />
          <button onClick={() => setShowCalc(v => !v)}
            className={`px-btn-yellow text-[10px] ${showCalc ? 'bg-px-yellow/20' : ''}`}>
            🧮 คำนวณ Lot
          </button>
          {tick && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-px-yellow/30 bg-px-yellow/5 text-sm">
              <span className="text-px-muted text-[10px]">XAUUSD</span>
              <span className="text-px-yellow font-black tabular-nums">{tick.bid?.toFixed(2)}</span>
            </div>
          )}
        </div>
      </div>

      {/* ── Risk Calculator (collapsible) ── */}
      {showCalc && <RiskCalculator currentPrice={currentPrice} />}

      {/* ── KPI Cards with tooltip explanations ── */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-[10px] uppercase tracking-widest text-px-muted">ผลการเทรด (KPI)</h2>
          <span className="text-[9px] text-px-muted">· hover เพื่อดูคำอธิบาย</span>
        </div>
        <KPICards kpi={kpi} />
      </div>

      {/* ── Charts + Session clock ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <EquityCurve data={equity ?? []} />
          <DailyPnL    data={daily  ?? []} />
        </div>
        <div className="space-y-4">
          <SessionClock />
          <CryptoWatchlist thbRate={32.52} />
          <DrawdownMeter kpi={kpi} accountBalance={500} />
          <AIAnalysis />
        </div>
      </div>

      {/* ── Agents + Console ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Agent status cards */}
        <PixelCard>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[10px] uppercase tracking-widest text-px-muted">AI Agents</h3>
            <a href="/agents" className="text-[9px] text-px-green hover:underline">ดูออฟฟิศ →</a>
          </div>
          <div className="space-y-2.5">
            {(agents ?? []).map((a) => (
              <div key={a.id} className="flex items-center gap-3">
                <div
                  className="w-6 h-6 rounded text-[10px] font-bold flex items-center justify-center border shrink-0"
                  style={{ background: a.avatar_color+'18', borderColor: a.avatar_color+'40', color: a.avatar_color }}
                >
                  {a.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-px-text">{a.name}</span>
                    <StatusDot status={a.status} showLabel size="sm" />
                  </div>
                  <p className="text-[9px] text-px-muted truncate">{a.current_task}</p>
                </div>
                {a.task_progress != null && (
                  <div className="shrink-0 text-right">
                    <div className="text-[9px] text-px-muted">{a.task_progress}%</div>
                    <div className="w-12 h-0.5 bg-px-border rounded-full overflow-hidden mt-0.5">
                      <div className="h-full rounded-full" style={{ width:`${a.task_progress}%`, background: a.avatar_color }} />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </PixelCard>

        {/* System console */}
        <SystemConsole logs={logs ?? []} />
      </div>

      {/* ── Quick guide ── */}
      <PixelCard className="bg-px-surface/50">
        <div className="text-[10px] uppercase tracking-widest text-px-muted mb-3">คู่มือการใช้งานด่วน</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { icon:'🤖', page:'AI Agents', desc:'ดูตัวละคร agent ทำงานในออฟฟิศ กด action เพื่อ start/stop XAUGOD' },
            { icon:'🥇', page:'XAU v2',   desc:'ดู KPI รายละเอียด equity curve และรายการไม้เทรดทั้งหมด' },
            { icon:'📒', page:'Journal',  desc:'บันทึกทุกไม้ วิเคราะห์ R-distribution และ emotion tracking' },
            { icon:'💰', page:'Affiliate',desc:'ติดตาม commission Bybit + Bitget พร้อมแผนภูมิรายเดือน' },
          ].map(({ icon, page, desc }) => (
            <div key={page} className="flex gap-2">
              <span className="text-lg shrink-0">{icon}</span>
              <div>
                <div className="text-[10px] font-bold text-px-text">{page}</div>
                <div className="text-[9px] text-px-muted leading-relaxed">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </PixelCard>

    </div>
  )
}

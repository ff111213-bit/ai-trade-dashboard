import { useState, useEffect } from 'react'
import clsx from 'clsx'
import AgentSprite from './CharacterSprites'
import TeamChat from './TeamChat'
import LofiPlayer from './LofiPlayer'
import SystemConsole from '../agents/SystemConsole'
import StatusDot from '../common/StatusDot'

const CHAR_SCALE = 1.85   // character + desk scale — tuned for full-screen

// ── Desk SVG (scales with CHAR_SCALE) ────────────────────────────────────────
function Desk({ color = '#00ff88', scale = 1 }) {
  const w = Math.round(90 * scale)
  const h = Math.round(66 * scale)
  return (
    <svg width={w} height={h} viewBox="0 0 90 66"
         style={{ imageRendering: 'pixelated', shapeRendering: 'crispEdges', display: 'block' }}>
      <rect x="23" y="0"  width="44" height="30" fill="#0d1117" />
      <rect x="25" y="2"  width="40" height="26" fill={color} opacity="0.12" />
      <rect x="27" y="6"  width="30" height="2"  fill={color} opacity="0.55" />
      <rect x="27" y="10" width="22" height="2"  fill={color} opacity="0.38" />
      <rect x="27" y="14" width="28" height="2"  fill={color} opacity="0.46" />
      <rect x="27" y="18" width="18" height="2"  fill={color} opacity="0.30" />
      <rect x="27" y="22" width="24" height="2"  fill={color} opacity="0.40" />
      <rect x="21" y="-2" width="48" height="34" fill="none" stroke="#1e2d4a" strokeWidth="2" />
      <rect x="40" y="30" width="10" height="7"  fill="#2a2a3a" />
      <rect x="31" y="35" width="28" height="4"  fill="#222230" />
      <rect x="0"  y="40" width="90" height="7"  fill="#5c3d1e" />
      <rect x="0"  y="47" width="90" height="3"  fill="#3d2810" />
      <rect x="18" y="42" width="54" height="5"  fill="#1a2035" />
      <rect x="20" y="43" width="50" height="3"  fill="#222840" />
      <rect x="74" y="36" width="10" height="9"  fill="#c0745a" />
      <rect x="84" y="39" width="4"  height="4"  fill="#c0745a" />
      <rect x="76" y="38" width="6"  height="5"  fill="#8b4513" opacity="0.5" />
      <rect x="5"  y="50" width="7"  height="16" fill="#5c3d1e" />
      <rect x="78" y="50" width="7"  height="16" fill="#5c3d1e" />
    </svg>
  )
}

// ── Single desk station ───────────────────────────────────────────────────────
function DeskStation({ agent, onAction }) {
  const [phraseIdx, setPhraseIdx] = useState(0)
  const phrases = (agent.current_task ?? '...').split('—').map(s => s.trim()).filter(Boolean)
  const isActive = ['working', 'thinking', 'scanning'].includes(agent.status)

  useEffect(() => {
    if (!isActive || phrases.length <= 1) return
    const t = setInterval(() => setPhraseIdx(i => (i + 1) % phrases.length), 3200)
    return () => clearInterval(t)
  }, [isActive, phrases.length])

  const bubbleText = (phrases[phraseIdx % phrases.length] ?? '...').slice(0, 40)

  return (
    <div className="flex flex-col items-center">
      {/* Speech bubble */}
      <div className="relative mb-1" style={{ maxWidth: 220 }}>
        <div
          className={clsx(
            'px-2.5 py-1.5 text-[11px] font-mono rounded text-center leading-snug border transition-opacity duration-500',
            isActive ? 'opacity-100' : 'opacity-35',
          )}
          style={{ borderColor: agent.avatar_color + '55', color: agent.avatar_color, background: '#0a0e1a' }}
        >
          {bubbleText}
        </div>
        <div className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 w-0 h-0"
          style={{ borderLeft:'6px solid transparent', borderRight:'6px solid transparent',
                   borderTop:`7px solid ${agent.avatar_color}55` }} />
      </div>

      {/* Pixel character */}
      <div className="relative z-10"
           style={isActive ? { animation: 'bob 1.6s ease-in-out infinite' } : undefined}>
        <AgentSprite agentId={agent.id} scale={CHAR_SCALE} />
        <div className="absolute -top-1 -right-1">
          <StatusDot status={agent.status} size="sm" />
        </div>
      </div>

      {/* Desk */}
      <div style={{ marginTop: -4 }}>
        <Desk color={agent.avatar_color} scale={CHAR_SCALE} />
      </div>

      {/* Name tag */}
      <div className="text-xs font-black tracking-wider mt-1.5 px-2.5 py-0.5 rounded"
           style={{ color: agent.avatar_color, background: agent.avatar_color + '20',
                    border: `1px solid ${agent.avatar_color}30` }}>
        {agent.name}
      </div>
    </div>
  )
}

// ── Neon sign ─────────────────────────────────────────────────────────────────
function NeonSign() {
  return (
    <div className="flex flex-col items-center leading-none select-none pointer-events-none gap-1">
      {[['AI','#ff6b6b'], ['TRADE','#ffd700'], ['JANIE','#00ff88']].map(([word, color]) => (
        <span key={word} className="font-black text-3xl tracking-[0.35em]"
          style={{ color, textShadow: `0 0 10px ${color}, 0 0 30px ${color}70, 0 0 60px ${color}30` }}>
          {word}
        </span>
      ))}
    </div>
  )
}

// ── Mini candlestick chart (project thumbnail) ────────────────────────────────
function MiniChart() {
  const candles = [
    { o:30,h:45,l:20,c:42,bull:true },  { o:42,h:55,l:38,c:50,bull:true },
    { o:50,h:58,l:44,c:47,bull:false }, { o:47,h:60,l:43,c:58,bull:true },
    { o:58,h:70,l:54,c:65,bull:true },  { o:65,h:72,l:60,c:62,bull:false },
    { o:62,h:75,l:58,c:72,bull:true },  { o:72,h:80,l:68,c:78,bull:true },
  ]
  const green = '#00ff88', red = '#ff4d4d'
  return (
    <svg width="100%" height="48" viewBox="0 0 80 50" preserveAspectRatio="none"
         style={{ display:'block', imageRendering:'pixelated' }}>
      <rect width="80" height="50" fill="#08091a" />
      {candles.map((c, i) => {
        const x = 4 + i * 9
        const col = c.bull ? green : red
        const top  = 50 - c.h
        const bot  = 50 - c.l
        const body = [50-Math.max(c.o,c.c), Math.abs(c.o-c.c)]
        return (
          <g key={i}>
            <rect x={x+3} y={top} width={1} height={bot-top} fill={col} opacity="0.5" />
            <rect x={x+1} y={body[0]} width={5} height={Math.max(1,body[1])} fill={col} />
          </g>
        )
      })}
    </svg>
  )
}

// ── Company status (right panel) ──────────────────────────────────────────────
function CompanyStatus({ kpi }) {
  const morale   = kpi ? Math.min(100, kpi.win_rate)           : 50
  const progress = kpi ? Math.min(100, kpi.profit_factor * 47) : 47
  const pnl      = kpi?.total_pnl ?? 0

  function Bar({ label, pct, color, badge }) {
    return (
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-[10px] uppercase tracking-wider text-px-muted">{label}</span>
          <span className="text-xs font-bold" style={{ color }}>{badge}</span>
        </div>
        <div className="h-2 bg-px-border rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all duration-1000"
               style={{ width:`${pct}%`, background: color }} />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <Bar label="Team Morale"      pct={morale}   color="#00ff88" badge={`${morale.toFixed(0)}%`} />
      <Bar label="Project Progress" pct={progress} color="#00d4ff" badge={`${progress.toFixed(0)}%`} />

      <div className="pt-2 border-t border-px-border">
        <div className="text-[9px] uppercase tracking-wider text-px-muted mb-1">Burn Down</div>
        <div className="text-xl font-black tabular-nums"
             style={{ color: pnl >= 0 ? '#ffd700' : '#ff4d4d' }}>
          {pnl >= 0 ? '+' : ''}{Math.abs(pnl).toFixed(2)}
          <span className="text-xs font-normal text-px-muted ml-1">USD</span>
        </div>
      </div>

      {kpi && (
        <div className="grid grid-cols-2 gap-2 pt-1 border-t border-px-border">
          {[
            { label:'WIN RATE',  val:`${kpi.win_rate}%`,        color:'#00d4ff' },
            { label:'P.FACTOR',  val:kpi.profit_factor,          color:'#ffd700' },
            { label:'W / L',     val:`${kpi.wins}W ${kpi.losses}L`, color:'#00ff88' },
            { label:'OPEN EXP',  val:`${kpi.open_exposure} lot`, color:'#94a3b8' },
          ].map(({ label, val, color }) => (
            <div key={label} className="bg-px-border/25 rounded p-2 text-center">
              <div className="text-[9px] text-px-muted uppercase">{label}</div>
              <div className="text-sm font-bold mt-0.5" style={{ color }}>{val}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Task list ─────────────────────────────────────────────────────────────────
const TASK_MAP = [
  { label:'Signal Gen', agent:'UT-Signal',   id:'ut_signal'        },
  { label:'Strategy',   agent:'Claude Arch', id:'claude_architect' },
  { label:'Risk Mgmt',  agent:'Risk Guard',  id:'risk_guard'       },
  { label:'Affiliate',  agent:'Aff Bot',     id:'affiliate_bot'    },
]

function TaskRow({ task, agents }) {
  const agent = agents?.find(a => a.id === task.id)
  const done  = ['working','scanning'].includes(agent?.status)
  const pct   = agent?.task_progress
  return (
    <div className="space-y-0.5">
      <div className="flex items-center gap-1.5 text-[11px]">
        <span className={done ? 'text-px-green' : 'text-px-muted'}>{done ? '✓' : '○'}</span>
        <span className="text-px-text flex-1">{task.label}</span>
        <span className="text-[9px] text-px-muted">{task.agent}</span>
      </div>
      {pct != null && (
        <div className="h-0.5 bg-px-border rounded-full overflow-hidden ml-4">
          <div className="h-full bg-px-cyan rounded-full" style={{ width:`${pct}%` }} />
        </div>
      )}
    </div>
  )
}

// ── Main layout ───────────────────────────────────────────────────────────────
export default function PixelOffice({ agents = [], logs = [], kpi = null, onAction }) {
  const [dayCount] = useState(47)
  const back  = agents.slice(0, 3)
  const front = agents.slice(3, 6)

  return (
    <div className="flex flex-col overflow-hidden w-screen bg-px-bg"
         style={{ height:'calc(100vh - 48px)', marginLeft:'calc(50% - 50vw)' }}>

      {/* ══════════════════  MAIN AREA  ══════════════════ */}
      <div className="flex flex-1 overflow-hidden min-h-0">

        {/* ── LEFT PANEL (w-52) ──────────────────────── */}
        <div className="w-52 shrink-0 border-r border-px-border flex flex-col overflow-y-auto bg-px-surface">

          {/* Project card */}
          <div className="p-3 border-b border-px-border">
            <div className="text-[9px] uppercase tracking-widest text-px-muted mb-2">Project</div>
            <div className="bg-px-card border border-px-border rounded overflow-hidden">
              <MiniChart />
              <div className="p-2 space-y-1">
                <div className="text-xs font-bold text-px-text">XAU v2</div>
                <div className="text-[9px] text-px-muted">UT-Bot × Claude (magic 27182)</div>
                <div className="h-1.5 bg-px-border rounded-full overflow-hidden">
                  <div className="h-full bg-px-cyan rounded-full" style={{ width:'72%' }} />
                </div>
                <div className="flex justify-between text-[9px]">
                  <span className="text-px-muted">In Development</span>
                  <span className="text-px-cyan font-bold">72%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tasks */}
          <div className="p-3 border-b border-px-border space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-widest text-px-muted">Tasks</span>
              <button className="text-px-green text-sm leading-none hover:text-px-text">+</button>
            </div>
            {TASK_MAP.map(t => <TaskRow key={t.id} task={t} agents={agents} />)}
          </div>

          {/* Agent list */}
          <div className="p-3 flex-1">
            <div className="text-[9px] uppercase tracking-widest text-px-muted mb-2">AI Agents</div>
            <div className="space-y-2">
              {agents.map(a => (
                <div key={a.id} className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded text-[10px] font-bold flex items-center justify-center shrink-0 border"
                       style={{ background:a.avatar_color+'18', borderColor:a.avatar_color+'40', color:a.avatar_color }}>
                    {a.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-semibold text-px-text truncate">{a.name}</div>
                    <StatusDot status={a.status} showLabel size="sm" />
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-3 w-full text-[10px] border border-dashed border-px-border/60 rounded py-2 text-px-muted hover:border-px-green/40 hover:text-px-green transition-colors">
              + New Agent
            </button>
          </div>
        </div>

        {/* ── CENTER SCENE ────────────────────────────── */}
        <div className="flex-1 relative overflow-hidden"
             style={{ background:'linear-gradient(to bottom, #12172e 44%, #1a0e06 44%)' }}>

          {/* ── Back wall (top 44%) ── */}
          <div className="absolute inset-x-0 top-0 overflow-hidden pointer-events-none"
               style={{ height:'44%' }}>
            {/* Window left */}
            <div className="absolute top-4 left-12 rounded-sm border-2 overflow-hidden"
                 style={{ width:80, height:110, borderColor:'#1e2d4a',
                          background:'linear-gradient(135deg,#1a3a6a 0%,#0d1f3c 50%,#1a3a6a 100%)' }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute inset-y-0 left-1/2 w-px bg-px-border/60" />
                <div className="absolute inset-x-0 top-1/2 h-px bg-px-border/60" />
              </div>
              {/* Sunlight glow */}
              <div className="absolute inset-0 opacity-20"
                   style={{ background:'radial-gradient(ellipse at 30% 30%, #7ec8e3 0%, transparent 70%)' }} />
            </div>

            {/* Neon sign center */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <NeonSign />
            </div>

            {/* Bookshelf right */}
            <div className="absolute top-3 right-8" style={{ width:110 }}>
              <div className="grid grid-cols-6 gap-0.5">
                {['#ff6b6b','#ffd700','#00d4ff','#a78bfa','#00ff88','#fb923c',
                  '#ff6b6b','#94a3b8','#ffd700','#00ff88','#a78bfa','#00d4ff'].map((c,i) => (
                  <div key={i} className="rounded-sm" style={{ height: i<6?40:34, background:c, opacity:0.75 }} />
                ))}
              </div>
            </div>

            {/* Game plan board */}
            <div className="absolute right-36 top-4 bg-px-card border border-px-border rounded p-2 text-[9px] text-px-muted space-y-0.5" style={{ minWidth:76 }}>
              <div className="text-[9px] font-black text-px-text mb-1">GAME PLAN</div>
              {['– SIGNAL','– STRATEGY','– EXECUTE','– POLISH'].map(l => <div key={l}>{l}</div>)}
            </div>

            {/* Plants */}
            <div className="absolute bottom-1 left-3 text-4xl select-none">🌿</div>
            <div className="absolute bottom-1 left-16 text-2xl select-none opacity-60">🌱</div>
          </div>

          {/* ── Back row characters ── */}
          <div className="absolute inset-x-0 flex justify-around items-end"
               style={{ top:'2%', bottom:'40%', paddingLeft:80, paddingRight:80 }}>
            {back.map(a => <DeskStation key={a.id} agent={a} onAction={onAction} />)}
          </div>

          {/* ── Front row characters ── */}
          <div className="absolute inset-x-0 flex justify-around items-end"
               style={{ top:'40%', bottom:'2%', paddingLeft:40, paddingRight:40 }}>
            {front.map(a => <DeskStation key={a.id} agent={a} onAction={onAction} />)}
          </div>

          {/* Floor planks */}
          <div className="absolute inset-x-0 bottom-0 pointer-events-none"
               style={{ height:'56%',
                        background:'repeating-linear-gradient(90deg,transparent 0,transparent 80px,rgba(0,0,0,.12) 80px,rgba(0,0,0,.12) 82px)' }} />

          {/* Day / time footer */}
          <div className="absolute bottom-2 left-3 flex items-center gap-2 text-[10px] text-px-muted/70 select-none">
            <span>☀️</span>
            <span>DAY {dayCount}</span>
            <span>·</span>
            <span>{new Date().toLocaleString('th-TH',{weekday:'short',day:'2-digit',month:'short',year:'numeric'})}</span>
            <span>·</span>
            <span className="tabular-nums">{new Date().toLocaleTimeString('th-TH')}</span>
          </div>
        </div>

        {/* ── RIGHT PANEL (w-56) ──────────────────────── */}
        <div className="w-56 shrink-0 border-l border-px-border flex flex-col bg-px-surface">
          <div className="px-3 py-2.5 border-b border-px-border">
            <span className="text-[9px] uppercase tracking-widest text-px-muted">Company Status</span>
          </div>
          <div className="p-3 flex-1 overflow-y-auto">
            <CompanyStatus kpi={kpi} />
          </div>
        </div>

      </div>

      {/* ══════════════════  BOTTOM BAR  ══════════════════ */}
      <div className="border-t border-px-border flex shrink-0" style={{ height:220 }}>

        {/* System console — takes majority */}
        <div className="flex-1 border-r border-px-border overflow-hidden min-w-0">
          <SystemConsole logs={logs} title="SYSTEM CONSOLE" />
        </div>

        {/* Team chat */}
        <div className="border-r border-px-border overflow-hidden" style={{ width:300 }}>
          <TeamChat />
        </div>

        {/* Lofi player */}
        <div className="bg-px-surface overflow-hidden" style={{ width:220 }}>
          <LofiPlayer />
        </div>

      </div>
    </div>
  )
}

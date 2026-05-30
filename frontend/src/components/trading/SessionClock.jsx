/**
 * Forex Market Session Clock — Bangkok time (UTC+7)
 * Essential for XAUUSD: gold volatility peaks at London open (14:00) and London/NY overlap (19:00-23:00)
 */
import { useState, useEffect } from 'react'
import clsx from 'clsx'

// Sessions in UTC (converted to Bangkok = UTC+7 when rendering)
const SESSIONS = [
  { id: 'sydney',  label: 'Sydney',   flag: '🇦🇺', utcOpen: 21, utcClose: 6,  color: '#94a3b8', tip: 'Low volatility' },
  { id: 'tokyo',   label: 'Tokyo',    flag: '🇯🇵', utcOpen: 23, utcClose: 8,  color: '#00d4ff', tip: 'Medium volatility, range market' },
  { id: 'london',  label: 'London',   flag: '🇬🇧', utcOpen: 7,  utcClose: 16, color: '#ffd700', tip: '⚡ High volatility — gold moves strongly at open!' },
  { id: 'newyork', label: 'New York', flag: '🇺🇸', utcOpen: 12, utcClose: 21, color: '#00ff88', tip: '⚡⚡ PEAK volatility — London+NY overlap is best for gold' },
]

function isSessionOpen(session, utcHour) {
  const { utcOpen, utcClose } = session
  if (utcOpen < utcClose) return utcHour >= utcOpen && utcHour < utcClose
  return utcHour >= utcOpen || utcHour < utcClose // crosses midnight
}

function hoursUntilOpen(session, utcHour, utcMin) {
  const { utcOpen } = session
  let diff = utcOpen - utcHour
  if (diff < 0) diff += 24
  if (diff === 0 && utcMin > 0) diff = 24
  return diff
}

function toBANGKOK(utcH) {
  return ((utcH + 7) % 24).toString().padStart(2, '0') + ':00'
}

export default function SessionClock() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const utcH = now.getUTCHours()
  const utcM = now.getUTCMinutes()
  const bkkH = (utcH + 7) % 24
  const bkkM = now.getUTCMinutes()
  const bkkS = now.getUTCSeconds()

  // London + NY overlap?
  const londonOpen = isSessionOpen(SESSIONS[2], utcH)
  const nyOpen     = isSessionOpen(SESSIONS[3], utcH)
  const isOverlap  = londonOpen && nyOpen

  return (
    <div className="bg-px-card border border-px-border rounded-lg p-3">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-widest text-px-muted">Forex Sessions</span>
          {isOverlap && (
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-px-yellow/20 text-px-yellow border border-px-yellow/30 animate-pulse">
              ⚡ OVERLAP — เวลาเทรด Gold!
            </span>
          )}
        </div>
        <span className="text-xs font-bold text-px-text tabular-nums">
          {String(bkkH).padStart(2,'0')}:{String(bkkM).padStart(2,'0')}:{String(bkkS).padStart(2,'0')}
          <span className="text-px-muted ml-1 text-[10px]">BKK</span>
        </span>
      </div>

      {/* Session rows */}
      <div className="grid grid-cols-2 gap-2">
        {SESSIONS.map((s) => {
          const open  = isSessionOpen(s, utcH)
          const until = open ? null : hoursUntilOpen(s, utcH, utcM)
          const openBKK  = toBANGKOK(s.utcOpen)
          const closeBKK = toBANGKOK(s.utcClose)
          return (
            <div
              key={s.id}
              title={s.tip}
              className={clsx(
                'rounded p-2 border transition-all cursor-default',
                open
                  ? 'border-current/30 bg-current/5'
                  : 'border-px-border/40 opacity-50',
              )}
              style={open ? { borderColor: s.color + '40', background: s.color + '0c', color: s.color } : undefined}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-sm">{s.flag}</span>
                <div className="flex items-center gap-1">
                  <div className={clsx('w-1.5 h-1.5 rounded-full', open ? 'animate-pulse' : 'bg-px-muted')}
                       style={open ? { background: s.color } : undefined} />
                  <span className="text-[10px] font-bold" style={open ? { color: s.color } : { color: '#64748b' }}>
                    {open ? 'OPEN' : `in ${until}h`}
                  </span>
                </div>
              </div>
              <div className="text-[10px] font-semibold mt-0.5" style={open ? { color: s.color } : { color: '#94a3b8' }}>
                {s.label}
              </div>
              <div className="text-[9px] text-px-muted tabular-nums">{openBKK} – {closeBKK}</div>
            </div>
          )
        })}
      </div>

      {/* Gold trading tip */}
      <div className="mt-2 pt-2 border-t border-px-border">
        <p className="text-[9px] text-px-muted leading-relaxed">
          <span className="text-px-yellow">Gold tip:</span>{' '}
          {isOverlap
            ? '🔥 ตอนนี้คือช่วงที่ดีที่สุด! London+NY overlap — volatility สูง'
            : londonOpen
            ? '⚡ London เปิดอยู่ — gold มักวิ่งแรง ระวัง spread'
            : nyOpen
            ? '🟢 NY session — ดู economic news ก่อนเทรด'
            : '😴 ช่วง quiet — หลีกเลี่ยงเทรดตอน Asia late / Sydney early'}
        </p>
      </div>
    </div>
  )
}

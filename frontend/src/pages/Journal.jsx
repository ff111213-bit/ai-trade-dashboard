/**
 * Trading Journal — บันทึกไม้เทรด, วิเคราะห์ผล, ติดตาม R-distribution
 */
import { useState, useMemo } from 'react'
import PixelCard from '../components/common/PixelCard'
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Cell, ReferenceLine
} from 'recharts'

// ── Mock journal entries ──────────────────────────────────────────────────────
const SESSIONS  = ['Asia', 'London', 'New York', 'Overlap']
const STRATEGIES = ['UT-Bot', 'Manual', 'News Play', 'Structure']
const EMOTIONS  = ['disciplined', 'confident', 'FOMO', 'anxious', 'neutral', 'patient']
const TAGS_COLOR = {
  disciplined: '#00ff88', confident: '#00d4ff', FOMO: '#ff4d4d',
  anxious: '#ffd700', neutral: '#94a3b8', patient: '#a78bfa',
}

const MOCK_JOURNAL = Array.from({ length: 35 }, (_, i) => {
  const won      = [1,1,0,1,0,1,1,0,1,1,0,0,1,1,1,0,1,0,0,1,1,1,0,1,0,0,1,0,1,1,1,0,1,1,0][i]
  const dir      = i % 3 === 0 ? 'SELL' : 'BUY'
  const entry    = +(2310 + Math.random() * 40).toFixed(2)
  const slDist   = +(8 + Math.random() * 12).toFixed(2)
  const tpDist   = +(slDist * (1.5 + Math.random())).toFixed(2)
  const pnl      = won ? +(tpDist * 0.1 * (0.8 + Math.random() * 0.4)).toFixed(2) : -(slDist * 0.1 * (0.8 + Math.random())).toFixed(2)
  const rMultiple = +(pnl / (slDist * 0.1)).toFixed(2)
  const d        = new Date(2026, 4, 1 + Math.floor(i * 0.85))
  const session  = SESSIONS[i % SESSIONS.length]
  const emotion  = EMOTIONS[i % EMOTIONS.length]
  const strategy = STRATEGIES[i % STRATEGIES.length]
  const notes = won
    ? ['เข้าตาม plan ชัดเจน', 'signal แข็งแรง ATR confirm', 'เข้า retest structure', 'momentum ดี volume สูง'][i % 4]
    : ['เข้า FOMO ไม่รอ confirm', 'ข่าวออกทำให้ SL hit', 'entry ไม่ดี spread กว้าง', 'ออกก่อน TP กลัวเกินไป'][i % 4]
  return {
    id: `J${String(i+1).padStart(3,'0')}`,
    date: d.toISOString().slice(0,10),
    time: `${String(8 + (i%12)).padStart(2,'0')}:${String((i*17)%60).padStart(2,'0')}`,
    symbol: 'XAUUSD',
    dir,
    entry,
    sl:  dir === 'BUY' ? +(entry - slDist).toFixed(2) : +(entry + slDist).toFixed(2),
    tp:  dir === 'BUY' ? +(entry + tpDist).toFixed(2) : +(entry - tpDist).toFixed(2),
    exit: won ? (dir === 'BUY' ? +(entry + tpDist).toFixed(2) : +(entry - tpDist).toFixed(2))
              : (dir === 'BUY' ? +(entry - slDist).toFixed(2) : +(entry + slDist).toFixed(2)),
    lot: 0.01, pnl, rMultiple, session, strategy, emotion, notes,
    outcome: won ? 'WIN' : 'LOSS',
  }
})

// ── R-Distribution chart ──────────────────────────────────────────────────────
function RDistribution({ trades }) {
  const bins = [-3, -2.5, -2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5, 3, 4]
  const data = bins.slice(0,-1).map((b, i) => {
    const count = trades.filter(t => t.rMultiple >= b && t.rMultiple < bins[i+1]).length
    return { label: `${b}R`, count, win: b >= 0 }
  })
  return (
    <PixelCard>
      <h3 className="text-[10px] uppercase tracking-widest text-px-muted mb-3">R-Distribution</h3>
      <ResponsiveContainer width="100%" height={140}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2d4a" />
          <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 9 }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fill: '#64748b', fontSize: 9 }} tickLine={false} axisLine={false} />
          <ReferenceLine x="0R" stroke="#64748b" strokeDasharray="4 4" />
          <Tooltip
            contentStyle={{ background: '#0d1424', border: '1px solid #1e2d4a', fontSize: 10, fontFamily: 'monospace' }}
          />
          <Bar dataKey="count" radius={[2, 2, 0, 0]}>
            {data.map((d, i) => (
              <Cell key={i} fill={d.win ? '#00ff88' : '#ff4d4d'} opacity={0.75} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </PixelCard>
  )
}

// ── Stat card ─────────────────────────────────────────────────────────────────
function StatCard({ label, value, color = 'text-px-text', sub }) {
  return (
    <PixelCard className="text-center">
      <div className="text-[9px] uppercase tracking-wider text-px-muted mb-1">{label}</div>
      <div className={`text-xl font-bold tabular-nums ${color}`}>{value}</div>
      {sub && <div className="text-[9px] text-px-muted mt-0.5">{sub}</div>}
    </PixelCard>
  )
}

// ── Main Journal page ─────────────────────────────────────────────────────────
export default function Journal() {
  const [filterSession,  setFilterSession]  = useState('All')
  const [filterStrategy, setFilterStrategy] = useState('All')
  const [filterOutcome,  setFilterOutcome]  = useState('All')
  const [filterEmotion,  setFilterEmotion]  = useState('All')
  const [showForm,       setShowForm]       = useState(false)
  const [sortBy,         setSortBy]         = useState('date')
  const [sortDir,        setSortDir]        = useState(-1)

  const filtered = useMemo(() => {
    let d = [...MOCK_JOURNAL]
    if (filterSession  !== 'All') d = d.filter(t => t.session  === filterSession)
    if (filterStrategy !== 'All') d = d.filter(t => t.strategy === filterStrategy)
    if (filterOutcome  !== 'All') d = d.filter(t => t.outcome  === filterOutcome)
    if (filterEmotion  !== 'All') d = d.filter(t => t.emotion  === filterEmotion)
    d.sort((a, b) => {
      const va = sortBy === 'pnl' ? a.pnl : sortBy === 'r' ? a.rMultiple : a.date
      const vb = sortBy === 'pnl' ? b.pnl : sortBy === 'r' ? b.rMultiple : b.date
      return (va < vb ? -1 : 1) * sortDir
    })
    return d
  }, [filterSession, filterStrategy, filterOutcome, filterEmotion, sortBy, sortDir])

  const stats = useMemo(() => {
    const wins   = filtered.filter(t => t.pnl > 0)
    const losses = filtered.filter(t => t.pnl <= 0)
    const totalPnl = filtered.reduce((s, t) => s + t.pnl, 0)
    const avgR     = filtered.length ? filtered.reduce((s, t) => s + t.rMultiple, 0) / filtered.length : 0
    const bestR    = filtered.length ? Math.max(...filtered.map(t => t.rMultiple)) : 0
    const worstR   = filtered.length ? Math.min(...filtered.map(t => t.rMultiple)) : 0
    return { wins: wins.length, losses: losses.length, totalPnl, avgR, bestR, worstR, total: filtered.length }
  }, [filtered])

  function toggleSort(field) {
    if (sortBy === field) setSortDir(d => -d)
    else { setSortBy(field); setSortDir(-1) }
  }

  const FilterBtn = ({ value, current, onClick }) => (
    <button onClick={onClick}
      className={`text-[10px] px-2 py-0.5 rounded border transition-all ${
        value === current
          ? 'bg-px-green/15 text-px-green border-px-green/30'
          : 'text-px-muted border-px-muted/20 hover:border-px-muted/40'
      }`}>
      {value}
    </button>
  )

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-px-text">Trading Journal</h1>
          <p className="text-xs text-px-muted mt-0.5">
            บันทึก + วิเคราะห์ทุกไม้เทรด — ปรับปรุง process ไม่ใช่แค่ผลลัพธ์
          </p>
        </div>
        <button onClick={() => setShowForm(v => !v)} className="px-btn-green">
          + บันทึกไม้ใหม่
        </button>
      </div>

      {/* Quick add form */}
      {showForm && (
        <PixelCard glow="green" className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-px-green">บันทึกไม้เทรด</h3>
            <button onClick={() => setShowForm(false)} className="text-px-muted hover:text-px-text">×</button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { label: 'วันที่', type: 'date' }, { label: 'Direction', type: 'text', placeholder: 'BUY / SELL' },
              { label: 'Entry', type: 'number' }, { label: 'Stop Loss', type: 'number' },
              { label: 'Take Profit', type: 'number' }, { label: 'Lot Size', type: 'number', placeholder: '0.01' },
            ].map(({ label, type, placeholder }) => (
              <div key={label}>
                <label className="text-[9px] text-px-muted block mb-1">{label}</label>
                <input type={type} placeholder={placeholder}
                  className="w-full bg-px-surface border border-px-border rounded px-2 py-1 text-xs text-px-text outline-none focus:border-px-green/40" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[9px] text-px-muted block mb-1">Session</label>
              <select className="w-full bg-px-surface border border-px-border rounded px-2 py-1 text-xs text-px-text outline-none">
                {SESSIONS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[9px] text-px-muted block mb-1">Strategy</label>
              <select className="w-full bg-px-surface border border-px-border rounded px-2 py-1 text-xs text-px-text outline-none">
                {STRATEGIES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[9px] text-px-muted block mb-1">Emotion ก่อนเทรด</label>
              <select className="w-full bg-px-surface border border-px-border rounded px-2 py-1 text-xs text-px-text outline-none">
                {EMOTIONS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-[9px] text-px-muted block mb-1">Notes / เหตุผลที่เข้า</label>
            <textarea rows={2} placeholder="เข้าเพราะ... สังเกต... รู้สึก..."
              className="w-full bg-px-surface border border-px-border rounded px-2 py-1 text-xs text-px-text outline-none focus:border-px-green/40 resize-none" />
          </div>
          <button className="px-btn-green w-full">💾 บันทึก</button>
        </PixelCard>
      )}

      {/* KPI Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        <StatCard label="Total Trades"  value={stats.total}                           />
        <StatCard label="Wins"          value={stats.wins}    color="text-px-green"    />
        <StatCard label="Losses"        value={stats.losses}  color="text-px-red"      />
        <StatCard label="Win Rate"      value={stats.total ? `${((stats.wins/stats.total)*100).toFixed(0)}%` : '-'} color="text-px-cyan" />
        <StatCard label="Total PnL"     value={`${stats.totalPnl>=0?'+':''}${stats.totalPnl.toFixed(2)}`}
                  color={stats.totalPnl >= 0 ? 'text-px-green' : 'text-px-red'} sub="USD" />
        <StatCard label="Avg R"         value={`${stats.avgR>=0?'+':''}${stats.avgR.toFixed(2)}R`}
                  color={stats.avgR >= 0 ? 'text-px-green' : 'text-px-red'} />
        <StatCard label="Best R"        value={`+${stats.bestR.toFixed(2)}R`}  color="text-px-yellow" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RDistribution trades={filtered} />

        {/* Session breakdown */}
        <PixelCard>
          <h3 className="text-[10px] uppercase tracking-widest text-px-muted mb-3">ผลแบ่งตาม Session</h3>
          <div className="space-y-2">
            {SESSIONS.map(s => {
              const st = filtered.filter(t => t.session === s)
              const sw = st.filter(t => t.pnl > 0)
              const wr = st.length ? (sw.length / st.length * 100).toFixed(0) : 0
              const spnl = st.reduce((a, t) => a + t.pnl, 0)
              return (
                <div key={s} className="flex items-center gap-3">
                  <span className="text-[10px] text-px-muted w-16 shrink-0">{s}</span>
                  <div className="flex-1 h-1.5 bg-px-border rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-px-cyan" style={{ width: `${wr}%` }} />
                  </div>
                  <span className="text-[10px] text-px-cyan tabular-nums w-8">{wr}%</span>
                  <span className={`text-[10px] tabular-nums w-14 text-right ${spnl >= 0 ? 'text-px-green' : 'text-px-red'}`}>
                    {spnl >= 0 ? '+' : ''}{spnl.toFixed(2)}
                  </span>
                  <span className="text-[9px] text-px-muted">{st.length} ไม้</span>
                </div>
              )
            })}
          </div>

          {/* Emotion breakdown */}
          <div className="mt-4 pt-3 border-t border-px-border">
            <div className="text-[10px] uppercase tracking-widest text-px-muted mb-2">Emotion vs ผลลัพธ์</div>
            <div className="flex flex-wrap gap-1.5">
              {EMOTIONS.map(e => {
                const et = filtered.filter(t => t.emotion === e)
                const ew = et.filter(t => t.pnl > 0)
                const wr = et.length ? (ew.length / et.length * 100).toFixed(0) : 0
                const color = TAGS_COLOR[e] ?? '#94a3b8'
                return (
                  <div key={e} className="text-[9px] px-1.5 py-1 rounded border"
                       style={{ borderColor: color + '40', color, background: color + '12' }}>
                    {e} <span className="opacity-70">{wr}%</span>
                  </div>
                )
              })}
            </div>
          </div>
        </PixelCard>
      </div>

      {/* Filters */}
      <PixelCard className="space-y-2">
        <div className="text-[10px] uppercase tracking-widest text-px-muted mb-1">ตัวกรอง</div>
        <div className="flex flex-wrap gap-1.5">
          <span className="text-[9px] text-px-muted self-center">Session:</span>
          {['All', ...SESSIONS].map(v => (
            <FilterBtn key={v} value={v} current={filterSession} onClick={() => setFilterSession(v)} />
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <span className="text-[9px] text-px-muted self-center">Strategy:</span>
          {['All', ...STRATEGIES].map(v => (
            <FilterBtn key={v} value={v} current={filterStrategy} onClick={() => setFilterStrategy(v)} />
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <span className="text-[9px] text-px-muted self-center">Outcome:</span>
          {['All', 'WIN', 'LOSS'].map(v => (
            <FilterBtn key={v} value={v} current={filterOutcome} onClick={() => setFilterOutcome(v)} />
          ))}
          <span className="text-[9px] text-px-muted self-center ml-2">Emotion:</span>
          {['All', ...EMOTIONS].map(v => (
            <FilterBtn key={v} value={v} current={filterEmotion} onClick={() => setFilterEmotion(v)} />
          ))}
        </div>
      </PixelCard>

      {/* Trade table */}
      <PixelCard>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[10px] uppercase tracking-widest text-px-muted">รายการเทรด ({filtered.length})</h3>
          <span className="text-[9px] text-px-muted">คลิก header เพื่อ sort</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-[9px] text-px-muted uppercase tracking-wider border-b border-px-border">
                {[
                  ['date','วันที่'], ['dir','ทิศ'], ['entry','Entry'], ['exit','Exit'],
                  ['pnl','PnL$','cursor-pointer'], ['r','R','cursor-pointer'],
                  ['session','Session'], ['strategy','Strategy'], ['emotion','Emotion'], ['notes','Notes']
                ].map(([key, label, cls]) => (
                  <th key={key} onClick={() => cls && toggleSort(key === 'pnl' ? 'pnl' : 'r')}
                      className={`pb-2 px-1.5 text-left ${cls ?? ''}`}>
                    {label}{sortBy === (key === 'pnl' ? 'pnl' : key) && (sortDir === -1 ? ' ↓' : ' ↑')}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} className="border-b border-px-border/40 hover:bg-px-border/15 transition-colors">
                  <td className="py-1.5 px-1.5 text-px-muted tabular-nums">{t.date}</td>
                  <td className="py-1.5 px-1.5">
                    <span className={`font-bold text-[10px] ${t.dir === 'BUY' ? 'text-px-green' : 'text-px-red'}`}>{t.dir}</span>
                  </td>
                  <td className="py-1.5 px-1.5 text-px-dim tabular-nums">{t.entry}</td>
                  <td className="py-1.5 px-1.5 text-px-dim tabular-nums">{t.exit}</td>
                  <td className={`py-1.5 px-1.5 font-semibold tabular-nums ${t.pnl >= 0 ? 'text-px-green' : 'text-px-red'}`}>
                    {t.pnl >= 0 ? '+' : ''}{t.pnl.toFixed(2)}
                  </td>
                  <td className={`py-1.5 px-1.5 tabular-nums font-semibold ${t.rMultiple >= 0 ? 'text-px-green' : 'text-px-red'}`}>
                    {t.rMultiple >= 0 ? '+' : ''}{t.rMultiple.toFixed(2)}R
                  </td>
                  <td className="py-1.5 px-1.5">
                    <span className="text-[9px] px-1 rounded bg-px-cyan/10 text-px-cyan border border-px-cyan/20">{t.session}</span>
                  </td>
                  <td className="py-1.5 px-1.5">
                    <span className="text-[9px] px-1 rounded bg-px-purple/10 text-px-purple border border-px-purple/20">{t.strategy}</span>
                  </td>
                  <td className="py-1.5 px-1.5">
                    <span className="text-[9px] px-1 rounded border"
                          style={{ color: TAGS_COLOR[t.emotion] ?? '#94a3b8', borderColor: (TAGS_COLOR[t.emotion] ?? '#94a3b8') + '40', background: (TAGS_COLOR[t.emotion] ?? '#94a3b8') + '12' }}>
                      {t.emotion}
                    </span>
                  </td>
                  <td className="py-1.5 px-1.5 text-[9px] text-px-muted max-w-[140px] truncate" title={t.notes}>{t.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PixelCard>
    </div>
  )
}

/**
 * Drawdown Meter — visual alert when account drawdown approaches limit
 * Shows max drawdown, current daily DD, and safe zone
 */
import PixelCard from '../common/PixelCard'
import clsx from 'clsx'

const LIMITS = { danger: 10, warning: 6, safe: 3 }

function getStatus(pct) {
  if (pct >= LIMITS.danger)  return { label: 'DANGER — หยุดเทรดทันที!',  color: '#ff4d4d', glow: 'red'    }
  if (pct >= LIMITS.warning) return { label: 'WARNING — ลด lot size',     color: '#ffd700', glow: 'yellow' }
  if (pct >= LIMITS.safe)    return { label: 'CAUTION — ระวัง',           color: '#fb923c', glow: null     }
  return                              { label: 'SAFE — ปลอดภัยดี',         color: '#00ff88', glow: 'green'  }
}

export default function DrawdownMeter({ kpi, accountBalance = 500 }) {
  const totalPnl    = kpi?.total_pnl ?? 0
  const openExposure = kpi?.open_exposure ?? 0
  const dailyDD     = totalPnl < 0 ? Math.abs(totalPnl) : 0
  const dailyDDPct  = accountBalance > 0 ? (dailyDD / accountBalance) * 100 : 0
  const status      = getStatus(dailyDDPct)
  const barPct      = Math.min(100, dailyDDPct * 10)  // scale: 10% DD = 100% bar

  const zones = [
    { label: 'Safe',    pct: LIMITS.safe,    color: '#00ff88', from: 0 },
    { label: 'Caution', pct: LIMITS.warning, color: '#fb923c', from: LIMITS.safe },
    { label: 'Warning', pct: LIMITS.danger,  color: '#ffd700', from: LIMITS.warning },
    { label: 'Danger',  pct: 15,             color: '#ff4d4d', from: LIMITS.danger },
  ]

  return (
    <PixelCard glow={status.glow}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-[10px] uppercase tracking-widest text-px-muted">Drawdown Meter</h3>
        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded border"
              style={{ color: status.color, borderColor: status.color + '40', background: status.color + '15' }}>
          {status.label}
        </span>
      </div>

      {/* Main gauge bar */}
      <div className="relative h-4 bg-px-border rounded-full overflow-hidden mb-2">
        {/* Zone colors */}
        <div className="absolute inset-0 flex">
          <div className="flex-1 bg-px-green/20 rounded-l-full" />
          <div className="w-[30%] bg-orange-500/20" />
          <div className="w-[20%] bg-px-yellow/20" />
          <div className="w-[20%] bg-px-red/20 rounded-r-full" />
        </div>
        {/* Current DD indicator */}
        <div
          className="absolute top-0 h-full rounded-full transition-all duration-700 z-10"
          style={{ width: `${barPct}%`, background: status.color, opacity: 0.85 }}
        />
        {/* Needle */}
        {barPct > 0 && (
          <div className="absolute top-0 bottom-0 w-1 bg-white z-20 rounded-full"
               style={{ left: `calc(${barPct}% - 2px)` }} />
        )}
      </div>

      {/* Zone labels */}
      <div className="flex justify-between text-[8px] text-px-muted mb-3">
        <span className="text-px-green">0%</span>
        <span className="text-orange-400">{LIMITS.safe}%</span>
        <span className="text-px-yellow">{LIMITS.warning}%</span>
        <span className="text-px-red">{LIMITS.danger}%+</span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-px-border/25 rounded p-1.5">
          <div className="text-[8px] text-px-muted uppercase">Daily DD</div>
          <div className="text-xs font-bold tabular-nums" style={{ color: status.color }}>
            {dailyDDPct.toFixed(1)}%
          </div>
        </div>
        <div className="bg-px-border/25 rounded p-1.5">
          <div className="text-[8px] text-px-muted uppercase">DD Limit</div>
          <div className="text-xs font-bold text-px-red tabular-nums">{LIMITS.danger}%</div>
        </div>
        <div className="bg-px-border/25 rounded p-1.5">
          <div className="text-[8px] text-px-muted uppercase">Open Lot</div>
          <div className="text-xs font-bold text-px-dim tabular-nums">{openExposure.toFixed(2)}</div>
        </div>
      </div>

      {dailyDDPct >= LIMITS.danger && (
        <div className="mt-2 text-[9px] text-px-red bg-px-red/10 rounded px-2 py-1.5 border border-px-red/30 animate-pulse">
          🚨 หยุดเทรดทันที — DD เกิน {LIMITS.danger}% จะเสี่ยง margin call
        </div>
      )}
    </PixelCard>
  )
}

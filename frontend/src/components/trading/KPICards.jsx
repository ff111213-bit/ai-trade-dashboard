import PixelCard from '../common/PixelCard'
import clsx from 'clsx'

function KPICell({ label, value, sub, color = 'text-px-text' }) {
  return (
    <PixelCard className="flex flex-col gap-1">
      <span className="text-[10px] uppercase tracking-widest text-px-muted">{label}</span>
      <span className={clsx('text-xl font-bold tabular-nums', color)}>{value}</span>
      {sub && <span className="text-xs text-px-dim">{sub}</span>}
    </PixelCard>
  )
}

export default function KPICards({ kpi }) {
  if (!kpi) return null
  const pnlColor = (v) => v > 0 ? 'text-px-green' : v < 0 ? 'text-px-red' : 'text-px-dim'
  const fmt = (v) => (v >= 0 ? '+' : '') + v.toFixed(2)

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      <KPICell label="Total PNL (USD)" value={fmt(kpi.total_pnl)}  color={pnlColor(kpi.total_pnl)} sub={`${kpi.total_trades} trades`} />
      <KPICell label="Today PNL"       value={fmt(kpi.today_pnl)}  color={pnlColor(kpi.today_pnl)} sub={`${kpi.wins}W / ${kpi.losses}L`} />
      <KPICell label="Week PNL"        value={fmt(kpi.week_pnl)}   color={pnlColor(kpi.week_pnl)}  />
      <KPICell label="Month PNL"       value={fmt(kpi.month_pnl)}  color={pnlColor(kpi.month_pnl)} />
      <KPICell label="Win Rate"        value={`${kpi.win_rate}%`}  color="text-px-cyan" sub={`${kpi.wins}W / ${kpi.losses}L`} />
      <KPICell label="Profit Factor"   value={kpi.profit_factor.toFixed(2)} color="text-px-yellow" />
      <KPICell label="Avg R / Trade"   value={`${kpi.avg_r > 0 ? '+' : ''}${kpi.avg_r.toFixed(3)}R`} color={pnlColor(kpi.avg_r)} />
      <KPICell label="Safe Withdraw"   value={`$${kpi.safe_withdraw.toFixed(2)}`} color="text-px-green" sub="กำไรสะสมที่ปิดแล้ว" />
      <KPICell label="Open Exposure"   value={kpi.open_exposure.toFixed(2)} sub={`${kpi.open_exposure.toFixed(2)} lot`} color="text-px-dim" />
    </div>
  )
}

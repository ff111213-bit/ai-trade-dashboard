import KPICards from '../components/trading/KPICards'
import EquityCurve from '../components/trading/EquityCurve'
import DailyPnL from '../components/trading/DailyPnL'
import PixelCard from '../components/common/PixelCard'
import StatusDot from '../components/common/StatusDot'
import { mockKPI, mockEquity, mockDailyPnL } from '../data/mockData'
import { useApi } from '../hooks/useApi'
import clsx from 'clsx'

function TradeRow({ trade }) {
  const isWin = trade.pnl_usd > 0
  return (
    <tr className="border-b border-px-border/50 hover:bg-px-border/20 transition-colors">
      <td className="py-1.5 px-2 text-[10px] text-px-dim tabular-nums">{trade.id?.slice(-5)}</td>
      <td className="py-1.5 px-2">
        <span className={clsx('text-[10px] font-bold', trade.direction === 'BUY' ? 'text-px-green' : 'text-px-red')}>
          {trade.direction}
        </span>
      </td>
      <td className="py-1.5 px-2 text-xs tabular-nums text-px-dim">{trade.entry_price?.toFixed(2)}</td>
      <td className="py-1.5 px-2 text-xs tabular-nums text-px-dim">{trade.exit_price?.toFixed(2) ?? '—'}</td>
      <td className={clsx('py-1.5 px-2 text-xs tabular-nums font-semibold', isWin ? 'text-px-green' : 'text-px-red')}>
        {trade.pnl_usd >= 0 ? '+' : ''}{trade.pnl_usd?.toFixed(2)}
      </td>
      <td className={clsx('py-1.5 px-2 text-xs tabular-nums', isWin ? 'text-px-green' : 'text-px-red')}>
        {trade.r_multiple >= 0 ? '+' : ''}{trade.r_multiple?.toFixed(3)}R
      </td>
    </tr>
  )
}

export default function XAUAccount() {
  const { data: kpi }    = useApi('/api/dashboard/kpi',       mockKPI)
  const { data: equity } = useApi('/api/dashboard/equity',    mockEquity)
  const { data: daily }  = useApi('/api/dashboard/daily-pnl', mockDailyPnL)
  const { data: trades } = useApi('/api/dashboard/trades',    [])

  const xaugodStatus = 'stopped'

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-px-text">บัญชี XAU v2</h1>
          <p className="text-xs text-px-muted mt-0.5">UT-Bot × Claude (magic 27182) · updated just now</p>
        </div>
        <div className="flex items-center gap-3">
          <StatusDot status={xaugodStatus} showLabel />
          <button className="px-btn-green">resume_v2</button>
          <button className="px-btn-red">halt_v2</button>
          <a href="/agents" className="px-btn-cyan text-[11px]">→ XAUGOD</a>
        </div>
      </div>

      {/* KPI */}
      <div>
        <p className="text-[10px] uppercase tracking-widest text-px-muted mb-2">KPI สรุป · 4 ไม้ลงระบบ</p>
        <KPICards kpi={kpi} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <EquityCurve data={equity ?? []} />
        <DailyPnL    data={daily  ?? []} />
      </div>

      {/* Trade table */}
      <PixelCard>
        <h3 className="text-xs uppercase tracking-widest text-px-muted mb-3">ผลรายไม้ล่าสุด</h3>
        {trades?.length ? (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-[10px] text-px-muted uppercase tracking-wider border-b border-px-border">
                  <th className="pb-2 px-2 text-left">#</th>
                  <th className="pb-2 px-2 text-left">Dir</th>
                  <th className="pb-2 px-2 text-left">Entry</th>
                  <th className="pb-2 px-2 text-left">Exit</th>
                  <th className="pb-2 px-2 text-left">PnL</th>
                  <th className="pb-2 px-2 text-left">R</th>
                </tr>
              </thead>
              <tbody>
                {trades.slice(0, 20).map((t, i) => <TradeRow key={i} trade={t} />)}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-px-muted text-center py-8">ยังไม่มีไม้ที่บันทึกไว้</p>
        )}
      </PixelCard>
    </div>
  )
}

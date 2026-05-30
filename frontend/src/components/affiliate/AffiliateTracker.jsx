import PixelCard from '../common/PixelCard'
import StatusDot from '../common/StatusDot'
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts'

function StatRow({ label, value, sub, valueClass = 'text-px-text' }) {
  return (
    <div className="flex items-start justify-between gap-2">
      <span className="text-[10px] uppercase tracking-wider text-px-muted shrink-0">{label}</span>
      <div className="text-right">
        <span className={`text-sm font-bold tabular-nums ${valueClass}`}>{value}</span>
        {sub && <p className="text-[10px] text-px-muted">{sub}</p>}
      </div>
    </div>
  )
}

export default function AffiliateTracker({ data }) {
  if (!data) return null
  const { bybit, bitget, total_today_thb, total_today_usdt, thb_rate, monthly } = data

  // Prepare monthly chart data — last 13 entries
  const chartData = (monthly ?? []).slice(-13).map((d) => ({
    date: d.date.slice(5),
    bybit: d.bybit_usdt,
    bitget: d.bitget_usdt,
  }))

  return (
    <div className="space-y-4">
      {/* Hero card */}
      <PixelCard glow="yellow" className="space-y-2">
        <p className="text-[10px] uppercase tracking-widest text-px-muted">รายได้รวมวันนี้</p>
        <p className="text-4xl font-bold text-px-text tabular-nums">
          ฿{total_today_thb.toLocaleString('th-TH', { minimumFractionDigits: 2 })}
          <span className="text-base font-normal text-px-muted ml-2">THB</span>
        </p>
        <p className="text-sm text-px-dim">
          ${total_today_usdt.toFixed(2)} USDT &nbsp;@&nbsp;{thb_rate} THB/USD
        </p>
        <p className="text-xs text-px-muted">
          Bybit pending {bybit.today_pending.toFixed(4)} · Bitget today {bitget.today_commission.toFixed(2)}
        </p>
        <div className="flex items-center gap-2 pt-1">
          <span className="w-2 h-2 rounded-full bg-px-green animate-pulse" />
          <span className="text-[10px] text-px-green">auto-refresh ทุก 30s</span>
        </div>
      </PixelCard>

      {/* Two-column */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Bybit */}
        <PixelCard>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded bg-yellow-500 flex items-center justify-center text-xs font-black text-black">B</span>
            <span className="font-bold text-px-text">Bybit</span>
            <span className={`ml-auto text-xs px-2 py-0.5 rounded ${bybit.status === 'ok' ? 'px-badge-green' : 'px-badge-red'}`}>
              ● {bybit.status.toUpperCase()}
            </span>
          </div>
          <div className="space-y-2">
            <StatRow label="รายได้วันนี้ · PENDING" value={`${bybit.today_pending.toFixed(4)} USDT`} valueClass="text-px-yellow" />
            <StatRow label="Account Balance" value={`${bybit.account_balance.toFixed(4)} USDT`} />
            <StatRow
              label="รายได้รวมสะสม"
              value={`${bybit.cumulative_usdt.toLocaleString('en', { minimumFractionDigits: 4 })} USDT`}
              sub={`Client ${bybit.client_usdt.toFixed(4)} · Sub ${bybit.sub_affiliate_usdt.toFixed(4)}`}
            />
          </div>
        </PixelCard>

        {/* Bitget */}
        <PixelCard>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded bg-cyan-500 flex items-center justify-center text-xs font-black text-black">G</span>
            <span className="font-bold text-px-text">Bitget</span>
            <span className={`ml-auto text-xs px-2 py-0.5 rounded ${bitget.status === 'ok' ? 'px-badge-green' : 'px-badge-red'}`}>
              ● {bitget.status.toUpperCase()}
            </span>
          </div>
          <div className="space-y-2">
            <StatRow
              label="Today's Commission"
              value={`${bitget.today_commission.toFixed(2)} USDT`}
              sub="+0.87 USDT vs ก่อนหน้า"
              valueClass="text-px-cyan"
            />
          </div>
        </PixelCard>
      </div>

      {/* Monthly chart */}
      <PixelCard>
        <h3 className="text-xs uppercase tracking-widest text-px-muted mb-3">รายได้ Bybit รายเดือน</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e2d4a" />
            <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ background: '#0d1424', border: '1px solid #1e2d4a', fontSize: 11, fontFamily: 'monospace' }}
              labelStyle={{ color: '#94a3b8' }}
            />
            <Legend wrapperStyle={{ fontSize: 10 }} />
            <Bar dataKey="bybit"  name="Bybit"  fill="#ffd700" opacity={0.8} radius={[2, 2, 0, 0]} />
            <Bar dataKey="bitget" name="Bitget" fill="#00d4ff" opacity={0.7} radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </PixelCard>
    </div>
  )
}

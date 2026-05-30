import {
  ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend
} from 'recharts'
import PixelCard from '../common/PixelCard'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-px-surface border border-px-border rounded px-3 py-2 text-xs space-y-1">
      <p className="text-px-dim">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: {p.value >= 0 ? '+' : ''}{Number(p.value).toFixed(2)}
        </p>
      ))}
    </div>
  )
}

export default function DailyPnL({ data = [] }) {
  return (
    <PixelCard>
      <h3 className="text-xs uppercase tracking-widest text-px-muted mb-3">
        Daily PnL (30 วัน) + Cumulative
      </h3>
      <div className="flex gap-4 text-xs mb-2">
        <span className="flex items-center gap-1"><span className="w-3 h-1 bg-px-purple/60 inline-block rounded" /> Cumulative</span>
        <span className="flex items-center gap-1"><span className="w-3 h-1 bg-px-dim/60 inline-block rounded" /> Daily PnL</span>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <ComposedChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2d4a" />
          <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="pnl" name="Daily PnL" fill="#94a3b8" opacity={0.6} radius={[2, 2, 0, 0]} />
          <Line dataKey="cumulative" name="Cumulative" type="monotone" stroke="#a78bfa" strokeWidth={2} dot={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </PixelCard>
  )
}

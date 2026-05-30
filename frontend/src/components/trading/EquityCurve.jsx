import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ReferenceLine
} from 'recharts'
import PixelCard from '../common/PixelCard'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  const v = payload[0].value
  return (
    <div className="bg-px-surface border border-px-border rounded px-3 py-2 text-xs">
      <p className="text-px-dim mb-1">{label}</p>
      <p className={v >= 0 ? 'text-px-green' : 'text-px-red'}>
        {v >= 0 ? '+' : ''}{v.toFixed(2)} USD
      </p>
    </div>
  )
}

export default function EquityCurve({ data = [] }) {
  const isProfit = data.length && data[data.length - 1]?.equity >= 0
  const color = isProfit ? '#00ff88' : '#ff4d4d'

  return (
    <PixelCard>
      <h3 className="text-xs uppercase tracking-widest text-px-muted mb-3">Equity Curve (USD)</h3>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="eqGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={color} stopOpacity={0.25} />
              <stop offset="95%" stopColor={color} stopOpacity={0}    />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2d4a" />
          <XAxis dataKey="time" tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} />
          <ReferenceLine y={0} stroke="#64748b" strokeDasharray="4 4" />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="equity" stroke={color} strokeWidth={2} fill="url(#eqGrad)" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </PixelCard>
  )
}

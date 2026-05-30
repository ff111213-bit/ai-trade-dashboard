/**
 * XAUUSD Position Size Calculator
 * Formula: Lot = Risk$ / (SL_distance_USD × 100)
 * 1 standard lot XAUUSD = 100 oz → $1 price move = $100/lot P&L
 */
import { useState, useMemo } from 'react'
import PixelCard from '../common/PixelCard'

function Row({ label, value, color = 'text-px-text', sub }) {
  return (
    <div className="flex justify-between items-center py-1 border-b border-px-border/30 last:border-0">
      <span className="text-[10px] text-px-muted">{label}</span>
      <div className="text-right">
        <span className={`text-xs font-bold tabular-nums ${color}`}>{value}</span>
        {sub && <span className="text-[9px] text-px-muted ml-1">{sub}</span>}
      </div>
    </div>
  )
}

export default function RiskCalculator({ currentPrice = 2332 }) {
  const [account,  setAccount]  = useState(500)
  const [riskPct,  setRiskPct]  = useState(1)
  const [entry,    setEntry]    = useState(currentPrice)
  const [sl,       setSl]       = useState(currentPrice - 15)
  const [tp,       setTp]       = useState(currentPrice + 30)

  const calc = useMemo(() => {
    const riskUSD     = (account * riskPct) / 100
    const slDist      = Math.abs(entry - sl)
    const tpDist      = Math.abs(tp - entry)
    if (slDist === 0) return null
    const lotSize     = riskUSD / (slDist * 100)
    const rrRatio     = tpDist / slDist
    const potentialWin = lotSize * tpDist * 100
    return {
      riskUSD:     riskUSD.toFixed(2),
      lotSize:     Math.max(0.01, Math.round(lotSize * 100) / 100).toFixed(2),
      slDist:      slDist.toFixed(2),
      tpDist:      tpDist.toFixed(2),
      rrRatio:     rrRatio.toFixed(2),
      potWin:      potentialWin.toFixed(2),
      pipValue:    (Math.max(0.01, Math.round(lotSize * 100) / 100) * 100).toFixed(2),
    }
  }, [account, riskPct, entry, sl, tp])

  const inputCls = 'w-full bg-px-surface border border-px-border rounded px-2 py-1 text-xs text-px-text tabular-nums outline-none focus:border-px-green/40 font-mono'

  return (
    <PixelCard>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[10px] uppercase tracking-widest text-px-muted">Risk Calculator XAUUSD</h3>
        <span className="text-[9px] px-1.5 py-0.5 rounded bg-px-yellow/10 text-px-yellow border border-px-yellow/20">
          1 lot = $100/USD move
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <div>
          <label className="text-[9px] text-px-muted block mb-1">Account ($)</label>
          <input type="number" value={account} onChange={e => setAccount(+e.target.value)} className={inputCls} min="1" />
        </div>
        <div>
          <label className="text-[9px] text-px-muted block mb-1">Risk % ต่อไม้</label>
          <div className="flex items-center gap-1">
            <input type="number" value={riskPct} onChange={e => setRiskPct(+e.target.value)} className={inputCls} min="0.1" max="10" step="0.1" />
            <div className="flex flex-col gap-0.5">
              {[0.5, 1, 2].map(v => (
                <button key={v} onClick={() => setRiskPct(v)}
                  className={`text-[8px] px-1 rounded ${riskPct===v ? 'bg-px-green/20 text-px-green' : 'bg-px-border/40 text-px-muted'}`}>
                  {v}%
                </button>
              ))}
            </div>
          </div>
        </div>
        <div>
          <label className="text-[9px] text-px-muted block mb-1">Entry Price</label>
          <input type="number" value={entry} onChange={e => setEntry(+e.target.value)} className={inputCls} step="0.01" />
        </div>
        <div>
          <label className="text-[9px] text-px-muted block mb-1">Stop Loss</label>
          <input type="number" value={sl} onChange={e => setSl(+e.target.value)} className={inputCls} step="0.01" />
        </div>
        <div className="col-span-2">
          <label className="text-[9px] text-px-muted block mb-1">Take Profit (optional)</label>
          <input type="number" value={tp} onChange={e => setTp(+e.target.value)} className={inputCls} step="0.01" />
        </div>
      </div>

      {calc ? (
        <div className="bg-px-surface rounded p-2 space-y-0.5">
          <Row label="💰 Risk Amount"    value={`$${calc.riskUSD}`}        color="text-px-red" />
          <Row label="📦 Lot Size"       value={`${calc.lotSize} lot`}     color="text-px-yellow" sub="แนะนำ" />
          <Row label="📍 SL Distance"   value={`${calc.slDist} USD`}      />
          <Row label="💵 Pip Value"      value={`$${calc.pipValue}/USD`}   color="text-px-cyan" />
          <Row label="🎯 R:R Ratio"      value={`1 : ${calc.rrRatio}`}
               color={+calc.rrRatio >= 2 ? 'text-px-green' : +calc.rrRatio >= 1.5 ? 'text-px-yellow' : 'text-px-red'} />
          <Row label="✅ Potential Win"  value={`+$${calc.potWin}`}        color="text-px-green" />
        </div>
      ) : (
        <p className="text-[10px] text-px-muted text-center py-2">ใส่ค่า SL ที่ไม่เท่ากับ Entry</p>
      )}

      {calc && +calc.rrRatio < 1.5 && (
        <p className="text-[9px] text-px-red mt-2 bg-px-red/10 rounded px-2 py-1 border border-px-red/20">
          ⚠️ R:R ต่ำกว่า 1.5 — ควรปรับ TP ให้ไกลขึ้น หรือ SL ให้แคบลง
        </p>
      )}
    </PixelCard>
  )
}

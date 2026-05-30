import { useState, useEffect } from 'react'
import PixelCard from '../common/PixelCard'
import clsx from 'clsx'

const MOCK = {
  BTC: { symbol:'BTC', name:'Bitcoin',  color:'#f7931a', price:67420, change_24h:1.52,  source:'mock' },
  ETH: { symbol:'ETH', name:'Ethereum', color:'#627eea', price:3218,  change_24h:0.83,  source:'mock' },
  BNB: { symbol:'BNB', name:'BNB',      color:'#f3ba2f', price:583,   change_24h:0.31,  source:'mock' },
  SOL: { symbol:'SOL', name:'Solana',   color:'#9945ff', price:148,   change_24h:2.14,  source:'mock' },
  XRP: { symbol:'XRP', name:'XRP',      color:'#00aae4', price:0.521, change_24h:-0.42, source:'mock' },
}

function CoinRow({ coin, thbRate = 32.52 }) {
  const up = coin.change_24h >= 0
  return (
    <div className="flex items-center gap-2 py-1.5 border-b border-px-border/40 last:border-0 hover:bg-px-border/10 rounded px-1 transition-colors cursor-default">
      {/* Icon dot */}
      <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 border"
           style={{ background: coin.color + '20', borderColor: coin.color + '50', color: coin.color }}>
        {coin.symbol.slice(0, 2)}
      </div>

      {/* Name */}
      <div className="flex-1 min-w-0">
        <div className="text-xs font-bold text-px-text">{coin.symbol}</div>
        <div className="text-[9px] text-px-muted truncate">{coin.name}</div>
      </div>

      {/* Price */}
      <div className="text-right">
        <div className="text-xs font-bold tabular-nums text-px-text">
          ${coin.price >= 1 ? coin.price.toLocaleString('en', { maximumFractionDigits: 2 }) : coin.price.toFixed(4)}
        </div>
        <div className="text-[9px] text-px-muted tabular-nums">
          ฿{(coin.price * thbRate).toLocaleString('th', { maximumFractionDigits: 0 })}
        </div>
      </div>

      {/* 24h change */}
      <div className={clsx(
        'text-[10px] font-bold tabular-nums w-14 text-right px-1.5 py-0.5 rounded',
        up ? 'text-px-green bg-px-green/10' : 'text-px-red bg-px-red/10'
      )}>
        {up ? '▲' : '▼'} {Math.abs(coin.change_24h).toFixed(2)}%
      </div>
    </div>
  )
}

export default function CryptoWatchlist({ thbRate = 32.52 }) {
  const [data, setData] = useState(null)
  const [goldOpen, setGoldOpen] = useState(true)
  const [lastUpdate, setLastUpdate] = useState(null)

  async function fetchPrices() {
    try {
      const r = await fetch('/api/crypto/prices')
      const d = await r.json()
      setData(d.prices)
      setGoldOpen(d.gold_market_open)
      setLastUpdate(new Date())
    } catch {
      setData(MOCK)
    }
  }

  useEffect(() => {
    fetchPrices()
    const t = setInterval(fetchPrices, 30000)
    return () => clearInterval(t)
  }, [])

  const coins = data ? Object.values(data) : Object.values(MOCK)
  const source = coins[0]?.source ?? 'mock'

  return (
    <PixelCard>
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-base">₿</span>
          <h3 className="text-[10px] uppercase tracking-widest text-px-muted">Crypto Watchlist</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] text-px-muted">{source !== 'mock' ? source : 'mock'}</span>
          {lastUpdate && (
            <span className="text-[9px] text-px-muted tabular-nums">
              {lastUpdate.toLocaleTimeString('th-TH', { hour:'2-digit', minute:'2-digit' })}
            </span>
          )}
        </div>
      </div>

      {/* Market status banners */}
      <div className="flex gap-2 mb-3">
        <div className={clsx(
          'flex-1 flex items-center gap-1.5 text-[9px] rounded px-2 py-1 border',
          goldOpen
            ? 'text-px-yellow border-px-yellow/30 bg-px-yellow/8'
            : 'text-px-red border-px-red/30 bg-px-red/8'
        )}>
          <span className={clsx('w-1.5 h-1.5 rounded-full', goldOpen ? 'bg-px-yellow animate-pulse' : 'bg-px-red')} />
          <span>Gold {goldOpen ? 'OPEN' : 'CLOSED'}</span>
          {!goldOpen && <span className="text-px-muted">หยุดเสาร์-อาทิตย์</span>}
        </div>
        <div className="flex-1 flex items-center gap-1.5 text-[9px] rounded px-2 py-1 border text-px-green border-px-green/30 bg-px-green/8">
          <span className="w-1.5 h-1.5 rounded-full bg-px-green animate-pulse" />
          <span>Crypto 24/7</span>
        </div>
      </div>

      {/* Coin rows */}
      <div>
        {coins.map(coin => (
          <CoinRow key={coin.symbol} coin={coin} thbRate={thbRate} />
        ))}
      </div>

      {/* Refresh */}
      <button onClick={fetchPrices}
        className="mt-2 w-full text-[9px] text-px-muted hover:text-px-green transition-colors py-1 border border-dashed border-px-border/50 rounded hover:border-px-green/30">
        ↻ รีเฟรช (auto ทุก 30s)
      </button>
    </PixelCard>
  )
}

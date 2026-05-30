import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import clsx from 'clsx'

const TABS = [
  { to: '/',          icon: '📊', label: 'Dashboard',  sub: 'ภาพรวม'    },
  { to: '/agents',    icon: '🤖', label: 'AI Agents',  sub: 'ออฟฟิศ'    },
  { to: '/xau',       icon: '🥇', label: 'XAU v2',     sub: 'บัญชีเทรด' },
  { to: '/journal',   icon: '📒', label: 'Journal',    sub: 'บันทึกไม้'  },
  { to: '/affiliate', icon: '💰', label: 'Affiliate',  sub: 'คอมมิชชัน' },
]

const MOCK_CRYPTO = [
  { symbol: 'BTC', price: 67420, change: 1.52 },
  { symbol: 'ETH', price: 3218,  change: 0.83 },
  { symbol: 'BNB', price: 583,   change: 0.31 },
  { symbol: 'SOL', price: 148,   change: 2.14 },
]

function CryptoTicker({ coins }) {
  const list = coins?.length ? coins : MOCK_CRYPTO
  return (
    <div className="flex items-center gap-3 overflow-hidden">
      {list.map(c => (
        <div key={c.symbol} className="flex items-center gap-1 shrink-0">
          <span className="text-[9px] text-px-muted">{c.symbol}</span>
          <span className="text-[10px] font-bold text-px-text tabular-nums">
            ${c.price >= 1 ? c.price.toLocaleString('en', { maximumFractionDigits: 0 }) : c.price.toFixed(3)}
          </span>
          <span className={clsx('text-[8px] tabular-nums', c.change >= 0 ? 'text-px-green' : 'text-px-red')}>
            {c.change >= 0 ? '▲' : '▼'}{Math.abs(c.change).toFixed(1)}%
          </span>
        </div>
      ))}
    </div>
  )
}

export default function Navbar({ tick }) {
  const [cryptoPrices, setCryptoPrices] = useState(null)
  const [clock, setClock] = useState(new Date())

  useEffect(() => {
    const fetchCrypto = async () => {
      try {
        const r = await fetch('/api/crypto/prices')
        const d = await r.json()
        const list = Object.values(d.prices).map(c => ({
          symbol: c.symbol, price: c.price, change: c.change_24h,
        }))
        setCryptoPrices(list)
      } catch { /* use mock */ }
    }
    fetchCrypto()
    const t = setInterval(fetchCrypto, 30000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-12 bg-px-surface border-b border-px-border flex items-center px-3 gap-2">
      {/* Logo */}
      <div className="flex items-center gap-1.5 mr-2 shrink-0">
        <span className="text-lg">💰</span>
        <div>
          <div className="font-black text-px-green text-xs tracking-[0.2em] leading-none">JANIE</div>
          <div className="text-[8px] text-px-muted leading-none tracking-wider">AI TRADE</div>
        </div>
      </div>

      {/* Nav tabs */}
      <nav className="flex items-center gap-0.5 shrink-0">
        {TABS.map(({ to, icon, label, sub }) => (
          <NavLink key={to} to={to} end={to === '/'}
            className={({ isActive }) => clsx(
              'flex items-center gap-1 px-2 py-1 rounded text-xs transition-all duration-150',
              isActive
                ? 'bg-px-green/15 text-px-green border border-px-green/30'
                : 'text-px-dim hover:text-px-text hover:bg-px-border/40'
            )}>
            {({ isActive }) => (
              <>
                <span className="text-sm">{icon}</span>
                <div className="hidden sm:block leading-none">
                  <div className="font-semibold text-[11px]">{label}</div>
                  <div className={clsx('text-[8px]', isActive ? 'text-px-green/70' : 'text-px-muted')}>{sub}</div>
                </div>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Divider */}
      <div className="w-px h-6 bg-px-border shrink-0" />

      {/* XAUUSD live price */}
      {tick ? (
        <div className="flex items-center gap-1.5 bg-px-border/30 rounded px-2 py-1 border border-px-border shrink-0">
          <span className="text-[9px] text-px-muted">🥇 XAU</span>
          <span className="text-sm font-black text-px-yellow tabular-nums">{tick.bid?.toFixed(2)}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-px-green animate-pulse shrink-0" />
        </div>
      ) : (
        <div className="flex items-center gap-1.5 text-[9px] text-px-muted border border-px-muted/20 rounded px-2 py-1 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-px-muted" />
          XAU Mock
        </div>
      )}

      {/* Crypto ticker */}
      <div className="flex-1 overflow-hidden px-2 hidden lg:block">
        <CryptoTicker coins={cryptoPrices} />
      </div>

      {/* Clock */}
      <span className="text-px-muted text-[10px] tabular-nums shrink-0 hidden md:block">
        {clock.toLocaleTimeString('th-TH', { hour:'2-digit', minute:'2-digit', second:'2-digit' })}
      </span>
    </header>
  )
}

import { useState } from 'react'
import AffiliateTracker from '../components/affiliate/AffiliateTracker'
import { mockAffiliate } from '../data/mockData'
import { useApi } from '../hooks/useApi'

// ⚠️ Thailand SEC ประกาศบล็อก Bybit, OKX มีผล 28 มิ.ย. 2568
// ใช้งานได้ผ่าน VPN เท่านั้น / ทางเลือก: Bitget, Binance TH, Bitkub
const THAI_EXCHANGES = [
  { name: 'Bitget',       status: 'ok',      label: '✓ ใช้ได้ปกติ',       color: '#00d4ff', affiliate: true  },
  { name: 'Binance TH',   status: 'ok',      label: '✓ SEC Licensed',      color: '#ffd700', affiliate: true  },
  { name: 'Bitkub',       status: 'ok',      label: '✓ Thai Local',        color: '#00ff88', affiliate: false },
  { name: 'Bybit',        status: 'blocked', label: '⛔ บล็อก (28 มิ.ย.68)', color: '#ff4d4d', affiliate: true  },
  { name: 'OKX',          status: 'blocked', label: '⛔ บล็อก (28 มิ.ย.68)', color: '#ff4d4d', affiliate: false },
]

function ThailandWarning({ dismissed, onDismiss }) {
  if (dismissed) return null
  return (
    <div className="bg-px-red/10 border border-px-red/30 rounded-lg p-4 flex items-start gap-3">
      <span className="text-xl shrink-0">⚠️</span>
      <div className="flex-1 space-y-2">
        <p className="text-sm font-bold text-px-red">ประกาศสำคัญสำหรับผู้ใช้ในประเทศไทย</p>
        <p className="text-xs text-px-dim leading-relaxed">
          สำนักงาน ก.ล.ต. ประกาศ<strong className="text-px-text"> บล็อก Bybit, OKX และอีก 3 เว็บ มีผลตั้งแต่ 28 มิ.ย. 2568</strong>
          {' '}ผู้ใช้ในไทยจะเข้าไม่ได้โดยไม่มี VPN ข้อมูล Affiliate ยังแสดงได้ถ้า scraper รันจากเซิร์ฟเวอร์ต่างประเทศ
        </p>
        <div className="flex flex-wrap gap-2 mt-2">
          {THAI_EXCHANGES.map((ex) => (
            <span
              key={ex.name}
              className="text-[10px] px-2 py-1 rounded border font-mono"
              style={{
                color: ex.color,
                borderColor: ex.color + '40',
                background: ex.color + '12',
              }}
            >
              {ex.name} · {ex.label}
            </span>
          ))}
        </div>
        <p className="text-[10px] text-px-muted">
          ทางเลือก Affiliate: <strong className="text-px-cyan">Bitget</strong> (ยังใช้ได้) ·{' '}
          <strong className="text-px-yellow">Binance TH / Gulf Binance</strong> (SEC Licensed, มี Thai affiliate program)
        </p>
      </div>
      <button onClick={onDismiss} className="text-px-muted hover:text-px-text text-lg shrink-0">×</button>
    </div>
  )
}

export default function Affiliate() {
  const { data, loading } = useApi('/api/affiliate', mockAffiliate, 30000)
  const [refreshing, setRefreshing] = useState(false)
  const [warnDismissed, setWarnDismissed] = useState(false)

  async function handleRefresh() {
    setRefreshing(true)
    try { await fetch('/api/affiliate/refresh', { method: 'POST' }) } catch { /* mock */ }
    setTimeout(() => setRefreshing(false), 1000)
  }

  return (
    <div className="space-y-5">
      <ThailandWarning dismissed={warnDismissed} onDismiss={() => setWarnDismissed(true)} />
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-px-text">Affiliate Tracker</h1>
          <p className="text-xs text-px-muted mt-0.5">Bybit + Bitget commission monitoring · scrape ทุก 15 นาที</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={handleRefresh}
            className={`px-btn-cyan ${refreshing ? 'opacity-60 cursor-wait' : ''}`}
          >
            {refreshing ? '⟳ กำลัง...' : '↻ รีเฟรช'}
          </button>
          <button className="px-btn-yellow">เช็ค Bybit</button>
          <button className="px-btn-cyan">เช็ค Bitget</button>
          <button className="px-btn-muted">Re-login Bybit</button>
          <button className="px-btn-muted">Re-login Bitget</button>
        </div>
      </div>

      {loading && !data ? (
        <p className="text-px-muted text-sm">กำลังโหลด...</p>
      ) : (
        <AffiliateTracker data={data} />
      )}
    </div>
  )
}

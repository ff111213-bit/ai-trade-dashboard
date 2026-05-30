import { useEffect, useRef, useState } from 'react'

const AGENT_COLOR = {
  xaugod:           '#ffd700',
  ut_signal:        '#00d4ff',
  claude_architect: '#a78bfa',
  risk_guard:       '#ff4d4d',
  affiliate_bot:    '#fb923c',
  janie:            '#00ff88',
}

const AGENT_LABEL = {
  xaugod: 'XAUGOD', ut_signal: 'UT-Signal',
  claude_architect: 'CLAUDE', risk_guard: 'RISK',
  affiliate_bot: 'AFF-BOT', janie: 'JANIE',
}

const INITIAL_MESSAGES = [
  { id: 1, from: 'janie',           text: 'Good morning team! 🚀 Day start.',          ts: '10:00' },
  { id: 2, from: 'affiliate_bot',   text: 'Bybit pending 63.7517 USDT ✓',             ts: '10:01' },
  { id: 3, from: 'affiliate_bot',   text: 'Bitget today 9.67 USDT (+0.87)',            ts: '10:01' },
  { id: 4, from: 'ut_signal',       text: 'Scanning M15 XAUUSD... ATR=3.41',          ts: '10:05' },
  { id: 5, from: 'risk_guard',      text: 'Exposure check OK — 0.00 lot ✓',           ts: '10:06' },
  { id: 6, from: 'claude_architect','text': 'WR 50%, PF 1.26 — strategy stable 👍',    ts: '10:07' },
  { id: 7, from: 'xaugod',          text: 'halt.flag detected — standing by',         ts: '10:08' },
  { id: 8, from: 'janie',           text: 'All systems nominal. AI agents are helpful!', ts: '10:09' },
]

const AUTO_MESSAGES = [
  { from: 'ut_signal',       text: 'No signal — ATR flat on M15' },
  { from: 'risk_guard',      text: 'Account equity stable ✓' },
  { from: 'claude_architect','text': 'Reviewing last 4 trades...' },
  { from: 'affiliate_bot',   text: 'Rate updated: 32.47 THB/USD' },
  { from: 'janie',           text: 'Keep going! 💪' },
  { from: 'ut_signal',       text: 'M5 bearish candle — watching...' },
  { from: 'risk_guard',      text: 'Max drawdown check: within limit' },
  { from: 'affiliate_bot',   text: 'Monthly total 19.4k USDT on track' },
]

export default function TeamChat() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const bottomRef = useRef(null)
  let autoIdx = useRef(0)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Auto messages every 8s
  useEffect(() => {
    const t = setInterval(() => {
      const msg = AUTO_MESSAGES[autoIdx.current % AUTO_MESSAGES.length]
      autoIdx.current++
      const now = new Date()
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          from: msg.from,
          text: msg.text,
          ts: `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`,
        },
      ])
    }, 8000)
    return () => clearInterval(t)
  }, [])

  function send() {
    if (!input.trim()) return
    const now = new Date()
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        from: 'user',
        text: input.trim(),
        ts: `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`,
      },
    ])
    setInput('')
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-px-border">
        <span className="text-[10px] uppercase tracking-widest text-px-muted">Team Chat</span>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
        {messages.map((m) => {
          const color = m.from === 'user' ? '#e2e8f0' : (AGENT_COLOR[m.from] ?? '#94a3b8')
          const label = m.from === 'user' ? 'YOU' : (AGENT_LABEL[m.from] ?? m.from.toUpperCase())
          return (
            <div key={m.id} className="flex items-start gap-1.5 text-[10px]">
              <span className="font-bold shrink-0 tabular-nums" style={{ color }}>{label}:</span>
              <span className="text-px-dim flex-1 leading-relaxed">{m.text}</span>
              <span className="text-px-muted shrink-0 tabular-nums">{m.ts}</span>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      <div className="flex items-center gap-2 p-2 border-t border-px-border">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Type a message..."
          className="flex-1 bg-px-surface border border-px-border rounded px-2 py-1 text-[11px] text-px-text placeholder-px-muted outline-none focus:border-px-green/40"
        />
        <button onClick={send} className="px-btn-green text-xs px-2">→</button>
      </div>
    </div>
  )
}

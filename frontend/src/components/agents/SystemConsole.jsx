import { useEffect, useRef } from 'react'
import clsx from 'clsx'

const LEVEL_STYLE = {
  success: 'text-px-green',
  warn:    'text-px-yellow',
  error:   'text-px-red',
  info:    'text-px-dim',
}

const AGENT_COLOR = {
  xaugod:           'text-px-yellow',
  ut_signal:        'text-px-cyan',
  claude_architect: 'text-px-purple',
  risk_guard:       'text-px-red',
  affiliate_bot:    'text-orange-400',
  janie:            'text-px-green',
}

export default function SystemConsole({ logs = [], title = 'SYSTEM CONSOLE' }) {
  const bottomRef = useRef(null)
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  return (
    <div className="bg-px-card border border-px-border rounded-lg flex flex-col" style={{ minHeight: 220 }}>
      <div className="flex items-center justify-between px-3 py-2 border-b border-px-border">
        <span className="text-[10px] uppercase tracking-widest text-px-muted">{title}</span>
        <span className="text-[10px] text-px-muted">{logs.length} entries</span>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-1 font-mono text-xs" style={{ maxHeight: 260 }}>
        {logs.map((log, i) => (
          <div key={i} className="flex gap-2 items-start">
            <span className="text-px-muted shrink-0 tabular-nums">[{log.ts ?? log.timestamp?.slice(11, 16) ?? '??:??'}]</span>
            <span className={clsx('shrink-0', AGENT_COLOR[log.agent_id] ?? 'text-px-dim')}>
              {log.agent_id}
            </span>
            <span className={clsx(LEVEL_STYLE[log.level] ?? 'text-px-dim')}>{log.message}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      {/* Blinking cursor */}
      <div className="px-3 pb-2 flex items-center gap-2 text-xs text-px-muted border-t border-px-border pt-2">
        <span className="text-px-green">›</span>
        <span className="w-2 h-3 bg-px-green animate-blink" />
      </div>
    </div>
  )
}

import clsx from 'clsx'

const DOT = {
  working:  'bg-px-green animate-pulse',
  thinking: 'bg-px-cyan animate-pulse-slow',
  scanning: 'bg-px-yellow animate-pulse',
  idle:     'bg-px-muted',
  stopped:  'bg-px-red',
  error:    'bg-px-red animate-pulse',
}

const LABEL = {
  working:  { text: 'Working...', color: 'text-px-green'  },
  thinking: { text: 'Thinking...', color: 'text-px-cyan'  },
  scanning: { text: 'Scanning...', color: 'text-px-yellow' },
  idle:     { text: 'Idle',        color: 'text-px-muted'  },
  stopped:  { text: 'Stopped',     color: 'text-px-red'    },
  error:    { text: 'Error',        color: 'text-px-red'    },
}

export default function StatusDot({ status, showLabel = false, size = 'sm' }) {
  const dot = DOT[status] ?? 'bg-px-muted'
  const info = LABEL[status] ?? { text: status, color: 'text-px-dim' }
  const sz = size === 'sm' ? 'w-2 h-2' : 'w-2.5 h-2.5'
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={clsx('rounded-full shrink-0', sz, dot)} />
      {showLabel && <span className={clsx('text-xs', info.color)}>{info.text}</span>}
    </span>
  )
}

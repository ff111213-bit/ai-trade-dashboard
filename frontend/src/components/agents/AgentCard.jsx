import StatusDot from '../common/StatusDot'
import PixelCard from '../common/PixelCard'
import clsx from 'clsx'

const ACTION_COLORS = {
  start_v2: 'px-btn-green', resume_v2: 'px-btn-green',
  stop_v2:  'px-btn-red',   halt_v2:   'px-btn-red',
  v2_status:'px-btn-cyan',  architect_bg:'px-btn-purple',
  scan_market:'px-btn-cyan',emit_signal:'px-btn-green',
  update_params:'px-btn-yellow',
  analyze_performance:'px-btn-cyan',propose_params:'px-btn-yellow',
  run_backtest:'px-btn-purple',apply_params:'px-btn-green',
  check_exposure:'px-btn-cyan',emergency_close:'px-btn-red',
  set_max_lot:'px-btn-yellow',send_alert:'px-btn-orange',
  sync_bybit:'px-btn-yellow',sync_bitget:'px-btn-cyan',
  refresh_rate:'px-btn-muted',export_csv:'px-btn-muted',
  brief_all:'px-btn-green',restart_agent:'px-btn-yellow',
  daily_report:'px-btn-cyan',send_notification:'px-btn-muted',
}

export default function AgentCard({ agent, onAction }) {
  const glowMap = {
    working: 'green', thinking: 'cyan', scanning: 'yellow',
  }
  return (
    <PixelCard glow={glowMap[agent.status]} className="flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold shrink-0 border"
          style={{ background: agent.avatar_color + '18', borderColor: agent.avatar_color + '40', color: agent.avatar_color }}
        >
          {agent.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-bold text-px-text text-sm">{agent.name}</span>
            <StatusDot status={agent.status} showLabel size="sm" />
          </div>
          <p className="text-[10px] text-px-muted uppercase tracking-wider">{agent.title}</p>
        </div>
      </div>

      {/* Current task */}
      <p className="text-xs text-px-dim leading-relaxed">{agent.current_task}</p>

      {/* Progress bar */}
      {agent.task_progress != null && (
        <div className="w-full h-1 bg-px-border rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${agent.task_progress}%`, background: agent.avatar_color }}
          />
        </div>
      )}

      {/* Tools */}
      <div className="flex flex-wrap gap-1">
        {agent.tools.map((t) => (
          <span key={t} className="text-[9px] px-1.5 py-0.5 rounded bg-px-border/60 text-px-muted border border-px-border">
            {t}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-1 pt-1 border-t border-px-border">
        {agent.actions.map((a) => (
          <button
            key={a}
            onClick={() => onAction?.(agent.id, a)}
            className={clsx(ACTION_COLORS[a] ?? 'px-btn-muted')}
          >
            {a}
          </button>
        ))}
      </div>

      <p className="text-[9px] text-px-muted">reports_to: {agent.reports_to}</p>
    </PixelCard>
  )
}

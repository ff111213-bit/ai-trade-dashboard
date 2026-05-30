"""Mock data service — replaces real MT5/Bybit/Bitget connections until live keys are set."""
import random
from datetime import datetime, timedelta, timezone
from backend.models.trade import Trade, KPI
from backend.models.agent import Agent, AgentLog
from backend.models.affiliate import AffiliateSnapshot, BybitAffiliate, BitgetAffiliate, AffiliateDay

_rng = random.Random(42)

# ── Agents ──────────────────────────────────────────────────────────────────

AGENTS: list[Agent] = [
    Agent(
        id="xaugod",
        name="XAUGOD",
        title="Trading Operator V2",
        role="ดูแลระบบเทรด XAUUSD v2 (UT-Bot × Claude architect, magic 27182)",
        status="stopped",
        current_task="halt.flag active — awaiting resume",
        tools=["xau-agent v2 (UT-Bot × Claude architect, magic 27182, MT5)"],
        actions=["start_v2", "stop_v2", "v2_status", "halt_v2", "resume_v2", "architect_bg"],
        reports_to="janie",
        avatar_color="#ffd700",
        task_progress=None,
    ),
    Agent(
        id="ut_signal",
        name="UT-Signal",
        title="Signal Generator",
        role="วิเคราะห์ chart XAUUSD ด้วย UT-Bot algorithm และส่ง signal เข้า XAUGOD",
        status="working",
        current_task="scanning M15 XAUUSD — waiting for ATR confirmation",
        tools=["MT5 price feed", "UT-Bot indicator", "ATR filter"],
        actions=["scan_market", "emit_signal", "update_params"],
        reports_to="xaugod",
        avatar_color="#00d4ff",
        task_progress=72,
    ),
    Agent(
        id="claude_architect",
        name="Claude Architect",
        title="Strategy Architect",
        role="ออกแบบและปรับ strategy parameters ให้เหมาะกับ market regime ปัจจุบัน",
        status="thinking",
        current_task="evaluating drawdown — considering tighter SL on news sessions",
        tools=["backtester", "strategy optimizer", "Claude API"],
        actions=["analyze_performance", "propose_params", "run_backtest", "apply_params"],
        reports_to="janie",
        avatar_color="#8b5cf6",
        task_progress=45,
    ),
    Agent(
        id="risk_guard",
        name="Risk Guard",
        title="Risk Manager",
        role="ตรวจสอบ position size, drawdown limits, และปิด order ฉุกเฉินถ้า exposure เกิน",
        status="scanning",
        current_task="monitoring open exposure — current: 0.00 lot",
        tools=["MT5 order manager", "drawdown monitor"],
        actions=["check_exposure", "emergency_close", "set_max_lot", "send_alert"],
        reports_to="janie",
        avatar_color="#ff6b6b",
        task_progress=None,
    ),
    Agent(
        id="affiliate_bot",
        name="Affiliate Bot",
        title="Commission Tracker",
        role="ดึงข้อมูล commission Bybit + Bitget ทุก 15 นาที และอัปเดต dashboard",
        status="working",
        current_task="syncing Bybit pending + Bitget today — next run in 4m",
        tools=["Bybit Affiliate API", "Bitget Affiliate API", "exchange rate API"],
        actions=["sync_bybit", "sync_bitget", "refresh_rate", "export_csv"],
        reports_to="janie",
        avatar_color="#f59e0b",
        task_progress=80,
    ),
    Agent(
        id="janie",
        name="Janie",
        title="Main Coordinator",
        role="ประสานงานทุก agent, รับ briefing, และเป็น interface หลักสำหรับ user",
        status="idle",
        current_task="awaiting commands",
        tools=["all-agent-bus", "notification", "Claude API"],
        actions=["brief_all", "restart_agent", "daily_report", "send_notification"],
        reports_to="user",
        avatar_color="#00ff88",
        task_progress=None,
    ),
]


def get_agents() -> list[Agent]:
    return AGENTS


def get_agent_by_id(agent_id: str) -> Agent | None:
    return next((a for a in AGENTS if a.id == agent_id), None)


# ── Console logs ─────────────────────────────────────────────────────────────

def _log(agent_id: str, msg: str, offset_min: int = 0, level: str = "info") -> AgentLog:
    return AgentLog(
        timestamp=datetime.now(timezone.utc) - timedelta(minutes=offset_min),
        agent_id=agent_id,
        message=msg,
        level=level,
    )


def get_console_logs() -> list[AgentLog]:
    return [
        _log("affiliate_bot", "Bybit affiliate sync complete — pending 63.7517 USDT", 7, "success"),
        _log("affiliate_bot", "Bitget today commission: 9.67 USDT (+0.87 vs prev)", 6, "success"),
        _log("ut_signal",     "M15 candle closed — no signal (ATR flat)", 5),
        _log("risk_guard",    "Exposure check OK — 0.00 lot open", 4),
        _log("claude_architect", "Backtest run: magic 27182 — WR 50%, PF 1.26", 3),
        _log("xaugod",        "halt.flag detected — trading paused", 2, "warn"),
        _log("janie",         "Daily briefing sent — all systems nominal", 1),
        _log("ut_signal",     "Scanning M15 XAUUSD — ATR[14] = 3.41", 0),
    ]


# ── Trades ───────────────────────────────────────────────────────────────────

def _make_trade(i: int, days_ago: int, won: bool) -> Trade:
    direction = "BUY" if _rng.random() > 0.5 else "SELL"
    entry = round(2320 + _rng.uniform(-40, 40), 2)
    pnl = round(_rng.uniform(8, 28), 2) if won else round(-_rng.uniform(8, 20), 2)
    r = round(pnl / 18.54, 3)
    opened = datetime.now(timezone.utc) - timedelta(days=days_ago, hours=_rng.randint(0, 23))
    return Trade(
        id=f"trade_{i:04d}",
        symbol="XAUUSD",
        direction=direction,
        entry_price=entry,
        exit_price=round(entry + (pnl / 0.01), 2),
        lot_size=0.01,
        pnl_usd=pnl,
        r_multiple=r,
        opened_at=opened,
        closed_at=opened + timedelta(hours=_rng.randint(1, 8)),
        status="closed",
        strategy="UT-Bot",
    )


_TRADES: list[Trade] = [
    _make_trade(i, days_ago=i // 1 + 1, won=(_rng.random() > 0.5))
    for i in range(30)
]


def get_trades(limit: int = 30) -> list[Trade]:
    return _TRADES[:limit]


def get_kpi() -> KPI:
    closed = _TRADES
    wins = [t for t in closed if t.pnl_usd > 0]
    losses = [t for t in closed if t.pnl_usd <= 0]
    total_pnl = round(sum(t.pnl_usd for t in closed), 2)
    gross_profit = sum(t.pnl_usd for t in wins)
    gross_loss = abs(sum(t.pnl_usd for t in losses)) or 1
    return KPI(
        total_pnl=total_pnl,
        today_pnl=0.00,
        week_pnl=round(sum(t.pnl_usd for t in closed[:8]), 2),
        month_pnl=total_pnl,
        win_rate=round(len(wins) / len(closed) * 100, 1),
        profit_factor=round(gross_profit / gross_loss, 2),
        avg_r=round(sum(t.r_multiple for t in closed) / len(closed), 3),
        wins=len(wins),
        losses=len(losses),
        safe_withdraw=max(total_pnl, 0),
        open_exposure=0.0,
        total_trades=len(closed),
    )


# ── Equity curve ─────────────────────────────────────────────────────────────

def get_equity_curve() -> list[dict]:
    cumulative = 0.0
    points = []
    for t in reversed(_TRADES):
        cumulative += t.pnl_usd
        points.append({
            "time": t.opened_at.strftime("%m-%d %H:%M"),
            "equity": round(cumulative, 2),
        })
    return points


def get_daily_pnl() -> list[dict]:
    from collections import defaultdict
    daily: dict[str, float] = defaultdict(float)
    for t in _TRADES:
        key = t.opened_at.strftime("%m-%d")
        daily[key] += t.pnl_usd
    result = []
    cumulative = 0.0
    for day, pnl in sorted(daily.items()):
        cumulative += pnl
        result.append({"date": day, "pnl": round(pnl, 2), "cumulative": round(cumulative, 2)})
    return result


# ── Affiliate ─────────────────────────────────────────────────────────────────

def get_affiliate_snapshot() -> AffiliateSnapshot:
    monthly: list[AffiliateDay] = []
    base_date = datetime.now(timezone.utc) - timedelta(days=29)
    for i in range(30):
        d = base_date + timedelta(days=i)
        bybit = round(_rng.uniform(1.5, 4.5), 4)
        bitget = round(_rng.uniform(0.2, 1.2), 4)
        total = round(bybit + bitget, 4)
        monthly.append(AffiliateDay(
            date=d.strftime("%Y-%m-%d"),
            bybit_usdt=bybit,
            bitget_usdt=bitget,
            total_usdt=total,
            thb_rate=32.47,
            total_thb=round(total * 32.47, 2),
        ))

    now = datetime.now(timezone.utc)
    return AffiliateSnapshot(
        total_today_thb=2384.17,
        total_today_usdt=73.42,
        thb_rate=32.47,
        bybit=BybitAffiliate(
            today_pending=63.7517,
            account_balance=99.4106,
            cumulative_usdt=67029.2624,
            client_usdt=67000.2992,
            sub_affiliate_usdt=28.9632,
            last_updated=now,
        ),
        bitget=BitgetAffiliate(
            today_commission=9.67,
            last_updated=now,
        ),
        monthly=monthly,
    )

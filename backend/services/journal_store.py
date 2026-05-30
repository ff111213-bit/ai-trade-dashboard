"""
Local SQLite journal — saves to data/journal.db
No cloud, no subscription, runs 100% offline.
"""
import sqlite3
import json
from pathlib import Path
from datetime import datetime, timezone
from typing import Optional

DB_PATH = Path("data/journal.db")


def _conn():
    DB_PATH.parent.mkdir(exist_ok=True)
    con = sqlite3.connect(str(DB_PATH))
    con.row_factory = sqlite3.Row
    return con


def init_db():
    with _conn() as con:
        con.execute("""
        CREATE TABLE IF NOT EXISTS trades (
            id         TEXT PRIMARY KEY,
            symbol     TEXT DEFAULT 'XAUUSD',
            direction  TEXT,
            entry      REAL,
            exit_price REAL,
            sl         REAL,
            tp         REAL,
            lot        REAL DEFAULT 0.01,
            pnl        REAL,
            r_multiple REAL,
            session    TEXT,
            strategy   TEXT,
            emotion    TEXT,
            notes      TEXT,
            outcome    TEXT,
            opened_at  TEXT,
            closed_at  TEXT,
            created_at TEXT DEFAULT (datetime('now'))
        )""")
        con.commit()


def add_trade(trade: dict) -> dict:
    init_db()
    tid = f"J{datetime.now(timezone.utc).strftime('%Y%m%d%H%M%S%f')[:17]}"
    row = {
        "id":         tid,
        "symbol":     trade.get("symbol", "XAUUSD"),
        "direction":  trade.get("direction", "BUY"),
        "entry":      trade.get("entry", 0),
        "exit_price": trade.get("exit", 0),
        "sl":         trade.get("sl", 0),
        "tp":         trade.get("tp", 0),
        "lot":        trade.get("lot", 0.01),
        "pnl":        trade.get("pnl", 0),
        "r_multiple": trade.get("r_multiple", 0),
        "session":    trade.get("session", ""),
        "strategy":   trade.get("strategy", "UT-Bot"),
        "emotion":    trade.get("emotion", "neutral"),
        "notes":      trade.get("notes", ""),
        "outcome":    "WIN" if trade.get("pnl", 0) > 0 else "LOSS",
        "opened_at":  trade.get("opened_at", datetime.now(timezone.utc).isoformat()),
        "closed_at":  trade.get("closed_at", datetime.now(timezone.utc).isoformat()),
    }
    with _conn() as con:
        con.execute("""
        INSERT INTO trades VALUES (
            :id,:symbol,:direction,:entry,:exit_price,:sl,:tp,:lot,
            :pnl,:r_multiple,:session,:strategy,:emotion,:notes,
            :outcome,:opened_at,:closed_at,datetime('now'))
        """, row)
        con.commit()
    return {**row, "id": tid}


def get_trades(limit: int = 200, session: str = "", strategy: str = "", outcome: str = "") -> list:
    init_db()
    where, params = [], []
    if session:  where.append("session=?");  params.append(session)
    if strategy: where.append("strategy=?"); params.append(strategy)
    if outcome:  where.append("outcome=?");  params.append(outcome)
    sql = "SELECT * FROM trades"
    if where: sql += " WHERE " + " AND ".join(where)
    sql += " ORDER BY created_at DESC LIMIT ?"
    params.append(limit)
    with _conn() as con:
        rows = con.execute(sql, params).fetchall()
        return [dict(r) for r in rows]


def get_stats() -> dict:
    init_db()
    with _conn() as con:
        rows = [dict(r) for r in con.execute("SELECT * FROM trades").fetchall()]
    if not rows: return {}
    wins   = [r for r in rows if r["pnl"] > 0]
    losses = [r for r in rows if r["pnl"] <= 0]
    total_pnl = sum(r["pnl"] for r in rows)
    gross_p   = sum(r["pnl"] for r in wins)   or 0
    gross_l   = abs(sum(r["pnl"] for r in losses)) or 1
    return {
        "total":      len(rows),
        "wins":       len(wins),
        "losses":     len(losses),
        "win_rate":   round(len(wins) / len(rows) * 100, 1),
        "total_pnl":  round(total_pnl, 2),
        "profit_factor": round(gross_p / gross_l, 2),
        "avg_r":      round(sum(r["r_multiple"] for r in rows) / len(rows), 3),
    }


def delete_trade(trade_id: str) -> bool:
    with _conn() as con:
        c = con.execute("DELETE FROM trades WHERE id=?", (trade_id,))
        con.commit()
        return c.rowcount > 0

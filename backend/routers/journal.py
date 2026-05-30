from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from backend.services import journal_store as db

router = APIRouter(prefix="/api/journal", tags=["journal"])


class TradeIn(BaseModel):
    symbol:     str   = "XAUUSD"
    direction:  str   = "BUY"
    entry:      float = 0
    exit:       float = 0
    sl:         float = 0
    tp:         float = 0
    lot:        float = 0.01
    pnl:        float = 0
    r_multiple: float = 0
    session:    str   = ""
    strategy:   str   = "UT-Bot"
    emotion:    str   = "neutral"
    notes:      str   = ""
    opened_at:  Optional[str] = None
    closed_at:  Optional[str] = None


@router.get("")
def list_trades(limit: int = 200, session: str = "", strategy: str = "", outcome: str = ""):
    return db.get_trades(limit, session, strategy, outcome)


@router.post("")
def create_trade(trade: TradeIn):
    return db.add_trade(trade.model_dump())


@router.get("/stats")
def stats():
    return db.get_stats()


@router.delete("/{trade_id}")
def delete_trade(trade_id: str):
    ok = db.delete_trade(trade_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Trade not found")
    return {"ok": True}

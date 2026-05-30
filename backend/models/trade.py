from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class Trade(BaseModel):
    id: str
    symbol: str
    direction: str  # BUY / SELL
    entry_price: float
    exit_price: Optional[float] = None
    lot_size: float
    pnl_usd: float
    r_multiple: float
    opened_at: datetime
    closed_at: Optional[datetime] = None
    status: str  # open / closed
    strategy: str = "UT-Bot"


class KPI(BaseModel):
    total_pnl: float
    today_pnl: float
    week_pnl: float
    month_pnl: float
    win_rate: float
    profit_factor: float
    avg_r: float
    wins: int
    losses: int
    safe_withdraw: float
    open_exposure: float
    total_trades: int

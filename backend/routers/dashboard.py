from fastapi import APIRouter
from backend.services.mock_data import get_kpi, get_equity_curve, get_daily_pnl, get_trades

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/kpi")
def kpi():
    return get_kpi()


@router.get("/equity")
def equity():
    return get_equity_curve()


@router.get("/daily-pnl")
def daily_pnl():
    return get_daily_pnl()


@router.get("/trades")
def trades(limit: int = 30):
    return get_trades(limit)

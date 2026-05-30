from fastapi import APIRouter
from backend.services.crypto_feed import get_crypto_prices, is_gold_market_open, WATCHLIST

router = APIRouter(prefix="/api/crypto", tags=["crypto"])


@router.get("/prices")
async def prices():
    data = await get_crypto_prices()
    return {
        "prices": data,
        "gold_market_open": is_gold_market_open(),
        "watchlist": WATCHLIST,
    }


@router.get("/market-status")
def market_status():
    gold_open = is_gold_market_open()
    return {
        "gold":   {"open": gold_open,  "label": "XAUUSD",  "note": "หยุด เสาร์–อาทิตย์"},
        "crypto": {"open": True,       "label": "BTC/ETH",  "note": "24/7 ไม่หยุด"},
    }

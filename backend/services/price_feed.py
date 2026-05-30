"""
Real XAUUSD price feed — ลองทีละแหล่งจนได้ราคาจริง (ทั้งหมดฟรี ไม่ต้อง API key)

Priority:
  1. goldprice.org   — real-time spot gold (no key, public)
  2. metals.live     — real-time metals API (no key)
  3. yfinance GC=F   — Gold Futures via Yahoo Finance
  4. open.er-api.com — XAU/USD exchange rate
  5. mock            — random walk fallback
"""
import asyncio
import json
import urllib.request
from datetime import datetime, timezone
from concurrent.futures import ThreadPoolExecutor

_pool = ThreadPoolExecutor(max_workers=3)
_cached_price: float = 2332.50
_cached_source: str  = "mock"


# ── Source 1: goldprice.org (most reliable, real-time) ─────────────────────
def _goldprice_org() -> float | None:
    try:
        req = urllib.request.Request(
            "https://data-asg.goldprice.org/dbXRates/USD",
            headers={"User-Agent": "Mozilla/5.0", "Accept": "application/json"},
        )
        with urllib.request.urlopen(req, timeout=6) as r:
            data = json.loads(r.read())
            price = data["items"][0]["xauPrice"]  # USD per troy oz
            return float(price)
    except Exception:
        return None


# ── Source 2: metals.live ──────────────────────────────────────────────────
def _metals_live() -> float | None:
    try:
        req = urllib.request.Request(
            "https://metals.live/api/v1/spot",
            headers={"User-Agent": "Mozilla/5.0"},
        )
        with urllib.request.urlopen(req, timeout=6) as r:
            items = json.loads(r.read())
            for item in items:
                if item.get("symbol") in ("XAU", "GOLD"):
                    return float(item["price"])
    except Exception:
        return None


# ── Source 3: yfinance (GC=F Gold Futures, slightly delayed) ───────────────
def _yfinance() -> float | None:
    try:
        import yfinance as yf
        hist = yf.Ticker("GC=F").history(period="1d", interval="5m", timeout=8)
        if not hist.empty:
            return float(hist["Close"].iloc[-1])
    except Exception:
        return None


# ── Source 4: open.er-api.com XAU base ────────────────────────────────────
def _er_api() -> float | None:
    try:
        with urllib.request.urlopen(
            "https://open.er-api.com/v6/latest/XAU", timeout=6
        ) as r:
            data = json.loads(r.read())
            usd = data["rates"].get("USD")
            return float(usd) if usd else None
    except Exception:
        return None


async def get_xauusd_price() -> dict:
    global _cached_price, _cached_source
    loop = asyncio.get_event_loop()

    for fn, name in [
        (_goldprice_org, "goldprice.org"),
        (_metals_live,   "metals.live"),
        (_yfinance,      "yfinance"),
        (_er_api,        "er-api"),
    ]:
        try:
            price = await asyncio.wait_for(
                loop.run_in_executor(_pool, fn), timeout=8
            )
            if price and 1500 < price < 10000:   # sanity check for gold range
                _cached_price  = price
                _cached_source = name
                break
        except Exception:
            continue
    else:
        # All failed — use cached or random walk
        import random
        _cached_price += random.uniform(-0.3, 0.3)
        _cached_source = "mock"

    spread = 0.30
    return {
        "type":   "tick",
        "symbol": "XAUUSD",
        "bid":    round(_cached_price - spread / 2, 2),
        "ask":    round(_cached_price + spread / 2, 2),
        "price":  round(_cached_price, 2),
        "spread": spread,
        "source": _cached_source,
        "ts":     datetime.now(timezone.utc).isoformat(),
    }


async def get_thb_rate() -> float:
    loop = asyncio.get_event_loop()
    def _fetch():
        try:
            with urllib.request.urlopen(
                "https://open.er-api.com/v6/latest/USD", timeout=6
            ) as r:
                return float(json.loads(r.read())["rates"].get("THB", 32.47))
        except Exception:
            return 32.47
    return await loop.run_in_executor(_pool, _fetch)

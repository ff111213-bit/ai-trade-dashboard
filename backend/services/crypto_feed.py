"""
Real-time crypto prices — Binance public API (no key, 24/7/365)
Fallback: CoinGecko free API
Bitcoin/ETH/BNB/SOL/XRP ไม่หยุดเสาร์-อาทิตย์ ต่างจาก XAUUSD
"""
import json
import urllib.request
import urllib.parse
import asyncio
from datetime import datetime, timezone
from concurrent.futures import ThreadPoolExecutor

_pool = ThreadPoolExecutor(max_workers=2)

WATCHLIST = [
    {"pair": "BTCUSDT", "symbol": "BTC", "name": "Bitcoin",  "color": "#f7931a"},
    {"pair": "ETHUSDT", "symbol": "ETH", "name": "Ethereum", "color": "#627eea"},
    {"pair": "BNBUSDT", "symbol": "BNB", "name": "BNB",      "color": "#f3ba2f"},
    {"pair": "SOLUSDT", "symbol": "SOL", "name": "Solana",   "color": "#9945ff"},
    {"pair": "XRPUSDT", "symbol": "XRP", "name": "XRP",      "color": "#00aae4"},
]

_PAIR_MAP = {c["pair"]: c for c in WATCHLIST}

# ── Binance public (primary, fast, no key) ────────────────────────────────
def _fetch_binance() -> dict | None:
    try:
        pairs = json.dumps([c["pair"] for c in WATCHLIST])
        url   = f"https://api.binance.com/api/v3/ticker/24hr?symbols={urllib.parse.quote(pairs)}"
        req   = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=8) as r:
            items = json.loads(r.read())
        result = {}
        for item in items:
            meta = _PAIR_MAP.get(item["symbol"])
            if not meta:
                continue
            sym = meta["symbol"]
            result[sym] = {
                "symbol":    sym,
                "name":      meta["name"],
                "color":     meta["color"],
                "price":     float(item["lastPrice"]),
                "change_24h": float(item["priceChangePercent"]),
                "high_24h":  float(item["highPrice"]),
                "low_24h":   float(item["lowPrice"]),
                "volume_usd": float(item["quoteVolume"]),
                "source":    "binance",
            }
        return result if result else None
    except Exception:
        return None


# ── CoinGecko (fallback, free, includes THB) ──────────────────────────────
def _fetch_coingecko() -> dict | None:
    try:
        ids = "bitcoin,ethereum,binancecoin,solana,ripple"
        url = (f"https://api.coingecko.com/api/v3/simple/price"
               f"?ids={ids}&vs_currencies=usd,thb&include_24hr_change=true")
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=10) as r:
            data = json.loads(r.read())
        id_to_sym = {"bitcoin":"BTC","ethereum":"ETH","binancecoin":"BNB",
                     "solana":"SOL","ripple":"XRP"}
        meta_map  = {c["symbol"]: c for c in WATCHLIST}
        result = {}
        for cg_id, sym in id_to_sym.items():
            if cg_id not in data:
                continue
            d = data[cg_id]
            m = meta_map[sym]
            result[sym] = {
                "symbol":    sym,
                "name":      m["name"],
                "color":     m["color"],
                "price":     d.get("usd", 0),
                "price_thb": d.get("thb", 0),
                "change_24h": d.get("usd_24h_change", 0),
                "source":    "coingecko",
            }
        return result if result else None
    except Exception:
        return None


# ── Public cache (refreshed every 30s by WebSocket loop) ─────────────────
_cache: dict = {}
_cache_ts: float = 0


async def get_crypto_prices() -> dict:
    global _cache, _cache_ts
    import time
    if time.time() - _cache_ts < 30 and _cache:
        return _cache

    loop = asyncio.get_event_loop()
    for fn in [_fetch_binance, _fetch_coingecko]:
        try:
            result = await asyncio.wait_for(
                loop.run_in_executor(_pool, fn), timeout=10
            )
            if result:
                _cache    = result
                _cache_ts = time.time()
                return result
        except Exception:
            continue

    # Mock fallback
    fallback = {
        "BTC": {"symbol":"BTC","name":"Bitcoin", "color":"#f7931a","price":67000,"change_24h":1.5,"source":"mock"},
        "ETH": {"symbol":"ETH","name":"Ethereum","color":"#627eea","price":3200, "change_24h":0.8,"source":"mock"},
        "BNB": {"symbol":"BNB","name":"BNB",     "color":"#f3ba2f","price":580,  "change_24h":0.3,"source":"mock"},
        "SOL": {"symbol":"SOL","name":"Solana",  "color":"#9945ff","price":145,  "change_24h":2.1,"source":"mock"},
        "XRP": {"symbol":"XRP","name":"XRP",     "color":"#00aae4","price":0.52, "change_24h":-0.4,"source":"mock"},
    }
    _cache    = fallback
    _cache_ts = time.time()
    return fallback


def is_gold_market_open() -> bool:
    """Gold (XAUUSD) closes Friday 21:00 UTC → reopens Sunday 22:00 UTC"""
    now = datetime.now(timezone.utc)
    wd  = now.weekday()   # 0=Mon … 6=Sun
    h   = now.hour
    if wd == 5:            # Saturday — closed all day
        return False
    if wd == 6 and h < 22: # Sunday before 22:00 UTC — closed
        return False
    if wd == 4 and h >= 21: # Friday after 21:00 UTC — closed
        return False
    return True

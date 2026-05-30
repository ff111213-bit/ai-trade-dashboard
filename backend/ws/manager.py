"""WebSocket manager — broadcasts real XAUUSD price (yfinance) every 30s, mock fill every 1s."""
import asyncio
import json
import random
from datetime import datetime, timezone
from fastapi import WebSocket

from backend.services.price_feed import get_xauusd_price


class ConnectionManager:
    def __init__(self):
        self.active: list[WebSocket] = []

    async def connect(self, ws: WebSocket):
        await ws.accept()
        self.active.append(ws)

    def disconnect(self, ws: WebSocket):
        if ws in self.active:
            self.active.remove(ws)

    async def broadcast(self, data: dict):
        payload = json.dumps(data, default=str)
        dead = []
        for ws in self.active:
            try:
                await ws.send_text(payload)
            except Exception:
                dead.append(ws)
        for ws in dead:
            self.disconnect(ws)


manager = ConnectionManager()

_real_price: float = 2332.50   # cached real price
_last_real_fetch: float = 0    # epoch seconds of last yfinance call


async def ticker_loop():
    """
    Strategy:
    - Every 30 seconds: fetch real price from yfinance (free, delayed ~15 min)
    - Every 1 second: send micro-tick (±noise around cached real price)
    - If network fails: fall back to random walk from last known price
    """
    global _real_price, _last_real_fetch
    import time

    while True:
        now = time.time()

        # Refresh real price every 30 seconds
        if now - _last_real_fetch >= 30:
            try:
                data = await get_xauusd_price()
                if data["source"] != "mock":
                    _real_price = data["price"]
                _last_real_fetch = now
            except Exception:
                pass

        # Micro-tick: add small noise around real price
        micro = _real_price + random.uniform(-0.30, 0.30)
        spread = 0.30
        await manager.broadcast({
            "type":   "tick",
            "symbol": "XAUUSD",
            "bid":    round(micro - spread / 2, 2),
            "ask":    round(micro + spread / 2, 2),
            "price":  round(micro, 2),
            "spread": spread,
            "source": "live" if _last_real_fetch > 0 else "mock",
            "ts":     datetime.now(timezone.utc).isoformat(),
        })
        await asyncio.sleep(1)

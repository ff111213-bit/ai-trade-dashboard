from fastapi import APIRouter
from backend.services.mock_data import get_affiliate_snapshot

router = APIRouter(prefix="/api/affiliate", tags=["affiliate"])


@router.get("")
def affiliate():
    return get_affiliate_snapshot()


@router.post("/refresh")
def refresh():
    # In production: trigger background re-fetch from Bybit/Bitget APIs
    return {"ok": True, "message": "Refresh queued (mock mode — data unchanged)"}

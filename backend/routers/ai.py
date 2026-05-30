from fastapi import APIRouter
from pydantic import BaseModel
from backend.services import ollama_service as ollama
from backend.services.mock_data import get_kpi, get_trades
from backend.services.price_feed import get_xauusd_price

router = APIRouter(prefix="/api/ai", tags=["ai"])


class AnalyzeRequest(BaseModel):
    model: str = "llama3.2"
    base_url: str = "http://localhost:11434"


@router.get("/status")
async def ollama_status():
    running = await ollama.is_ollama_running()
    models  = await ollama.list_models() if running else []
    return {"running": running, "models": models}


@router.post("/analyze")
async def analyze_strategy(req: AnalyzeRequest):
    kpi    = get_kpi()
    trades = get_trades(10)
    price_data = await get_xauusd_price()
    prompt = ollama.build_strategy_prompt(
        kpi=kpi.model_dump(),
        trades=[t.model_dump() for t in trades],
        price=price_data["price"],
    )
    result = await ollama.analyze(prompt, model=req.model, base_url=req.base_url)
    return {
        "analysis":   result,
        "model":      req.model,
        "price_used": price_data["price"],
        "source":     price_data["source"],
    }

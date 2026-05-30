"""
Ollama integration — free local LLM running on your Mac.
Install: brew install ollama && ollama pull llama3.2
No internet, no API key, no cost.
"""
import httpx
import json
from backend.config import get_settings

_SYSTEM = """คุณคือ Claude Architect — AI นักวิเคราะห์กลยุทธ์การเทรด XAUUSD
วิเคราะห์ข้อมูลที่ได้รับและให้คำแนะนำสั้น กระชับ ใช้งานได้จริง
ตอบเป็นภาษาไทย ใช้หัวข้อสั้นๆ ไม่เกิน 5 ข้อ"""


async def is_ollama_running(base_url: str = "http://localhost:11434") -> bool:
    try:
        async with httpx.AsyncClient(timeout=2.0) as c:
            r = await c.get(f"{base_url}/api/tags")
            return r.status_code == 200
    except Exception:
        return False


async def list_models(base_url: str = "http://localhost:11434") -> list[str]:
    try:
        async with httpx.AsyncClient(timeout=5.0) as c:
            r = await c.get(f"{base_url}/api/tags")
            data = r.json()
            return [m["name"] for m in data.get("models", [])]
    except Exception:
        return []


async def analyze(
    prompt: str,
    model: str = "llama3.2",
    base_url: str = "http://localhost:11434",
) -> str:
    """Send a prompt to Ollama and return the response."""
    try:
        async with httpx.AsyncClient(timeout=60.0) as c:
            r = await c.post(
                f"{base_url}/api/generate",
                json={
                    "model": model,
                    "system": _SYSTEM,
                    "prompt": prompt,
                    "stream": False,
                    "options": {"temperature": 0.3, "num_predict": 400},
                },
            )
            return r.json().get("response", "ไม่ได้รับการตอบกลับจาก Ollama")
    except httpx.ConnectError:
        return "⚠️ Ollama ไม่ได้รัน — รัน: `ollama serve` แล้วลองใหม่"
    except Exception as e:
        return f"❌ Error: {e}"


def build_strategy_prompt(kpi: dict, trades: list, price: float) -> str:
    recent = trades[-5:] if trades else []
    trade_lines = "\n".join(
        f"  - {t.get('direction','?')} {t.get('entry_price',0):.2f}→{t.get('exit_price',0):.2f} "
        f"PnL:{t.get('pnl_usd',0):+.2f} R:{t.get('r_multiple',0):+.3f}"
        for t in recent
    )
    return f"""ข้อมูลบัญชี XAUUSD v2 (UT-Bot × Claude, magic 27182):

ราคาปัจจุบัน: {price:.2f} USD

KPI รวม:
- Total PnL: {kpi.get('total_pnl', 0):+.2f} USD
- Win Rate: {kpi.get('win_rate', 0):.1f}%
- Profit Factor: {kpi.get('profit_factor', 0):.2f}
- Avg R: {kpi.get('avg_r', 0):+.3f}R
- ไม้รวม: {kpi.get('total_trades', 0)}

5 ไม้ล่าสุด:
{trade_lines or '  (ยังไม่มีข้อมูล)'}

วิเคราะห์: สถานะ strategy ตอนนี้เป็นอย่างไร? ควรปรับอะไรบ้าง?"""

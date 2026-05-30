#!/bin/bash
# ═══════════════════════════════════════════════════════
#  AI Trade Dashboard — One-command setup (Mac / Linux)
#  ทุกอย่างฟรี ไม่ต้องจ่ายเงิน
# ═══════════════════════════════════════════════════════
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"

CYAN='\033[0;36m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; NC='\033[0m'
info()  { echo -e "${CYAN}▶ $1${NC}"; }
ok()    { echo -e "${GREEN}✓ $1${NC}"; }
warn()  { echo -e "${YELLOW}⚠ $1${NC}"; }

echo ""
echo -e "${GREEN}╔══════════════════════════════════════╗${NC}"
echo -e "${GREEN}║   AI Trade Dashboard — Free Setup    ║${NC}"
echo -e "${GREEN}╚══════════════════════════════════════╝${NC}"
echo ""

# ── 1. Python venv ────────────────────────────────────────────────────────────
if [ ! -d ".venv" ]; then
  info "Creating Python virtual environment..."
  python3 -m venv .venv
fi
ok "Python venv ready"

# ── 2. Backend dependencies ───────────────────────────────────────────────────
info "Installing Python packages..."
.venv/bin/pip install -q -r backend/requirements.txt
ok "Python packages installed"

# ── 3. Frontend dependencies ──────────────────────────────────────────────────
info "Installing Node packages..."
cd frontend && npm install --silent
cd "$ROOT"
ok "Node packages installed"

# ── 4. Ollama (local AI — แทน Claude API) ────────────────────────────────────
echo ""
info "Checking Ollama (free local AI)..."
if command -v ollama &> /dev/null; then
  ok "Ollama already installed"
else
  warn "Ollama not found — installing..."
  if [[ "$OSTYPE" == "darwin"* ]]; then
    if command -v brew &> /dev/null; then
      brew install ollama
    else
      echo -e "${YELLOW}ดาวน์โหลด Ollama จาก: https://ollama.com/download${NC}"
      echo "แล้วรัน setup.sh อีกครั้ง"
    fi
  else
    curl -fsSL https://ollama.ai/install.sh | sh
  fi
fi

# Pull lightweight model if Ollama is available
if command -v ollama &> /dev/null; then
  if ! ollama list 2>/dev/null | grep -q "llama3.2"; then
    info "Downloading llama3.2 model (~2GB, ใช้ครั้งเดียว)..."
    ollama pull llama3.2
    ok "llama3.2 ready"
  else
    ok "llama3.2 already downloaded"
  fi
fi

# ── 5. Create .env if not exists ──────────────────────────────────────────────
if [ ! -f "backend/.env" ]; then
  cp backend/.env.example backend/.env
  ok "Created backend/.env — เปิดไฟล์นี้ใส่ API keys ที่มี"
else
  ok "backend/.env exists"
fi

# ── 6. Create data directory ──────────────────────────────────────────────────
mkdir -p data
ok "data/ directory ready"

# ── Done ──────────────────────────────────────────────────────────────────────
echo ""
echo -e "${GREEN}═══════════════════════════════════════${NC}"
echo -e "${GREEN}  Setup สำเร็จ! รันด้วย: ./start.sh   ${NC}"
echo -e "${GREEN}═══════════════════════════════════════${NC}"
echo ""
echo -e "  Frontend  → ${CYAN}http://localhost:5173${NC}"
echo -e "  Backend   → ${CYAN}http://localhost:8000${NC}"
echo ""
echo -e "${YELLOW}ของฟรีที่ทำงานได้ทันที:${NC}"
echo "  ✓ ราคา XAUUSD จริง (Yahoo Finance)"
echo "  ✓ AI วิเคราะห์ strategy (Ollama llama3.2)"
echo "  ✓ Exchange rate THB/USD จริง"
echo "  ✓ Journal บันทึกไม้จริง (SQLite)"
echo ""
echo -e "${YELLOW}ต้องใส่ key ใน backend/.env เพื่อเปิดใช้:${NC}"
echo "  • MT5_LOGIN/PASSWORD/SERVER (demo account ฟรี)"
echo "  • BITGET_API_KEY (ยังใช้ได้ในไทย)"
echo "  • BYBIT_API_KEY (ต้องใช้ VPN ในไทย)"

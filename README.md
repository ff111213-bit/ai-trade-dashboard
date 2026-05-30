# 💰 JANIE — AI Trade Dashboard

> Dashboard เทรด XAUUSD + Crypto พร้อม AI Agent 6 ตัว, Journal บันทึกไม้, Affiliate Tracker  
> รัน **local บน Mac ฟรี 100%** ไม่ต้องจ่าย API ใดๆ

![Dashboard Preview](https://img.shields.io/badge/status-active-00ff88?style=flat-square)
![Python](https://img.shields.io/badge/Python-3.14-blue?style=flat-square)
![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

---

## 📋 สารบัญ

1. [ฟีเจอร์ทั้งหมด](#-ฟีเจอร์ทั้งหมด)
2. [Tech Stack](#-tech-stack)
3. [ความต้องการของระบบ](#-ความต้องการของระบบ)
4. [การติดตั้ง](#-การติดตั้ง)
5. [การตั้งค่า .env](#-การตั้งค่า-env)
6. [การรันโปรแกรม](#-การรันโปรแกรม)
7. [วิธีใช้งานแต่ละหน้า](#-วิธีใช้งานแต่ละหน้า)
8. [AI Agent ทั้ง 6 ตัว](#-ai-agent-ทั้ง-6-ตัว)
9. [การเชื่อมต่อ Live Data](#-การเชื่อมต่อ-live-data)
10. [แก้ปัญหาเบื้องต้น](#-แก้ปัญหาเบื้องต้น)

---

## ✨ ฟีเจอร์ทั้งหมด

### 📊 Dashboard หลัก
- KPI Cards: Total PnL, Win Rate, Profit Factor, Safe Withdraw, Open Exposure
- Equity Curve และ Daily PnL chart (Recharts)
- **Forex Session Clock** — บอกเวลาเปิด/ปิด London · New York · Tokyo · Sydney (เวลาไทย)
- **Drawdown Meter** — เตือนเมื่อ DD เกิน 6–10%
- **Risk Calculator** — คำนวณ Lot Size XAUUSD จาก % Risk อัตโนมัติ
- **AI Strategy Analysis** — วิเคราะห์กลยุทธ์ด้วย Ollama (ฟรี, รันบนเครื่อง)
- **Crypto Watchlist** — BTC/ETH/BNB/SOL/XRP พร้อม 24h change + ราคา THB

### 🤖 AI Agents Office (Pixel Art)
- ออฟฟิศ pixel art เต็มจอ — ตัวละคร 6 ตัวนั่งทำงาน, animation กระโดด
- Speech bubble แสดง task ปัจจุบันแบบ real-time
- **System Console** — log จาก agent ทุกตัว
- **Team Chat** — agent คุยกันอัตโนมัติ, พิมพ์ตอบได้
- **Lofi Beats Player** — เปิดเพลงจาก YouTube IFrame API ได้จริง
- สลับ Office View / Grid View ได้

### 🥇 XAU v2
- บัญชีเทรด UT-Bot × Claude (magic 27182)
- ตาราง trade history รายไม้: Entry, Exit, PnL, R-multiple
- ปุ่ม `resume_v2` / `halt_v2` สำหรับ XAUGOD agent

### 📒 Trading Journal
- บันทึกทุกไม้: Entry, Exit, SL, TP, Session, Strategy, Emotion, Notes
- **R-Distribution chart** — histogram แสดงการกระจาย R
- วิเคราะห์ผลแยกตาม Session (Asia/London/NY/Overlap)
- Emotion tracker — disciplined, confident, FOMO, anxious, patient
- Filter/sort ทุก column
- บันทึกจริงลง SQLite local (ไม่หาย)

### 💰 Affiliate Tracker
- Bybit + Bitget commission monitoring
- รายได้รวมวันนี้ (THB + USDT)
- Monthly chart แยก Bybit (เหลือง) / Bitget (ฟ้า)
- แจ้งเตือน Bybit ถูก ก.ล.ต. ไทยบล็อก (28 มิ.ย. 2568)

---

## 🛠 Tech Stack

| ส่วน | Technology |
|---|---|
| Backend | Python 3.14, FastAPI, WebSocket, SQLite |
| Frontend | React 18, Tailwind CSS, Recharts, Vite |
| AI Local | Ollama (llama3.2) — ฟรี รันบนเครื่อง |
| ราคา Gold | yfinance · goldprice.org · metals.live · open.er-api.com |
| ราคา Crypto | Binance Public API · CoinGecko Free API |
| เพลง | YouTube IFrame Player API |
| Journal DB | SQLite (data/journal.db) |

---

## 💻 ความต้องการของระบบ

| รายการ | เวอร์ชันขั้นต่ำ | วิธีติดตั้ง |
|---|---|---|
| **Python** | 3.11+ (แนะนำ 3.14) | `brew install python@3.14` |
| **Node.js** | 18+ (แนะนำ 22) | `brew install node` |
| **Homebrew** | ล่าสุด | `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"` |
| **Ollama** | ล่าสุด | `brew install ollama` (ต้องการสำหรับ AI Analysis) |
| **Git** | ล่าสุด | ติดมากับ macOS |

**ข้อมูลจำเพาะแนะนำ:** Mac Mini M2/M4 · RAM 16GB+ · Storage 10GB+

---

## 🚀 การติดตั้ง

### วิธีที่ 1: ติดตั้งอัตโนมัติ (แนะนำ)

```bash
# 1. Clone โปรเจค
git clone https://github.com/YOUR_USERNAME/ai-trade-dashboard.git
cd ai-trade-dashboard

# 2. รัน setup script ทุกอย่างอัตโนมัติ
chmod +x setup.sh
./setup.sh
```

Script จะทำให้เอง:
- สร้าง Python virtual environment
- ติดตั้ง Python packages ทั้งหมด
- ติดตั้ง Node.js packages
- ติดตั้ง Ollama (ถ้ายังไม่มี)
- ดาวน์โหลด llama3.2 model (~2GB)
- สร้างไฟล์ `.env` จาก template

---

### วิธีที่ 2: ติดตั้งเอง (ถ้าต้องการควบคุม)

```bash
# 1. Clone
git clone https://github.com/YOUR_USERNAME/ai-trade-dashboard.git
cd ai-trade-dashboard

# 2. Python venv + packages
python3 -m venv .venv
.venv/bin/pip install -r backend/requirements.txt

# 3. Node packages
cd frontend && npm install && cd ..

# 4. Ollama (AI ฟรี — ไม่มีก็ยังใช้งานได้ แต่ไม่มี AI วิเคราะห์)
brew install ollama
ollama pull llama3.2

# 5. สร้างไฟล์ .env
cp backend/.env.example backend/.env

# 6. สร้างโฟลเดอร์ data
mkdir -p data
```

---

## ⚙️ การตั้งค่า .env

เปิดไฟล์ `backend/.env` แล้วใส่ค่าตามที่มี:

```env
# ── Anthropic Claude API (ถ้าต้องการ — ไม่บังคับ ใช้ Ollama แทนได้) ──────────
# สมัครฟรีที่ https://console.anthropic.com/settings/keys
ANTHROPIC_API_KEY=sk-ant-api03-...

# ── MT5 Broker ────────────────────────────────────────────────────────────────
# ดูจาก MetaTrader 5 → File → Login to Trade Account
MT5_LOGIN=12345678
MT5_PASSWORD=your_password
MT5_SERVER=FBS-Real          # หรือ FBS-Demo, Exness-MT5Real7, ICMarkets-Demo02

# ── Bybit Affiliate ───────────────────────────────────────────────────────────
# ⚠️ Bybit ถูก ก.ล.ต. ไทยบล็อก 28 มิ.ย. 2568 — ต้องใช้ VPN
# Account → API Management → System-generated → Read-Only → Assets (Account/Subaccount Transfer)
BYBIT_API_KEY=xxxxx
BYBIT_API_SECRET=xxxxx

# ── Bitget Affiliate ──────────────────────────────────────────────────────────
# ✅ ยังใช้ได้ในไทย
# Profile → API Management → Create → Read-Only → Wallet: Transfer
BITGET_API_KEY=xxxxx
BITGET_API_SECRET=xxxxx
BITGET_PASSPHRASE=your_passphrase
```

> **หมายเหตุ:** ถ้าไม่มี API key ใดเลย โปรแกรมยังรันได้ด้วย mock data ทั้งหมด

---

## ▶️ การรันโปรแกรม

```bash
# รันทุกอย่างพร้อมกัน (backend + frontend)
./start.sh
```

เปิด browser ไปที่:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **API Docs:** http://localhost:8000/docs

```
Backend  → port 8000  (FastAPI + WebSocket)
Frontend → port 5173  (React + Vite dev server)
```

**หยุดโปรแกรม:** กด `Ctrl + C` ใน Terminal

---

## 📖 วิธีใช้งานแต่ละหน้า

### 📊 Dashboard (หน้าแรก)
1. ดู **KPI สรุป** — Total PnL, Win Rate, Profit Factor ด้านบน
2. ดู **Equity Curve** — กราฟ equity สะสมตลอดเวลา
3. ดู **Session Clock** ด้านขวา — รู้ว่าตอนนี้ session ไหนเปิดอยู่
   - 🟡 London เปิด 14:00–23:00 น. (เวลาไทย)
   - 🟢 New York เปิด 19:00–04:00 น. (เวลาไทย) ← ช่วงดีที่สุดสำหรับ Gold
4. กด **🧮 คำนวณ Lot** — ใส่ Account, Risk %, Entry, SL แล้วระบบจะคำนวณ lot ที่ถูกต้อง
5. ดู **Crypto Watchlist** — BTC/ETH/BNB/SOL/XRP ราคาจริงพร้อม THB
6. กด **วิเคราะห์ Strategy** ใน AI Analysis (ต้องรัน `ollama serve` ก่อน)

### 🤖 AI Agents Office
1. **Office View** (default) — ดูตัวละคร 6 ตัวทำงาน
2. คลิก **⊞ Grid** เพื่อดูแบบ card layout
3. กดปุ่ม **`resume_v2`** บน XAUGOD card เพื่อเริ่มเทรด
4. กดปุ่ม **`halt_v2`** เพื่อหยุดเทรดฉุกเฉิน
5. ดู **System Console** ด้านล่าง — log real-time จากทุก agent
6. พิมพ์ในช่อง **Team Chat** เพื่อสื่อสารกับ agent
7. กดปุ่ม ▶ ใน **Lofi Beats** เพื่อเปิดเพลง (ต้องการ internet)

### 🥇 XAU v2
1. ดู KPI ทั้งหมด — Total PnL, Win Rate, PF, Safe Withdraw
2. ดู Equity Curve + Daily PnL chart
3. ดู **ตาราง Trade History** — Entry, Exit, PnL, R-multiple ทุกไม้
4. กด **resume_v2** / **halt_v2** เพื่อควบคุม XAUGOD
5. กด **→ XAUGOD** เพื่อไปดูรายละเอียด agent

### 📒 Trading Journal
1. กด **+ บันทึกไม้ใหม่** — กรอก Entry, Exit, SL, TP, Session, Emotion, Notes
2. ดู **R-Distribution chart** — histogram แสดงผลการเทรดว่ากระจุกตัวที่ R เท่าไหร่
3. ดู **ผลแบ่งตาม Session** — รู้ว่า session ไหนทำกำไรดีที่สุด
4. ดู **Emotion vs ผลลัพธ์** — รู้ว่า emotion ไหนที่ trade ได้ดี/แย่
5. ใช้ **ตัวกรอง** ด้านล่าง — filter ตาม Session, Strategy, Outcome, Emotion
6. คลิก **header column** เพื่อ sort ตาราง

### 💰 Affiliate
1. ดู **รายได้รวมวันนี้** (THB + USDT) ด้านบน
2. ดู **Bybit card** — pending commission, account balance, cumulative
3. ดู **Bitget card** — today commission
4. กด **↻ รีเฟรช** เพื่อดึงข้อมูลใหม่
5. ดู **Monthly chart** — เปรียบเทียบรายได้ Bybit vs Bitget รายวัน

---

## 🤖 AI Agent ทั้ง 6 ตัว

| Agent | บทบาท | Status ปกติ |
|---|---|---|
| 🟡 **XAUGOD** | Trading Operator V2 — ดูแลระบบเทรด XAUUSD | stopped (halt.flag) |
| 🔵 **UT-Signal** | Signal Generator — สแกน M15 XAUUSD ด้วย UT-Bot | working |
| 🟣 **Claude Architect** | Strategy Architect — วิเคราะห์และปรับ parameters | thinking |
| 🔴 **Risk Guard** | Risk Manager — ตรวจสอบ exposure และ drawdown | scanning |
| 🟠 **Affiliate Bot** | Commission Tracker — ดึงข้อมูล Bybit+Bitget | working |
| 🟢 **Janie** | Main Coordinator — ประสานงานทุก agent | idle |

**Actions สำคัญ:**

```
XAUGOD:
  start_v2    → เริ่มเทรด (ใช้เมื่อ MT5 เชื่อมต่อแล้ว)
  halt_v2     → หยุดเทรดทันที (ฉุกเฉิน)
  resume_v2   → กลับมาเทรดหลัง halt
  v2_status   → ดูสถานะปัจจุบัน

Claude Architect:
  analyze_performance → วิเคราะห์ผลการเทรด
  run_backtest        → รัน backtest
  apply_params        → ใช้ parameters ใหม่
```

---

## 🔌 การเชื่อมต่อ Live Data

### ราคา XAUUSD จริง (ฟรี ไม่ต้อง key)
ระบบดึงราคาอัตโนมัติตามลำดับ:
1. **goldprice.org** — real-time spot gold
2. **metals.live** — metals API
3. **yfinance** (GC=F Gold Futures)
4. **open.er-api.com** — XAU/USD rate
5. Mock fallback

### ราคา Crypto จริง (ฟรี ไม่ต้อง key)
1. **Binance Public API** — BTC/ETH/BNB/SOL/XRP
2. **CoinGecko Free API** — พร้อม THB price

### AI วิเคราะห์ด้วย Ollama (ฟรี รันบนเครื่อง)
```bash
# ติดตั้ง Ollama
brew install ollama

# เริ่ม service
ollama serve

# ดาวน์โหลด model (ทำครั้งเดียว ~2GB)
ollama pull llama3.2

# หรือใช้ model ที่เล็กกว่า (ถ้า RAM น้อย)
ollama pull llama3.2:1b
```

### MT5 Live Trading (ต้องการ Windows หรือ Wine บน Mac)
```env
MT5_LOGIN=12345678
MT5_PASSWORD=your_password
MT5_SERVER=FBS-Real
# หรือ FBS-Demo สำหรับ Demo account
```

> **หมายเหตุ Mac:** MetaTrader5 Python library ไม่รองรับ macOS โดยตรง  
> ทางแก้: ใช้ Wine, Parallels, หรือ Windows VM

### Bybit Affiliate API
```env
BYBIT_API_KEY=xxxxx
BYBIT_API_SECRET=xxxxx
# Permissions: Read-Only → Assets → Account Transfer + Subaccount Transfer
```
> ⚠️ Bybit ถูกบล็อกในไทยตั้งแต่ 28 มิ.ย. 2568 — ต้องใช้ VPN หรือ server ต่างประเทศ

### Bitget Affiliate API
```env
BITGET_API_KEY=xxxxx
BITGET_API_SECRET=xxxxx
BITGET_PASSPHRASE=xxxxx
# Permissions: Read-Only → Wallet → Transfer
```

---

## 🔧 แก้ปัญหาเบื้องต้น

### ❌ Backend ไม่ start
```bash
# ตรวจสอบว่า port ว่าง
lsof -ti:8000 | xargs kill -9 2>/dev/null

# รัน backend ตรงๆ เพื่อดู error
cd /path/to/project
.venv/bin/uvicorn backend.main:app --port 8000 --reload
```

### ❌ Frontend แสดง "Mock Mode"
- Backend ยังไม่ได้รัน → รัน `./start.sh`
- Port 8000 ถูกใช้งาน → ดูข้อแก้ไขด้านบน
- Mock Mode ยังใช้งานได้ปกติ แค่ข้อมูลเป็น mock

### ❌ XAUUSD ราคาไม่อัปเดต
- ตรวจสอบ internet connection
- ราคาจาก yfinance อาจ delay 15-20 นาที (Gold Futures)
- Mock fallback จะทำงานอัตโนมัติถ้าทุก source ล้มเหลว

### ❌ AI Analysis ไม่ทำงาน
```bash
# ตรวจสอบ Ollama
ollama list          # ดู models ที่มี
ollama serve         # เริ่ม Ollama service

# ถ้ายังไม่มี model
ollama pull llama3.2
```

### ❌ Port 5173 ถูกใช้อยู่แล้ว
```bash
lsof -ti:5173 | xargs kill -9 2>/dev/null
./start.sh
```

### ❌ Python packages ไม่ครบ
```bash
.venv/bin/pip install -r backend/requirements.txt
```

### ❌ npm packages ไม่ครบ
```bash
cd frontend && npm install
```

---

## 📁 โครงสร้างโปรเจค

```
ai-trade-dashboard/
├── backend/                    # FastAPI backend
│   ├── main.py                 # Entry point + WebSocket
│   ├── config.py               # Settings จาก .env
│   ├── requirements.txt        # Python dependencies
│   ├── .env.example            # Template สำหรับ .env
│   ├── models/                 # Pydantic data models
│   │   ├── trade.py
│   │   ├── agent.py
│   │   └── affiliate.py
│   ├── routers/                # API endpoints
│   │   ├── dashboard.py        # /api/dashboard/*
│   │   ├── agents.py           # /api/agents/*
│   │   ├── affiliate.py        # /api/affiliate
│   │   ├── ai.py               # /api/ai/* (Ollama)
│   │   ├── journal.py          # /api/journal/*
│   │   └── crypto.py           # /api/crypto/*
│   ├── services/               # Business logic
│   │   ├── mock_data.py        # Mock data ทั้งหมด
│   │   ├── price_feed.py       # XAUUSD real price (yfinance ฯลฯ)
│   │   ├── crypto_feed.py      # Crypto prices (Binance/CoinGecko)
│   │   ├── ollama_service.py   # Local AI integration
│   │   └── journal_store.py    # SQLite journal
│   └── ws/
│       └── manager.py          # WebSocket ticker
│
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── App.jsx             # Router + layout
│   │   ├── pages/              # หน้าหลัก 5 หน้า
│   │   │   ├── Dashboard.jsx
│   │   │   ├── AIAgents.jsx
│   │   │   ├── XAUAccount.jsx
│   │   │   ├── Journal.jsx
│   │   │   └── Affiliate.jsx
│   │   ├── components/
│   │   │   ├── layout/         # Navbar
│   │   │   ├── office/         # Pixel art office + agents
│   │   │   │   ├── PixelOffice.jsx
│   │   │   │   ├── CharacterSprites.jsx  # 6 pixel art characters
│   │   │   │   ├── TeamChat.jsx
│   │   │   │   └── LofiPlayer.jsx
│   │   │   ├── trading/        # Trading widgets
│   │   │   │   ├── KPICards.jsx
│   │   │   │   ├── EquityCurve.jsx
│   │   │   │   ├── DailyPnL.jsx
│   │   │   │   ├── SessionClock.jsx
│   │   │   │   ├── RiskCalculator.jsx
│   │   │   │   ├── DrawdownMeter.jsx
│   │   │   │   ├── CryptoWatchlist.jsx
│   │   │   │   └── AIAnalysis.jsx
│   │   │   ├── agents/         # Agent cards + console
│   │   │   ├── affiliate/      # Affiliate tracker
│   │   │   └── common/         # Shared UI components
│   │   ├── hooks/              # Custom React hooks
│   │   │   ├── useWebSocket.js
│   │   │   └── useApi.js
│   │   └── data/
│   │       └── mockData.js     # Static fallback data
│   └── package.json
│
├── data/                       # (gitignored) SQLite journal
├── setup.sh                    # One-command setup script
├── start.sh                    # Start backend + frontend
└── README.md
```

---

## 🌐 API Endpoints

| Method | Endpoint | คำอธิบาย |
|---|---|---|
| GET | `/api/dashboard/kpi` | KPI สรุป |
| GET | `/api/dashboard/equity` | Equity curve data |
| GET | `/api/dashboard/daily-pnl` | Daily PnL data |
| GET | `/api/dashboard/trades` | Trade history |
| GET | `/api/agents` | รายการ agent ทั้งหมด |
| GET | `/api/agents/logs` | Console logs |
| POST | `/api/agents/{id}/action/{action}` | ควบคุม agent |
| GET | `/api/affiliate` | Affiliate snapshot |
| GET | `/api/crypto/prices` | Crypto prices จริง |
| GET | `/api/crypto/market-status` | Gold/Crypto open/closed |
| GET | `/api/ai/status` | Ollama status |
| POST | `/api/ai/analyze` | AI strategy analysis |
| GET | `/api/journal` | Journal entries |
| POST | `/api/journal` | เพิ่ม trade ใหม่ |
| GET | `/api/journal/stats` | Journal statistics |
| WS | `/ws` | Real-time price ticker |

---

## 🤝 License

MIT License — ใช้งาน แก้ไข แจกจ่ายได้ฟรี

---

*Built with ❤️ by JANIE AI Trade — UT-Bot × Claude (magic 27182)*

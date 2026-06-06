# 🪙 AUREUM OS · AI Gold Terminal

> **AUREUM OS (v2.0)** คือเทอร์มินัลควบคุม วิเคราะห์ และซื้อขายทองคำ (XAUUSD) อัจฉริยะที่ผสมผสานระบบ **Multi-Agent AI** ในรูปแบบการทำงานร่วมกันแบบเรียลไทม์ (Collaborative Agents) พร้อมระบบบันทึกประวัติการเทรด (Trading Journal) และระบบวิเคราะห์ผลเพื่อเรียนรู้ด้วยตนเองของปัญญาประดิษฐ์ (**AI Self-Learning System**) ครอบคลุมการแสดงผลแบบ **Retro Comic & Pixel Art Theme** ที่ตอบสนองได้ทุกขนาดหน้าจอ (Responsive Layout)

[![Status](https://img.shields.io/badge/status-active-success?style=flat-square&color=829c7b)](https://github.com/)
[![Python](https://img.shields.io/badge/Python-3.11+-blue?style=flat-square&color=cca751)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v3-38bdf8?style=flat-square)](https://tailwindcss.com/)
[![Ollama](https://img.shields.io/badge/Ollama-Local%20AI-orange?style=flat-square)](https://ollama.com/)
[![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)](https://opensource.org/licenses/MIT)

---

## 📋 สารบัญ

1. [ฟีเจอร์เด่นของระบบ](#-ฟีเจอร์เด่นของระบบ)
2. [ธีมและการออกแบบ (Design Aesthetics)](#-ธีมและการออกแบบ-design-aesthetics)
3. [โครงสร้างเทคโนโลยี (Tech Stack)](#-โครงสร้างเทคโนโลยี-tech-stack)
4. [ความต้องการของระบบ (Prerequisites)](#-ความต้องการของระบบ-prerequisites)
5. [การติดตั้งโปรแกรม (Installation)](#-การติดตั้งโปรแกรม-installation)
6. [การตั้งค่าสภาพแวดล้อม (Environment Variables)](#-การตั้งค่าสภาพแวดล้อม-environment-variables)
7. [การเริ่มใช้งานโปรแกรม (Running the Application)](#-การเริ่มใช้งานโปรแกรม-running-the-application)
8. [คู่มือการใช้งานแต่ละหน้า](#-คู่มือการใช้งานแต่ละหน้า)
9. [เจาะลึกระบบ AI Agents ทั้ง 6 ตัว](#-เจาะลึกระบบ-ai-agents-ทั้ง-6-ตัว)
10. [ระบบเรียนรู้ของปัญญาประดิษฐ์ (AI Self-Learning System)](#-ระบบเรียนรู้ของปัญญาประดิษฐ์-ai-self-learning-system)
11. [โครงสร้างโฟลเดอร์ของโปรเจกต์ (Project Structure)](#-โครงสร้างโฟลเดอร์ของโปรเจกต์-project-structure)
12. [รายการ API Endpoints ที่สำคัญ](#-รายการ-api-endpoints-ที่สำคัญ)
13. [การแก้ไขปัญหาเบื้องต้น (Troubleshooting)](#-การแก้ไขปัญหาเบื้องต้น-troubleshooting)

---

## ✨ ฟีเจอร์เด่นของระบบ

### 📊 แดชบอร์ดหลัก (Dashboard)
- **KPI Summary Cards**: แสดงค่าสถานะสำคัญ เช่น กำไรขาดทุนรวม (Total PnL), อัตราชนะ (Win Rate), Profit Factor, ยอดที่ถอนได้อย่างปลอดภัย (Safe Withdraw) และความเสี่ยงที่เปิดอยู่ (Open Exposure)
- **Interactive Charts**: กราฟ Equity Curve แสดงการเติบโตของทุนสะสม และ กราฟ Daily PnL แสดงผลตอบแทนรายวัน (พัฒนาด้วย Recharts)
- **Forex Session Clock**: บอกเวลาเปิด/ปิดตลาดสำคัญ 4 ตลาด (London, New York, Tokyo, Sydney) แปลงเป็นเวลาไทยโดยตรง
- **Drawdown Meter**: เกจวัดค่าความเสียหายสูงสุดของบัญชี พร้อมระบบแจ้งเตือนการสูญเสียเกินขีดจำกัดความเสี่ยง (6% - 10%)
- **Risk Calculator**: เครื่องมือคำนวณขนาด Lot Size ที่เหมาะสมสำหรับการเปิดออเดอร์ XAUUSD ตามสัดส่วนความเสี่ยง (% Risk) และระยะหยุดขาดทุน (Stop Loss)

### 🤖 สำนักงานจำลองของปัญญาประดิษฐ์ (AI Agents Office)
- **Isometric Pixel Art Office**: การแสดงผลสำนักงานย้อนยุคแบบ Pixel Art ที่มีชีวิตชีวา โดยมีตัวละครเอเจนต์ขยับเคลื่อนไหวได้ พร้อมกล่องข้อความบรรยายกิจกรรมปัจจุบัน (Speech Bubbles) แบบ Real-time
- **System Console**: แผงควบคุมระบบจัดเก็บประวัติการทำงาน (Logs) ของเอเจนต์ทุกตัวในลักษณะเลื่อนขึ้น-ลงได้สะดวก (Scrollable Box สูง 320px)
- **Interactive Team Chat**: แสดงบทสนทนาการทำงานร่วมกันของเอเจนต์แบบอัตโนมัติ และอนุญาตให้ผู้ใช้ส่งข้อความพิมพ์คุยโต้ตอบกับเอเจนต์ได้โดยตรง
- **Lofi Beats Player**: เครื่องเล่นเพลงทำงานผ่อนคลายสไตล์ Lofi ที่เชื่อมต่อกับ YouTube Player API ได้จริง

### 🥇 หน้าบัญชีควบคุมทองคำ (XAU v2)
- ระบบตรวจสอบบัญชีซื้อขายทองคำในรุ่น V2 ที่ปรับแต่งมาสำหรับกลยุทธ์ UT-Bot ร่วมกับ Claude
- ตารางประวัติรายการเทรดรายออเดอร์ (Trade History Table) แสดงข้อมูลสำคัญอย่างละเอียด (ราคาเข้า-ออก, กำไรขาดทุน, อัตรา R-Multiple)
- ปุ่ม **`resume_v2`** และ **`halt_v2`** เพื่อควบคุมการทำงานของบอทเทรดหลัก (XAUGOD) ในทันทีจากทางหน้าจอ

### 📒 สมุดบันทึกการเทรด (Trading Journal)
- ระบบกรอกและบันทึกประวัติการเทรดด้วยตัวเอง ลงในฐานข้อมูล SQLite ในเครื่อง (Local DB) ปลอดภัยและข้อมูลไม่หายเมื่อปิดเครื่อง
- **R-Distribution Histogram**: กราฟการกระจายตัวของ R-Multiple เพื่อวิเคราะห์ประสิทธิภาพความคุ้มค่าของการตั้ง Risk Reward Ratio
- **Session & Emotion Analysis**: ระบบสรุปข้อมูลทางสถิติแยกตามช่วงเวลาตลาดเทรด และ วิเคราะห์พฤติกรรมอารมณ์ของผู้เทรด (Disciplined, Confident, FOMO, Anxious, Patient) ที่ส่งผลต่อผลกำไรขาดทุน
- ระบบ Filter และ Sorting คอลัมน์ที่ละเอียดและครบถ้วน

---

## 🎨 ธีมและการออกแบบ (Design Aesthetics)

ระบบได้รับการออกแบบด้วยหลักวิชาชีพการดีไซน์ระดับพรีเมียม เพื่อหลีกเลี่ยงความจำเจของหน้าตาแอปพลิเคชันเทรดทั่วไป:
- **Retro Comic Palette**: ใช้พาเลทสีที่เข้ากันอย่างกลมกลืน ได้แก่ สีครีมพาสเทล (`#e6e8db`), สีเขียวเซจใบไม้ผลิ (`#829c7b`), และสีเหลืองมัสตาร์ดสุดคลาสสิก (`#cca751`)
- **Flat UI / Comic Style Elements**: เส้นขอบหนาสีเข้มตัดขอบอย่างมีมิติ (Heavy dark borders) และการใช้เงาแบบแบน (Flat box-shadows) ทำให้ส่วนประกอบต่างๆ ดูน่าดึงดูดและสะอาดตา
- **Responsive Sliding Sidebar Drawer**: 
  - บนจอคอมพิวเตอร์ขนาดใหญ่: Sidebar ด้านซ้ายจะยึดแน่นอย่างเป็นสัดส่วน พร้อมการ์ดหัวข้อ "AUREUM OS — MISSION CONTROL" ที่ปรับสีพื้นหลังให้อ่อนโยนเป็นมิตรต่อสายตาด้วยสีเขียวพาสเทลอ่อน (`#eaf2e8`)
  - บนจอแท็บเล็ตและโทรศัพท์มือถือ (ขนาดหน้าจอ < 1024px): Sidebar จะซ่อนตัวเองโดยอัตโนมัติเพื่อคืนพื้นที่ และจะแสดง **ปุ่มแฮมเบอร์เกอร์ ☰** บนแถบนำทาง (Navbar) เพื่อกดให้บานเมนูด้านซ้ายเลื่อนสไลด์ (Drawer) ออกมาอย่างนุ่มนวล พร้อมฉากหลังที่เบลอ (Blurred Backdrop) และปุ่มปิดกากบาทสีแดง ✕ ด้านบนสุด
- **Classic Typography**: ผสมผสานฟอนต์ Outfit สำหรับการแสดงผลระบบภาษาอังกฤษ ร่วมกับฟอนต์ **Itim (ฟอนต์ลายมือ)** จาก Google Fonts เพื่อเพิ่มเอกลักษณ์ความคลาสสิกขี้เล่นสไตล์คอมมิค

---

## 🛠 โครงสร้างเทคโนโลยี (Tech Stack)

| ส่วนของระบบ | เทคโนโลยีที่เลือกใช้ | รายละเอียดการประยุกต์ใช้งาน |
| :--- | :--- | :--- |
| **Backend** | Python 3.11+, FastAPI | สร้าง REST API และจัดการ WebSocket สำหรับอัปเดตราคาแบบ Real-time |
| **Frontend** | React 18, Vite | เฟรมเวิร์กสร้าง UI ที่รวดเร็ว และมีระบบการโหลดไฟล์ที่มีประสิทธิภาพสูง |
| **Styling** | Tailwind CSS v3 | ตกแต่งการ์ดและ UI ด้วยคลาสคอมมิคบอร์ดเดอร์ และ Flat Shadow |
| **Database** | SQLite | เก็บข้อมูลบันทึกการเทรด (Journal) และ ข้อมูลระบบ AI Learnings บนเครื่อง |
| **Local AI (ฟรี)** | Ollama (Llama 3.2) | ทำการสรุปผล ประเมินผล และวิเคราะห์กลยุทธ์การเทรดฟรีโดยไม่มีค่าใช้จ่าย API |
| **Cloud AI (แนะนำ)** | Google Gemini / Claude | เชื่อมต่อผ่าน API Key สำหรับสรุปสถิติ วิเคราะห์ขั้นสูง และตัดสินใจระบบหลัก |
| **Gold Live Price** | Web scraping & Public API | เชื่อมต่อ yfinance, goldprice.org, metals.live และ open.er-api.com อัตโนมัติ |
| **Chart UI** | Recharts | วาดกราฟเส้น Equity Curve, กราฟแท่ง Daily PnL และ Histogram การกระจาย R |
| **Music Player** | YouTube IFrame API | สตรีมเพลงผ่อนคลาย Lofi Beats จาก YouTube |

---

## 💻 ความต้องการของระบบ (Prerequisites)

- **ระบบปฏิบัติการ**: macOS (Intel/Apple Silicon) หรือ Windows 10/11
- **Node.js**: เวอร์ชัน 18.x หรือสูงกว่า (แนะนำ v20 ขึ้นไป)
- **Python**: เวอร์ชัน 3.11 ขึ้นไป (แนะนำ 3.11 หรือ 3.12)
- **Ollama**: จำเป็นหากต้องการใช้ระบบวิเคราะห์ข้อมูลด้วยโมเดล AI ในเครื่องแบบออฟไลน์

---

## 🚀 การติดตั้งโปรแกรม (Installation)

ดาวน์โหลดซอร์สโค้ดของโปรเจกต์ลงบนคอมพิวเตอร์ของคุณ:
```bash
git clone https://github.com/YOUR_USERNAME/ai-trade-dashboard.git
cd ai-trade-dashboard
```

### 🍎 การติดตั้งบน macOS / Linux (แบบอัตโนมัติ)
เราเตรียมสคริปต์การติดตั้งอัตโนมัติเพื่อตรวจสอบสภาพแวดล้อม ติดตั้งโมดูล และเตรียมความพร้อมไว้ให้:
```bash
chmod +x setup.sh
./setup.sh
```
สคริปต์จะทำงานต่อไปนี้โดยอัตโนมัติ:
1. ตรวจสอบการติดตั้ง Python และ Node.js
2. สร้าง Python Virtual Environment (`.venv`) และติดตั้งชุดไลบรารีใน `backend/requirements.txt`
3. ติดตั้ง Node Modules ในไดเรกทอรี `frontend`
4. ตรวจสอบและดาวน์โหลด Ollama พร้อมติดตั้งโมเดล Llama 3.2 ให้โดยอัตโนมัติ
5. คัดลอกเทมเพลตไฟล์ `.env` สำหรับตั้งค่าใช้งานคีย์

---

### 💻 การติดตั้งบน Windows (แบบกำหนดเอง / Manual)
สำหรับผู้ใช้งาน Windows แนะนำให้เปิด Command Prompt หรือ PowerShell เพื่อทำตามขั้นตอนดังต่อไปนี้:

1. **สร้างและเรียกใช้งาน Python Virtual Environment**:
   ```cmd
   python -m venv .venv
   call .venv\Scripts\activate
   ```
2. **ติดตั้งไลบรารีฝั่ง Python Backend**:
   ```cmd
   pip install -r backend/requirements.txt
   ```
3. **ติดตั้งแพ็กเกจฝั่ง Frontend**:
   ```cmd
   cd frontend
   npm install
   cd ..
   ```
4. **จัดเตรียมไฟล์สภาพแวดล้อม**:
   สร้างไฟล์ `.env` ขึ้นมาใหม่ในโฟลเดอร์ `backend/` โดยคัดลอกข้อมูลต้นแบบมาจากไฟล์ `backend/.env.example`
5. **สร้างโฟลเดอร์เก็บข้อมูล**:
   สร้างโฟลเดอร์ชื่อ `data` ในรูทไดเรกทอรีของโปรเจกต์ เพื่อให้ระบบใช้บันทึกฐานข้อมูล SQLite:
   ```cmd
   mkdir data
   ```

---

## ⚙️ การตั้งค่าสภาพแวดล้อม (Environment Variables)

เปิดไฟล์ `backend/.env` แล้วกำหนดค่าพารามิเตอร์ต่างๆ ตามต้องการใช้งานจริง:

```env
# ── APP CONFIGURATION ─────────────────────────────────────────────────────────
APP_NAME="AUREUM OS"
PORT=8000
HOST=0.0.0.0

# ── AI API KEYS ───────────────────────────────────────────────────────────────
# กำหนดค่าคีย์ของ Google Gemini (แนะนำสำหรับระบบ Self-Learning และแชตหลัก)
GEMINI_API_KEY=AIzaSy...

# กำหนดค่าคีย์ของ Anthropic Claude (ถ้าต้องการใช้งานการตัดสินใจขั้นสูง)
ANTHROPIC_API_KEY=sk-ant-api03-...

# ── META TRADER 5 (MT5) CONNECTION ───────────────────────────────────────────
# ใช้เชื่อมต่อบัญชีเทรดผ่านแพลตฟอร์ม MT5 (ใช้งานได้บนระบบปฏิบัติการ Windows เท่านั้น)
MT5_LOGIN=your_mt5_login_number
MT5_PASSWORD=your_mt5_password
MT5_SERVER=your_broker_server_name    # ตัวอย่าง: Exness-MT5Real9, Exness-Demo

# ── AFFILIATE MONITORS (Optional) ─────────────────────────────────────────────
# กำหนดค่า API คีย์สำหรับการติดตามสถิติพันธมิตร Bybit หรือ Bitget (ถ้ารันเก็บสถิติ)
BYBIT_API_KEY=your_bybit_api_key
BYBIT_API_SECRET=your_bybit_api_secret
BITGET_API_KEY=your_bitget_api_key
BITGET_API_SECRET=your_bitget_api_secret
BITGET_PASSPHRASE=your_bitget_passphrase
```

> **💡 ข้อแนะนำพิเศษ (Mock Mode)**: หากคุณไม่มีบัญชี MT5 หรือไม่มี API Key สำหรับ AI เลย ระบบจะสลับไปทำงานในโหมด **Mock Mode** ให้โดยอัตโนมัติ ซึ่งยังคงเปิดหน้า UI ทุกหน้าให้คุณได้ศึกษา ทดลองส่งคำสั่งจำลอง และทดสอบการตอบสนองได้เหมือนจริงทั้งหมดโดยไม่มีข้อผิดพลาด

---

## ▶️ การเริ่มใช้งานโปรแกรม (Running the Application)

### 🪟 สำหรับผู้ใช้งาน Windows
เราได้สร้างไฟล์สคริปต์อำนวยความสะดวกสำหรับเปิดรันโครงการบน Windows เอาไว้ เพียงแค่ดับเบิลคลิกที่ไฟล์:
```cmd
start.bat
```
หรือรันคำสั่งด้านบนในหน้าต่าง terminal สคริปต์จะแยกหน้าต่าง Command Prompt ขึ้นมา 2 บานเพื่อรันเซิร์ฟเวอร์ Backend และ Frontend ควบคู่กันไปทันที

### 🍎 สำหรับผู้ใช้งาน macOS / Linux
รันไฟล์ shell script ผ่านเทอร์มินัล:
```bash
chmod +x start.sh
./start.sh
```

เมื่อระบบเปิดสำเร็จ คุณสามารถเข้าใช้งานได้ที่ URL ดังต่อไปนี้:
- **หน้าจอผู้ใช้งานหลัก (Frontend UI)**: [http://localhost:5173](http://localhost:5173)
- **ระบบเซิร์ฟเวอร์ข้อมูล (Backend API)**: [http://localhost:8000](http://localhost:8000)
- **เอกสารทดสอบ API (Swagger REST Docs)**: [http://localhost:8000/docs](http://localhost:8000/docs)

หากต้องการหยุดการทำงานของทุกระบบ: ให้กดปุ่ม `Ctrl + C` ในเทอร์มินัล

---

## 📖 คู่มือการใช้งานแต่ละหน้า

### 1. หน้า Dashboard
- **ดูภาพรวมการเทรด**: ตรวจสอบอัตราชนะ (Win Rate) และเกจ Drawdown ทางด้านขวา หาก Drawdown สูงเกิน 6% แถบสีจะเปลี่ยนเป็นสีส้ม-แดงเพื่อเตือนการบริหารพอร์ต
- **Session Clock**: ดูสถานะเวลาตลาดปัจจุบัน หากเป็นช่วงตลาด New York (19:00 - 04:00 น. ตามเวลาไทย) จะเป็นช่วงเวลาที่การแกว่งตัวของราคาทองคำผันผวนและคุ้มค่ากับการเข้าเทรดที่สุด
- **Risk & Lot Size Calculator**: หากจะเข้าเทรดทองคำ ให้กรอกขนาดพอร์ตเงินทุน, ระบุเปอร์เซ็นต์ความเสี่ยงที่รับได้ (เช่น 1% หรือ 2%), พิมพ์ตำแหน่งราคาเข้าซื้อ (Entry Price) และตำแหน่งหยุดขาดทุน (Stop Loss) ระบบจะคำนวณขนาดสัญญาล็อต (Lot Size) ที่ควรเปิดใช้งานให้ทันทีแบบไดนามิก
- **AI Analysis**: เมื่อมีบันทึกการเทรดในหน้า Journal คุณสามารถคลิกปุ่ม **"Analyze Strategy"** เพื่อส่งข้อมูลดิบให้ AI (ผ่าน Ollama ในเครื่อง หรือ Gemini API) วิเคราะห์จุดเด่นจุดด้อยในการวางแผนเทรดของคุณ

### 2. หน้า AI Agents Office
- **การเลือกมุมมอง**: สามารถสลับระหว่าง **Office View** (มุมมองสำนักงาน Pixel Art สุดพรีเมียม) หรือ **Grid View** (การ์ดแสดงสถานะเอเจนต์ทีละตัวพร้อมค่าพารามิเตอร์)
- **ระบบสั่งการด่วน**: บนการ์ดของบอท **XAUGOD** จะมีปุ่มสั่งหยุดทำงานชั่วคราว/กรณีฉุกเฉิน (`halt_v2`) เพื่อระงับการทำงาน และปุ่มเริ่มทำงานต่อ (`resume_v2`)
- **System Console**: ช่องทางลัดสำหรับดูความเคลื่อนไหวหลังบ้านแบบเจาะลึก (Scrollable log console) ซึ่งจะมีการอัปเดตบรรทัดใหม่จากเวิร์กโหลดของบอทอยู่ตลอดเวลา
- **Interactive Chat**: พิมพ์คำสั่งหรือพูดคุยแนะนำกับทีมบอทได้ที่กล่อง Chat Box ด้านขวาล่าง

### 3. หน้า XAU v2 (การควบคุมพอร์ตเทรด)
- หน้านี้ออกแบบขึ้นมาเพื่อติดตามพอร์ตการลงทุนทองคำที่รันสัญญาณจาก **UT-Bot Indicator** และปรับโครงสร้างด้วย **Claude AI** โดยเฉพาะ
- แสดงตารางประวัติรายการเทรดทองคำแบบละเอียด พร้อมตัวเลขวัดผล R-Multiple (ค่าความคุ้มค่าเทียบความเสี่ยง)
- มีสวิตช์เปิด/ปิด หรือดึงข้อมูลอัปเดตแบบเรียลไทม์จากระบบ MT5 Gateway

### 4. หน้า Trading Journal
- **เพิ่มบันทึกรายการ**: เมื่อใดก็ตามที่คุณกดส่งคำสั่งเทรดทองคำด้วยตนเอง ให้มากดปุ่ม **"+ Add Trade"** เพื่อเพิ่มบันทึกรายการเทรดลงฐานข้อมูล
- **กรอกข้อมูลมิติเชิงลึก**: คุณสามารถระบุเวลาที่เทรด, กลยุทธ์ที่ใช้ และรวมถึง **สภาวะทางอารมณ์ของคุณ (Emotion Token)** ขณะที่ส่งคำสั่งซื้อขาย
- **การประมวลผลผลลัพธ์**: กราฟ Histogram ด้านขวาจะนำ R-Multiple มาจัดกลุ่ม เพื่อแสดงภาพให้คุณวิเคราะห์ว่า ไม้เทรดที่ได้กำไรส่วนใหญ่ทำอัตรากำไรได้เฉลี่ยกี่เท่าของระยะตัดขาดทุน และช่วยให้ระบุพฤติกรรมอารมณ์ที่ทำให้เกิดความสูญเสียเงินสูงสุดได้อีกด้วย

---

## 🤖 เจาะลึกระบบ AI Agents ทั้ง 6 ตัว

บอทเอเจนต์ทั้ง 6 ตัวในระบบของ AUREUM OS ทำงานร่วมกันภายใต้สถาปัตยกรรมแบบกระจายงาน (Distributed Multi-Agent) โดยแต่ละตัวมีฟังก์ชันรับผิดชอบเฉพาะดังนี้:

```mermaid
graph TD
    Janie[🟢 Janie - Main Coordinator] --> XAUGOD[🟡 XAUGOD - MT5 Executor]
    Janie --> UTSignal[🔵 UT-Signal - Indicator Engine]
    Janie --> ClaudeArch[🟣 Claude Architect - Analyst]
    Janie --> RiskGuard[🔴 Risk Guard - Risk Controller]
    Janie --> AffiliateBot[🟠 Affiliate Bot - Data Collector]

    UTSignal --ส่งสัญญาณเทรด--> Janie
    RiskGuard --อนุมัติความเสี่ยง--> XAUGOD
    ClaudeArch --ปรับพารามิเตอร์--> XAUGOD
```

1. **🟡 XAUGOD (Trading Operator V2)**
   - **หน้าที่**: ทำหน้าที่เชื่อมต่อกับ MetaTrader 5 (MT5) เพื่อคอยตรวจสอบและดำเนินการเปิด/ปิดสัญญาสั่งซื้อขายทองคำในพอร์ตจริงตามสัญญาณที่ได้รับอนุมัติ
   - **คำสั่งควบคุม**: รองรับคำสั่ง `start_v2`, `halt_v2`, `resume_v2` และ `v2_status`
2. **🔵 UT-Signal (Signal Generator)**
   - **หน้าที่**: คอยตรวจสอบราคาทองคำแบบนาทีต่อนาที พร้อมวิเคราะห์สัญญาณตามอัลกอริทึม **UT-Bot Indicator** (บนไทม์เฟรม M15) เพื่อตรวจจับการกลับตัวของแนวโน้ม
3. **🟣 Claude Architect (Strategy Architect)**
   - **หน้าที่**: วิเคราะห์สถิติประวัติการเทรดแบบองค์รวม ประเมินประสิทธิภาพพารามิเตอร์ของระบบ และทำหน้าที่ส่งปรับปรุงค่าตั้งค่า (Parameters Tuning) ไปยังบอทเทรดตัวอื่น
4. **🔴 Risk Guard (Risk Manager)**
   - **หน้าที่**: คุมกฎความปลอดภัยด้านความเสี่ยง คอยแสกนหาความเสียหายสะสม (Drawdown), ค่า Margin Level, ปริมาณ Exposure รวมของพอร์ตแบบเรียลไทม์ และมีอำนาจสั่งการระงับการเทรดหากตรวจพบความเสี่ยงเกินเกณฑ์กำหนด
5. **🟠 Affiliate Bot (Commission Tracker)**
   - **หน้าที่**: ดึงข้อมูลและคำนวณข้อมูลสถิติของพาร์ทเนอร์หรือคอมมิชชันภายนอกจากระบบ API ของผู้ให้บริการที่เกี่ยวข้อง
6. **🟢 Janie (Main Coordinator)**
   - **หน้าที่**: เป็นแกนหลักประสานงานประจำออฟฟิศ รวบรวมข้อเสนอแนะและสรุปการคุยกันของเอเจนต์ ส่งข้อมูลขึ้นหน้าต่าง Team Chat และรับคำสั่งจากผู้ใช้งานเพื่อส่งต่อให้บอทตัวอื่นๆ

---

## 🧠 ระบบเรียนรู้ของปัญญาประดิษฐ์ (AI Self-Learning System)

ฟังก์ชันสำคัญของเวอร์ชัน 2.0 คือ **AI Self-Learning Engine** ซึ่งช่วยให้ระบบตรวจสอบตัวเองและวิเคราะห์ข้อบกพร่องหลังจบการเทรดแต่ละช่วงได้โดยอัตโนมัติ:

- **ฐานข้อมูล Learning Database**: มีสกีมาจัดเก็บข้อมูลการวิเคราะห์และถอดบทเรียนในรูปแบบของ **Learning Rule** แต่ละกฎจะมีค่าความเชื่อมั่นของ AI (Confidence Score 0-10) และคะแนนประสิทธิภาพการเทรด (Performance Score 0-10)
- **การจำแนกสภาวะตลาด (Market Regime Detector)**: บอทจะวิเคราะห์สภาพตลาดแบบไดนามิกขณะเกิดเหตุการเทรดขึ้น เช่น ตลาดเทรนด์ขาขึ้นแรง (Trending Up), ตลาดไซด์เวย์ (Ranging) หรือสภาวะผันผวนผิดปกติ (Volatile/Extreme Volatility)
- **การประมวลผล Rule-Based Execution**: เมื่อเกิดการเทรดใหม่ในระบบ บอทจะเรียนรู้ว่ากฎข้อนใดที่เคยสังเคราะห์ขึ้นมาให้ผลลัพธ์ที่ดี และจะอัปเดตอัตราชนะสะสม (Win Rate Improvement Ratio) ของกฎนั้นโดยอัตโนมัติ เพื่อปรับปรุงความแม่นยำในการเลือกจุดเข้าเทรดรอบถัดไป

---

## 📁 โครงสร้างโฟลเดอร์ของโปรเจกต์ (Project Structure)

```
ai-trade-dashboard/
├── backend/                      # บริการฝั่ง Backend (FastAPI + SQLite)
│   ├── main.py                   # จุดเริ่มต้นระบบ, WebSocket & ไลฟ์สแปนรูทีน
│   ├── config.py                 # โหลดค่ากำหนดจากสภาพแวดล้อม (.env)
│   ├── requirements.txt          # รายการแพ็กเกจ Python dependencies ทั้งหมด
│   ├── .env.example              # ตัวอย่างไฟล์ตั้งค่าคอนฟิกูเรชัน
│   ├── models/                   # โครงสร้างฐานข้อมูลและโมเดล Pydantic
│   │   ├── trade.py              # โครงสร้างข้อมูลประวัติการเทรด
│   │   ├── agent.py              # โมเดลพารามิเตอร์ของ AI Agent
│   │   ├── learning.py           # [NEW] โมเดลระบบถอดบทเรียนการเรียนรู้ของบอท
│   │   └── affiliate.py          # โมเดลเก็บข้อมูลพาร์ทเนอร์
│   ├── routers/                  # ชุดจัดการเส้นทาง API Endpoints
│   │   ├── dashboard.py          # เส้นทางข้อมูลแดชบอร์ดหลัก
│   │   ├── agents.py             # เส้นทางข้อมูลควบคุมและการทำงานบอท
│   │   ├── ai.py                 # เส้นทางบริการ AI (Ollama Local)
│   │   ├── journal.py            # เส้นทางระบบ Trading Journal
│   │   ├── learnings.py          # [NEW] เส้นทางตรวจสอบผลการถอดบทเรียนของ AI
│   │   └── affiliate.py          # เส้นทางดึงค่าคอมมิชชันพาร์ทเนอร์
│   └── services/                 # บริการตรรกะทางธุรกิจหลัก (Business Logic)
│       ├── mt5_service.py        # [NEW] ระบบสื่อสารข้อมูลกับช่องทางเทรด MT5
│       ├── gemini_service.py     # [NEW] บริการเชื่อมต่อและดึงความสามารถ Google Gemini
│       ├── agent_manager.py      # [NEW] ลูปควบคุมเหตุการณ์สลับบทบาทของเอเจนต์
│       ├── learning_service.py   # [NEW] สมองกลส่วนบันทึกคะแนนและพัฒนาการการเทรด
│       ├── affiliate_service.py  # [NEW] บริการคำนวณและแปลงสถิติค่าคอมมิชชัน
│       ├── price_feed.py         # บริการรวบรวมราคา Spot Gold และแลกเปลี่ยนเรียลไทม์
│       ├── ollama_service.py     # บริการเชื่อมต่อบอทโลคอลออฟไลน์ Llama
│       └── journal_store.py      # บริการเข้าถึงและเขียนข้อมูลลงฐานข้อมูล SQLite
│
├── frontend/                     # โครงการฝั่งอินเตอร์เฟซผู้ใช้ (React + Vite)
│   ├── src/
│   │   ├── App.jsx               # ชุดกำหนด Drawer Sidebar, เส้นทางเพจหลัก และ UI
│   │   ├── index.css             # การตั้งค่าสไตล์การออกแบบของธีมและฟอนต์หลัก
│   │   ├── tailwind.config.js    # กำหนดคอมมิคสไตล์และคัลเลอร์พาเลท
│   │   ├── pages/                # หน้าหลักของเทอร์มินัล 4 หน้าหลัก
│   │   │   ├── Dashboard.jsx     # แดชบอร์ดสรุปสถิติ
│   │   │   ├── AIAgents.jsx      # หน้าสำนักงาน Pixel Art ของเอเจนต์
│   │   │   ├── XAUAccount.jsx    # หน้าแสดงตารางออเดอร์และการเทรดทองคำ V2
│   │   │   └── Journal.jsx       # หน้าสมุดบันทึกและวิเคราะห์สภาวะอารมณ์
│   │   └── components/
│   │       ├── layout/           # แถบนำทาง Navbar แบบมี Hamburger Menu
│   │       ├── office/           # คอมโพเนนต์ออฟฟิศจำลองของบอท
│   │       │   ├── PixelOffice.jsx
│   │       │   ├── CharacterSprites.jsx # พิกเซลอาร์ตเอเจนต์และพิกเซลอนิเมชัน
│   │       │   ├── TeamChat.jsx
│   │       │   └── LofiPlayer.jsx
│   │       ├── trading/          # วิดเจ็ตประกอบการวิเคราะห์การลงทุน
│   │       │   ├── KPICards.jsx
│   │       │   ├── EquityCurve.jsx
│   │       │   ├── DailyPnL.jsx
│   │       │   ├── SessionClock.jsx
│   │       │   ├── RiskCalculator.jsx
│   │       │   ├── DrawdownMeter.jsx
│   │       │   └── AIAnalysis.jsx
│   │       ├── agents/           # ส่วนควบคุมการ์ดบอทและหน้าคอนโซลสกรอลล์ log
│   │       └── common/           # คอมโพเนนต์ UI พื้นฐาน (PixelCard, Button)
│   └── package.json
│
├── data/                         # ไดเรกทอรีเก็บข้อมูล SQLite DB ของผู้ใช้ (Local-only)
├── setup.sh                      # สคริปต์สแกนและติดตั้งอัตโนมัติ (macOS/Linux)
├── start.sh                      # สคริปต์เปิดรันแบบคลิกเดียวจบ (macOS/Linux)
├── start.bat                     # [NEW] สคริปต์เปิดรันแบบคลิกเดียวจบสำหรับเครื่อง Windows
└── README.md                     # คู่มือภาษาไทยและภาพรวมโครงการฉบับปัจจุบัน
```

---

## 🌐 รายการ API Endpoints ที่สำคัญ

| หมวดหมู่ | วิธีการ (Method) | ที่อยู่ปลายทาง (Endpoint) | ประโยชน์ใช้สอย |
| :--- | :--- | :--- | :--- |
| **Dashboard** | `GET` | `/api/dashboard/kpi` | ดึงข้อมูลภาพรวมการเทรด |
| | `GET` | `/api/dashboard/equity` | รายการทุนสะสมสร้างกราฟเส้น |
| | `GET` | `/api/dashboard/daily-pnl` | ดึงข้อมูลผลการเทรดรายวัน |
| | `GET` | `/api/dashboard/trades` | ประวัติข้อมูลไม้ออเดอร์ปัจจุบัน |
| **Agents** | `GET` | `/api/agents` | รายชื่อเอเจนต์พร้อมสถานะและพารามิเตอร์ |
| | `GET` | `/api/agents/logs` | ดึงแถวข้อมูล System Console Logs ย้อนหลัง |
| | `POST` | `/api/agents/{id}/action/{action}` | ควบคุมบอท (เช่น halt_v2, resume_v2) |
| **AI Learnings** | `GET` | `/api/ai/learnings` | แสดงกฎเกณฑ์ที่ AI ถอดบทเรียนขึ้นมาทั้งหมด |
| | `GET` | `/api/ai/learnings/stats` | สรุปภาพรวมและสถิติประสิทธิภาพการเรียนรู้ |
| | `GET` | `/api/ai/learnings/regime` | ดูสภาวะตลาดปัจจุบัน (Trend, Volatility, ATR) |
| | `DELETE`| `/api/ai/learnings/{index}` | ลบกฎการเรียนรู้ที่ไม่ต้องการตามลำดับดัชนี |
| **AI Processing**| `GET` | `/api/ai/status` | ตรวจสอบสถานะการเชื่อมต่อบอทภายใน Ollama |
| | `POST` | `/api/ai/analyze` | สั่ง AI เริ่มทำการวิเคราะห์กลยุทธ์การลงทุน |
| **Journal** | `GET` | `/api/journal` | ดึงรายการข้อมูลประวัติการบันทึกเทรด |
| | `POST` | `/api/journal` | สร้างบันทึกรายการเทรดไม้ใหม่ |
| | `GET` | `/api/journal/stats` | ประมวลผลข้อมูลสรุป Session และสภาวะอารมณ์ |
| **WebSocket** | `WS` | `/ws` | เว็บบล็อกเกอร์ข้อมูลสำหรับอัปเดตราคา Spot Gold |

---

## 🔧 การแก้ไขปัญหาเบื้องต้น (Troubleshooting)

### 1. ❌ เซิร์ฟเวอร์ Backend (FastAPI) สตาร์ทไม่ขึ้นเนื่องจาก Port ถูกใช้งานอยู่
หากขึ้นข้อผิดพลาดในทำนองว่า `Address already in use` หรือพอร์ต `8000` ชน ให้ตรวจสอบและปิดเซอร์วิสเดิมก่อน:
- **บน macOS**:
  ```bash
  lsof -ti:8000 | xargs kill -9 2>/dev/null
  ```
- **บน Windows (ผ่าน Command Prompt)**:
  ```cmd
  netstat -ano | findstr 8000
  taskkill /F /PID <เลข PID ที่ค้นพบด้านหลังสุด>
  ```

### 2. ❌ หน้าจอขึ้นคำเตือน "Mock Mode" ในฝั่งอินเตอร์เฟซ
- หมายความว่าฝั่ง Frontend ของคุณทำงานอยู่ แต่ไม่สามารถติดต่อกับ Backend ที่พอร์ต 8000 ได้
- ให้ตรวจสอบว่าได้เปิดรันบริการ Backend สำเร็จแล้วหรือยัง (เช็คข้อผิดพลาดในบานหน้าต่าง Command Prompt ของ Backend)
- หากเกิดจากระบบตรวจไม่พบ API Key ภายนอกหรือระบบ MT5 ระบบจะรันในโหมดนี้ให้เองโดยอัตโนมัติเพื่อให้โปรเจกต์ยังใช้งานต่อได้โดยไม่มีผลข้างเคียง

### 3. ❌ ราคาทองคำไม่อัปเดตหรือไม่กระพริบ
- ราคาทองคำ Spot Gold จะปิดในช่วงวันหยุดสุดสัปดาห์ (เสาร์-อาทิตย์) ในช่วงวันหยุดดังกล่าวราคาจึงจะหยุดเคลื่อนไหว
- หากในวันเปิดทำการราคาไม่ทำงาน ให้ลองตรวจสอบการเชื่อมต่ออินเทอร์เน็ต เนื่องจากระบบดึงข้อมูลจาก Yahoo Finance และ Metals.live
- หากการดาวน์โหลดล้มเหลว ระบบจะสลับไปดึงค่าราคาในโหมดจำลอง (Mock Fallback) มาประมวลผลแทนโดยไม่ขัดจังหวะการทำงาน

### 4. ❌ หน้าจอ AI Analysis หมุนค้างและขึ้นข้อผิดพลาดการเชื่อมต่อ
- หากคุณไม่ได้ป้อน `GEMINI_API_KEY` ในไฟล์ `.env` ระบบจะพยายามส่งงานไปรันบน Ollama ภายในเครื่อง
- ให้ตรวจสอบว่าคุณได้ติดตั้ง Ollama สำเร็จและรันแอปพลิเคชัน Ollama อยู่ในขณะนั้นหรือไม่
- เปิดใช้งานโมเดลผ่าน Terminal:
  ```bash
  ollama serve
  ollama pull llama3.2
  ```

---
*AUREUM OS — พัฒนาและออกแบบเพื่อยกระดับความสามารถในการวิเคราะห์เทรดดิ้งด้วยพลังปัญญาประดิษฐ์ออฟไลน์และออนไลน์ระดับพรีเมียม 🪙*

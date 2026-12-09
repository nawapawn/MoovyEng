# 🎬 MoovyEng — AI Vocab & Movie Clip Studio

> **Web Application & Video Studio** สำหรับสร้างวิดีโอสั้นและแฟลชการ์ดสอนภาษาอังกฤษ (TikTok, Instagram Reels, YouTube Shorts) จากคลิปภาพยนตร์ภาษาอังกฤษจริง พร้อมระบบ **Multi-Provider AI (7 ค่าย)** และ **Python/FFmpeg Video Export Engine** — รองรับครบทั้ง **Desktop** และ **Mobile**

🌐 **Live Demo**: [https://moovyeng.vercel.app/](https://moovyeng.vercel.app/)  
📱 **Mobile Studio**: [https://moovyeng.vercel.app/edit](https://moovyeng.vercel.app/edit)  
📖 **About & Showcase**: [https://moovyeng.vercel.app/about](https://moovyeng.vercel.app/about)  
💻 **Repository**: [https://github.com/nawapawn/MoovyEng](https://github.com/nawapawn/MoovyEng)

---

## 🎨 ระบบธีมสี (Light-First + Dark Mode)

| สี | Hex | บทบาทในการออกแบบ |
|---|---|---|
| **Bloom Red** | `#D9282D` | สีเน้นหลัก (Primary CTA, ปุ่ม Export, ไฮไลต์สถานะ Active) |
| **Aqua** | `#90C9CB` | สีรอง (เส้นขอบการ์ด, แสงพื้นหลัง, ข้อความรองในโหมดมืด) |
| **Ice Blue** | `#EAF8F9` | พื้นหลังหลักโหมดสว่าง (Light-First) และข้อความหลักโหมดมืด |
| **Charcoal** | `#373737` | ข้อความหลักโหมดสว่าง และพื้นผิวการ์ด/ปุ่มในโหมดมืด |

---

## 🖥️ ภาพรวมหน้าจอ Desktop Studio (`/`)

### 1. โหมดสว่าง (Light-First — ค่าเริ่มต้น)
จัดวาง **Phone Canvas** ตรึงไว้ด้านซ้ายเพื่อให้เห็นผลลัพธ์แบบเรียลไทม์ทุกครั้งที่แก้ไข คู่กับแผงเครื่องมือ 4 ขั้นตอนด้านขวา พร้อมแถบค้นหาเครื่องมือ, Undo/Redo, สลับภาษา (`TH`/`EN`), สลับธีม Light/Dark และปุ่ม Export
![Desktop Studio Light Mode](public/screenshots/desktop_studio_light.png)

### 2. โหมดมืด (Dark Mode)
สลับเป็นโหมดมืดได้ทันทีจากปุ่มพระจันทร์บน Header ใช้พื้นผิว Charcoal ตัดกับตัวอักษร Ice Blue และสีเน้น Bloom Red / Aqua อ่านง่ายสบายตา
![Desktop Studio Dark Mode](public/screenshots/desktop_studio_dark.png)

---

## ✨ เจาะลึกทุกฟีเจอร์ (4 ขั้นตอน + Export Studio)

### 1️⃣ Step 1: โมเดล AI & API Key
- รองรับ AI 7 ค่ายชั้นนำ: **Google Gemini, OpenAI, Anthropic Claude, Groq, DeepSeek, xAI Grok, Mistral**
- วาง API Key แล้วระบบตรวจจับค่ายและดึงรายชื่อโมเดลที่ใช้งานได้ให้อัตโนมัติ
- มีระบบ **Offline / Curated Vocabulary Fallback** ใช้งานได้แม้ไม่ใส่ API Key

![Step 1 AI Model & API Key](public/screenshots/feature_step1_ai.png)

---

### 2️⃣ Step 2: คำศัพท์ คลิปหนังจริง & แถบจัดแต่งตัวอักษร
- **Real Movie Clips**: ค้นหาและดึงคลิปภาพยนตร์เสียงภาษาอังกฤษแท้จากฐานข้อมูล `clip.cafe` พร้อมเรื่องย่อและบทพูด
- **Contextual AI Generation**: สร้างคำแปลภาษาไทย, สัทอักษร (IPA), คำอ่านภาษาไทย, โครงสร้างไวยากรณ์จากบทหนัง และแต่งประโยคตัวอย่าง 2 แบบ (ตามโครงสร้างหนัง + อิสระ)
- **Typography & Effects Suite**: ปรับฟอนต์ไทย/อังกฤษ, ขนาดตัวอักษร, สี, ตัวหนา/เอียง/ขีดเส้นใต้, เอฟเฟกต์ข้อความ และแอนิเมชัน 28 แบบ

![Step 2 Vocab, Movie Clips & Text Formatting](public/screenshots/feature_step2_vocab.png)

---

### 3️⃣ Step 3: สัดส่วนภาพ สีพื้นหลัง & คิวคลิปต่อเนื่อง
- สลับอัตราส่วนวิดีโอได้ทันที: **9:16 (TikTok/Reels/Shorts)**, **4:5 (IG Feed)**, **1:1 (Square)**, **16:9 (YouTube)**
- ปรับสีพื้นหลังแบบ HEX / Color Picker และปุ่มรีเซ็ตตำแหน่งอิสระบนพรีวิว
- จัดลำดับ **คิวคลิปเล่นต่อเนื่อง (Play Queue)** เลื่อนขึ้น/ลง ลบคลิป และล้างแคชไฟล์ชั่วคราวได้ในคลิกเดียว

![Step 3 Aspect Ratio, Color & Clip Queue](public/screenshots/feature_step3_ratio.png)

---

### 4️⃣ Step 4: โปรไฟล์ช่อง & แคปชั่นโซเชียล
- อัปโหลดรูปโปรไฟล์หรือใส่ URL พร้อมตั้งชื่อช่อง `@username`
- เลือกโทนแคปชั่น (**สายความรู้ / การศึกษา** หรือ **สายบันเทิง / คลิปไวรัล**) แล้วกดสร้างใหม่หรือคัดลอกไปโพสต์ได้ทันที

![Step 4 Profile & Social Caption](public/screenshots/feature_step4_social.png)

---

### 5️⃣ Export Studio (ส่งออกภาพนิ่ง PNG & วิดีโอ MP4)
- ส่งออกภาพนิ่งแฟลชการ์ดความละเอียดสูง (`html2canvas`)
- เรนเดอร์วิดีโอ **MP4** รวมเลเยอร์ข้อความ + พื้นหลัง + คลิปภาพยนตร์เสียงจริง ด้วย **Python & FFmpeg Video Engine**

![Export Studio Modal](public/screenshots/feature_export_modal.png)

---

## 📱 ประสบการณ์บนสมาร์ตโฟน (Mobile Studio & Live Canvas)

| Live Phone Canvas (ลากวางอิสระ) | Mobile Preview (`/`) | Mobile Editor (`/edit`) |
| :---: | :---: | :---: |
| ![Live Phone Canvas](public/screenshots/feature_phone_canvas.png) | ![Mobile Preview](public/screenshots/mobile_preview.png) | ![Mobile Editor](public/screenshots/mobile_editor.png) |
| ลากจัดวางทุกองค์ประกอบพร้อมเส้นไกด์ระยะ และเล่นคลิปหนังจริงแบบเรียลไทม์ | เปิดบนมือถือจะแสดงแคนวาสเต็มจอเพื่อเช็กความสวยงามก่อนโพสต์ | แถบเมนูด้านล่าง (Bottom Nav) รวมปุ่ม Step 1–4, Undo/Redo, ธีม, ภาษา และ Export ในระยะนิ้วโป้ง |

---

## 🧠 สถาปัตยกรรมและเทคโนโลยี (Tech Stack)

- **Frontend**: Next.js 14 (App Router), React 18, Tailwind CSS, GSAP, Lucide Icons, `html2canvas`
- **State Management**: React Context (`context/VocabContext.jsx`) + LocalStorage persistence
- **Media Proxy Server**: Node.js (`server.js`, Port `3001`) สำหรับ bypass CORS, แคชภาพขนาดย่อ และสตรีมวิดีโอแบบ byte-range
- **Video Rendering Engine**: Python 3 (`clip_engine.py`) + `ffmpeg` / `ffprobe` สำหรับครอปขอบดำอัตโนมัติและเรนเดอร์ MP4
- **Testing**: Playwright E2E (`npm run test:e2e`)
- **Deployment**: รองรับ **Vercel**, **Docker** (`Dockerfile`), และ **Railway** (`railway.toml`)

---

## ⚡ เริ่มต้นใช้งานด่วน (Quick Start)

### 1. ติดตั้ง Dependencies
```bash
npm install
```

### 2. รัน Media Proxy Server (Port 3001)
```bash
node server.js
```

### 3. รัน Next.js Development Server (Port 3000)
```bash
npm run dev
```

เปิดเบราว์เซอร์ไปที่:
- **Desktop Studio**: [http://localhost:3000](http://localhost:3000)
- **Mobile Studio**: [http://localhost:3000/edit](http://localhost:3000/edit)
- **About & Showcase**: [http://localhost:3000/about](http://localhost:3000/about)

---

## 📚 ศูนย์รวมเอกสารคู่มือ (Documentation)

| หมวดหมู่ | เอกสารสำคัญ | รายละเอียด |
|---|---|---|
| **🚀 ติดตั้งและเริ่มใช้งาน** | [docs/setup/INSTALL.md](docs/setup/INSTALL.md) | วิธีติดตั้ง Node.js, Python, FFmpeg, คำสั่งรันระบบ และการใส่ AI API Keys |
| **☁️ การ Deploy** | [docs/setup/DEPLOY_GUIDE.md](docs/setup/DEPLOY_GUIDE.md) | คู่มือการ Deploy ขึ้น Vercel, Docker และ Railway |
| **🎨 การออกแบบและ UI/UX** | [docs/design/DESIGN.md](docs/design/DESIGN.md)<br>[docs/design/DESIGN_SPECIFICATION.md](docs/design/DESIGN_SPECIFICATION.md) | Color Palette, Typography และ Pixel Specs |
| **🧠 สถาปัตยกรรม & AI Prompts** | [docs/architecture/PROJECT_OVERVIEW_AND_PROMPTS.md](docs/architecture/PROJECT_OVERVIEW_AND_PROMPTS.md) | แผนผังระบบ, Master AI Prompt ทั้งหมด และการทำงานของ Video Engine |

👉 ดูสารบัญเอกสารฉบับเต็มได้ที่ **[docs/README.md](docs/README.md)**

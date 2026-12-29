# Project-Guide (เอกสารนำทางโปรเจกต์เกม)

- **เวอร์ชันเอกสาร:** `build# ver 1.11`
- **อัปเดตล่าสุด:** `2026-12-28`

---

## 1. ข้อมูลโปรเจกต์และขอบเขตความปลอดภัย (Project Scope)

- **โฟลเดอร์โปรเจกต์:** `C:\Users\peera\.gemini\antigravity\scratch\game-project`
- **Google Drive Folder ID:** *(ยังไม่ระบุ — ห้ามเข้าถึงภายนอกจนกว่าผู้ใช้จะกำหนด)*
- **แนวเกม:** เกมแต่งตัวแนวชิบิ (Chibi Dress-Up Web App / PWA) สำหรับเด็ก 7–15 ปี
- **สไตล์ภาพ:** สีพาสเทลสดใสเส้นคม (Crisp Pastel Anime/Gacha Chibi)
- **ภาษา:** ไทย / English (สลับภาษาได้ทันที)
- **เป้าหมายแพลตฟอร์ม:** Web / Windows 11 / Android / iOS (PWA One-Step Install)
- **ชื่อเกม:** `RuRi Dress Up`
- **GitHub Repository:** `https://github.com/peeravit980/ruri-dress-up` *(เชื่อมต่อแล้ว — branch `main`)*
- **Live Online URL:** https://peeravit980.github.io/ruri-dress-up/ *(GitHub Pages — HTTPS + PWA One-Step Install พร้อมใช้งาน)*

---

## 2. กฎเหล็กประจำโปรเจกต์ (Project-guide) - ห้ามละเมิด

1. **เอกสารนำทางและขอบเขตความปลอดภัย (Project-guide & Safety)**
   - สร้างและอัปเดตไฟล์ Project-guide ทุกครั้งที่จบงาน เพื่อสรุปสิ่งที่ทำแล้ว, สิ่งที่ค้างอยู่ และบันทึกกฎเหล็กของโปรเจกต์
   - AI ต้องอ่านไฟล์ Project-guide ก่อนเริ่มงานทุกครั้ง
   - ห้ามเปลี่ยนเมนู, UI, ชื่อตัวแปร หรือฟังก์ชันเดิมที่ไม่เกี่ยวข้องกับคำสั่งโดยเด็ดขาด
   - ทำงานเฉพาะในโฟลเดอร์โปรเจกต์ที่เปิดอยู่ และ (หากใช้ Google Drive) เข้าถึงได้เฉพาะโฟลเดอร์/Folder ID ที่ระบุไว้เท่านั้น หากต้องแตะไฟล์นอกขอบเขตให้หยุดและถามยืนยันก่อนทุกครั้ง

2. **การแยกโมดูลและการโหลดตามการใช้งาน (Modular Architecture)**
   - แยกสถาปัตยกรรมเป็นโมดูลอิสระและโหลดเฉพาะตอนเรียกใช้งาน เพื่อความเร็ว ประหยัดทรัพยากร และแก้ไขง่ายในอนาคต
   - สำหรับโปรเจกต์ที่มีโค้ดเดิมใช้งานได้อยู่แล้ว ให้แยกโมดูลเฉพาะฟีเจอร์ใหม่หรือจุดที่กำลังแก้ โดยห้ามรื้อโครงสร้างเดิมที่ไม่เกี่ยวข้อง

3. **การจัดการเวอร์ชันโมดูลและกันแคชค้าง (Module Versioning & Cache Busting)**
   - กำหนดเลขเวอร์ชันไว้ในทุกโมดูล
   - ผูกเลขเวอร์ชันเข้ากับลิงก์ไฟล์ที่ `index.html` หรือตัวโหลดเรียกใช้จริง (เช่น `?v=1.01`) เพื่อป้องกันปัญหาเบราว์เซอร์หรือ Cloudflare จำแคชเวอร์ชันเก่า

4. **การติดตั้งที่รวบรัดจบง่ายในครั้งเดียว (One-Step Install / Setup)**
   - ออกแบบตัวติดตั้ง (Installer / Setup) บน Windows 11, Android และ iOS ให้รวบรัดจบในขั้นตอนเดียว ใช้ค่าเริ่มต้นที่ปลอดภัยและพร้อมใช้งานทันที ไม่ต้องให้ผู้ใช้ตั้งค่าหรือกรอกข้อมูลซับซ้อนหลายขั้น (ยกเว้นจุดที่จำเป็นจริง เช่น เลือกสาขาหรือล็อกอินครั้งแรก)

5. **การนับเวอร์ชันการแก้ไข (Build Versioning)**
   - ทุกครั้งที่มีการแก้ไขงาน ให้บันทึกและเพิ่มเลขเวอร์ชัน (`build# ver *.**`) ขึ้น `+0.01` เฉพาะไฟล์หรือโมดูลที่มีการแก้ไขจริงในรอบนั้น

6. **การทดสอบ การรายงานผล และการจัดเก็บขึ้น GitHub (Testing, Thai Report & GitHub Sync)**
   - สรุปผลการทดสอบและจุดที่ตรวจพบเป็น **ภาษาไทย** ให้ผู้ใช้ตรวจสอบก่อนทุกครั้ง
   - สรุป **สิ่งที่ทำ**, **สิ่งที่ค้างอยู่**, และ **สิ่งที่แก้ไข** ลงในไฟล์ `Project-guide` ทุกครั้งที่จบงาน
   - เพิ่มและอัปเดตงานขึ้น **GitHub** (Commit & Push) ทุกครั้งหลังจบรอบงาน

---

## 3. แผนการพัฒนาและสเปกเกม (Game Blueprint & Roadmap)

### 3.1 สไตล์ภาพและระบบตัวละคร (Art Direction & Character System)
- **ลายเส้นและโทนสี:** สีพาสเทลสดใสเส้นคม (Crisp Pastel Anime/Gacha Chibi) ขอบเส้นคมชัด เงาแบบ Cel-shading ด้วยเทคโนโลยี **Layered Parametric Rigged SVG** (คมชัดทุกหน้าจอ ไฟล์เบา เปลี่ยนสีได้แม่นยำ)
- **รองรับ 3 เพศ (Gender Presets — เปลี่ยนได้ตลอดเวลา):**
  1. **ชาย (Male)**
  2. **หญิง (Female)**
  3. **เพศที่ 3 / อิสระ (Non-Binary / Unisex)**
  *(ปรับค่าเริ่มต้นของโครงหน้า คิ้ว และสัดส่วนเบื้องต้น แต่ผู้เล่นปรับแต่งต่อได้อิสระ)*
- **ระบบปรับร่างอิสระ (Freeform Body Customization — 2-Layer Bone Rig):**
  - แยกชั้นโครงสร้างเป็น **2 ชั้น** เพื่อป้องกันเสื้อผ้าหลุดและแอนิเมชันเพี้ยน:
    - **ชั้นที่ 1 (Proportion Layer):** คุมสัดส่วนจากสไลเดอร์ปรับร่างอิสระ (ความสูง/สัดส่วนชิบิ, ความกว้างลำตัว, ความกว้างไหล่, ช่วงเอว/สะโพก, ขนาดศีรษะ, ความยาวขา) พร้อมปุ่มรีเซ็ตและ Preset สำเร็จรูป
    - **ชั้นที่ 2 (Animation Layer):** คุมการเคลื่อนไหวของข้อต่อ (`ตัว`, `หัว`, `แขนซ้าย-ขวา`, `ขาซ้าย-ขวา`, `ผมเด้ง`, `กระเป๋าแกว่ง`, `การกะพริบตา/สีหน้า`) แยกจากชั้นสัดส่วนโดยเด็ดขาด
  - เสื้อผ้า ทรงผม ถุงเท้า รองเท้า และกระเป๋าผูกติดกับจุดข้อต่อ (Anchor/Pivot) ของชิ้นส่วนนั้นๆ ขยับและยืดตามอัตโนมัติ

### 3.2 ระบบตัวกรองและปุ่มปิดตัวกรอง (Filter & Filter-Off System)
- แถบตัวกรอง (Filter Bar) ในทุกหมวดไอเทม: กรองตามเพศ/สไตล์ (`ชาย` | `หญิง` | `เพศที่ 3 / ยูนิเซ็กซ์`)
- ปุ่มปิดตัวกรอง (`Filter OFF` / แสดงทั้งหมด): กดปุ่มเดียวเพื่อแสดงไอเทมทุกชิ้นในหมวดนั้น แต่งข้ามเพศและผสมสไตล์ได้อิสระ 100%

### 3.3 ระบบสีและภาษา (Colors & Bilingual TH/EN)
- **สีผิว:** 16 เฉดมาตรฐาน (ไล่ตั้งแต่ผิวขาวจัดถึงผิวดำเข้ม) + แถบปรับเฉดละเอียด
- **สีผม & สีตา:** จานสีพาสเทล/สดใส + ช่องเลือกสีอิสระ (Color Picker)
- **ภาษา:** ปุ่มสลับ `TH / EN` มุมบนหน้าจอ เปลี่ยนเมนู ปุ่ม ตัวกรอง สไลเดอร์ และชื่อไอเทมได้ทันที (แยกไฟล์ภาษาใน `modules/i18n/`)

### 3.4 สเปกจำนวนไอเทม พื้นหลัง และแอนิเมชัน (Zero-Duplicate 100%)
| หมวดหมู่ | จำนวนเป้าหมาย | หมายเหตุ |
| :--- | :---: | :--- |
| **เพศ (Gender Base)** | **3 แบบ** | ชาย / หญิง / เพศที่ 3-อิสระ |
| **สีผิว (Skin Tones)** | **16 เฉดสี** | ขาวจัด → ผิวดำเข้ม (+ ปรับเฉดละเอียด) |
| **ดวงตา (Eyes)** | **36 แบบ** | มากกว่า 30 แบบ + เปลี่ยนสีตาได้ |
| **ทรงผม (Hairstyles)** | **50 แบบ** | ไม่ซ้ำกัน + เปลี่ยนสีผมได้ |
| **เสื้อ (Tops)** | **50 แบบ** | จับคู่กางเกง/กระโปรง = **2,250 คู่แมตช์** (เกินขั้นต่ำ 2,000 รูปแบบ) |
| **กางเกง / กระโปรง (Bottoms)** | **45 แบบ** | รวมเสื้อ 50 × ล่าง 45 = **2,250 รูปแบบแมตช์** |
| **ถุงเท้า (Socks)** | **20 แบบ** | ข้อสั้น ข้อยาว เหนือเข่า ลายทาง ลูกไม้ ปลอกขาอุ่น ฯลฯ |
| **รองเท้า (Shoes)** | **25 แบบ** | ผ้าใบ นักเรียน บูท ส้นเตี้ย แตะ ลายสัตว์ ฯลฯ |
| **กระเป๋า (Bags)** | **20 แบบ** | เป้ สะพายข้าง ถือ นักเรียน รูปสัตว์/ดาว/หัวใจ ฯลฯ |
| **พื้นหลัง (Backgrounds)** | **20 แบบ + โปร่งใส** | แนวกาชา/น่ารัก, เวที/สายเต้น, แฟนตาซี + Transparent PNG |
| **ท่าทางพื้นฐาน (Basic Poses/Animations)** | **20 แบบ** | ยืนหายใจ, โบกมือ, กระโดด, มินิฮาร์ท, เขิน, หัวเราะ ฯลฯ |
| **ท่าเต้น (Dance Animations)** | **30 แบบ** | ไอดอล/K-Pop, น่ารัก/ชิบิ, สตรีท/ฮิปฮอป, ปาร์ตี้/คลาสสิก (รวม 50+ ท่า) |

- **ตัวควบคุมแอนิเมชัน:** ปุ่ม Play / Pause (หยุดค้างท่ากลางอากาศเพื่อถ่ายรูป PNG ได้), ปรับความเร็ว `0.5x / 1x / 1.5x`, เปิด/ปิดเอฟเฟกต์ประกอบฉาก (ประกายดาว, โน้ตดนตรี, หัวใจ)
- **การันตีไม่ซ้ำกัน 100%:** ทุกชิ้นมี `id`, `category`, ชื่อเฉพาะ และสคริปต์ตรวจสอบอัตโนมัติ (Uniqueness Validator) เช็กข้อมูล SVG ไม่ให้ซ้ำกัน

### 3.5 โครงสร้างโมดูล (Modular Architecture & Lazy Loading)
```text
game-project/
├── project-guide.md              # เอกสารนำทางและกฎเหล็ก (กฎข้อ 1 & 5)
├── index.html                    # เปลือก Web App + PWA + ลิงก์ ?v=x.xx (กฎข้อ 3 & 4)
├── manifest.webmanifest          # ตั้งค่าติดตั้ง One-Step (Win 11 / Android / iOS)
├── sw.js                         # Service Worker สำหรับ PWA + อัปเดตแคชตามเวอร์ชัน
├── core/
│   ├── version-manifest.js       # ทะเบียนเลข build# ver ของทุกโมดูล (?v=x.xx)
│   ├── module-loader.js          # โหลดโมดูลแบบ Lazy Load ตามหมวดที่กด (กฎข้อ 2)
│   ├── chibi-rig.js              # ระบบโครงร่างชิบิ 3 เพศ + 2-Layer Bone Rig
│   ├── app-state.js              # สถานะชุด, สี, ตัวกรอง, Undo/Redo, Save Slots
│   └── export-png.js             # บันทึกรูปตัวละครชิบิคมชัดเป็น PNG
└── modules/                      # โหลดเฉพาะเมื่อกดใช้งาน
    ├── i18n/                     # ภาษา ไทย / English
    ├── body-skin/                # โครงร่าง 3 เพศ + 16 สีผิว + ปรับร่างอิสระ
    ├── eyes/                     # ดวงตา 36 แบบ
    ├── hair/                     # ทรงผม 50 แบบ
    ├── tops/                     # เสื้อ 50 แบบ
    ├── bottoms/                  # กางเกง/กระโปรง 45 แบบ
    ├── socks/                    # ถุงเท้า 20 แบบ
    ├── shoes/                    # รองเท้า 25 แบบ
    ├── bags/                     # กระเป๋า 20 แบบ
    ├── backgrounds/              # พื้นหลัง 20 แบบ + โปร่งใส
    ├── animations-basic/         # ท่าทางพื้นฐาน 20 แบบ
    ├── animations-dance/         # ท่าเต้น 30 แบบ
    ├── monetization/             # จุดเชื่อม Rewarded Ads / ไอเทม VIP
    └── pwa-install/              # ปุ่มติดตั้ง One-Step (Windows 11 / Android / iOS)
```

### 3.6 แนวทางทำเงิน (Monetization)
- **เล่นฟรี 75–80%** เพื่อให้เด็ก 7–15 ปีแต่งตัวได้สนุกเต็มที่ทันที
- **ไอเทมพิเศษ / ท่าเต้นพิเศษ / เวทีคอนเสิร์ต (20–25%)** ปลดล็อกด้วย **Rewarded Ads Slot** (รองรับการเชื่อม Poki, CrazyGames หรือ Google H5 Games Ads) หรือแพ็กเกจปลดล็อกทั้งหมด
- **Export PNG** บันทึกรูปพร้อมลายน้ำชื่อเกมเล็กๆ มุมล่างเพื่อช่วยโปรโมตแบบปากต่อปาก

### 3.7 แผนพัฒนา 4 เฟส (Roadmap)
1. **เฟส 1 — โครงสร้างหลัก + MVP ให้ตรวจลายเส้นและระบบ:**
   - วางระบบ Modular + Cache Busting (`?v=1.00`) + PWA One-Step Install + สลับภาษา TH/EN
   - สร้างตัวละครชิบิ 3 เพศ + 16 สีผิว + สไลเดอร์ปรับร่างอิสระ + โครงข้อต่อแอนิเมชัน 2 ชั้น + ตัวกรอง/ปุ่มปิดกรอง
   - ใส่ตัวอย่างไอเทมทุกหมวดอย่างละ 4–5 ชิ้น + พื้นหลังตัวอย่าง 3 แบบ + ท่าทางพื้นฐาน 3 ท่า + ท่าเต้น 3 ท่า
   - *จุดพัก:* ให้ผู้ใช้ทดลองเล่นและตรวจลายเส้นพาสเทลเส้นคม การปรับร่าง และความลื่นของแอนิเมชันก่อนผลิตครบจำนวน
2. **เฟส 2 — ผลิตไอเทมแต่งตัวครบสเปก (Zero-Duplicate):**
   - เติมดวงตาครบ 36 แบบ, ทรงผม 50 แบบ, เสื้อ 50 แบบ × กางเกง/กระโปรง 45 แบบ (2,250+ คู่แมตช์), ถุงเท้า 20 แบบ, รองเท้า 25 แบบ, กระเป๋า 20 แบบ + รันตัวเช็กไม่ซ้ำ 100%
3. **เฟส 3 — ผลิตพื้นหลังครบ 20 แบบ + แอนิเมชันครบ 50 ท่า + ลูกเล่นเสริม:**
   - เติมพื้นหลังครบ 20 แบบ (+ โปร่งใส), ท่าทางพื้นฐาน 20 แบบ, ท่าเต้น 30 แบบ, ปุ่ม Play/Pause/Speed/Freeze ถ่ายรูป, Randomize, Undo, Save Slots, Export PNG และจุดปลดล็อก Rewarded Ads
4. **เฟส 4 — ทดสอบทุกหน้าจอ & One-Step Install + ปิดงาน:** *(เสร็จแล้วใน `build# ver 1.10` / `ver 1.06`)*
   - ยกเครื่องพื้นหลัง 20 ฉากลายเส้นหมึกดำ `#1B1720`, เพิ่ม `visibilitychange` + ลด DOM style mutations ใน `core/chibi-rig.js` เพื่อ 60fps ประหยัดแบตเตอรี่, ปรับ `manifest.webmanifest` (`id`/`start_url` canonical) และ `sw.js` แบบ **network-first สำหรับ HTML + cache-first สำหรับ `?v=x.xx`**, อัปเกรดและรัน `tools/validate-project.ps1` (`1.03`) ผ่าน 0 errors / 0 duplicates / 0 XML errors

### 3.8 แผนยกเครื่องลายเส้นมือวาดคมชัด (Hand-Drawn Black Ink Overhaul — รอบ A ถึง D)
- **สีเส้นหมึกหลัก (Outline Color):** **สีหมึกดำคม `#1B1720`** (เปลี่ยนทั้งระบบผ่าน `OUTLINE` และ `{outline}` เพื่อให้ทุกชิ้นคมเข้มชัดเจนสไตล์มือวาด)
- **ความคมชัดระดับสูง:** เปิด `shape-rendering="geometricPrecision"` ทั้งบนหน้าเวที `#chibiStage` และตอนส่งออก PNG พร้อมอัปเกรด **Export PNG เป็น Ultra-HD `1600×2000`**
- **ลิขสิทธิ์:** ใช้ภาพอ้างอิงของผู้ใช้เป็นแรงบันดาลใจด้านสัดส่วนและน้ำหนักเส้นเท่านั้น วาดโครงสร้างใหม่ทั้งหมดเป็นงาน **Original Art 100%** เพื่อนำไปทำเงินเชิงพาณิชย์ได้อย่างปลอดภัย
- **4 รอบการดำเนินงาน (คงเมนู/UI/ตัวแปร/ID เดิม 100%):**
  1. **รอบ A — โครงตัวละครฐาน + เส้นหมึกดำ + Export HD + Preset 3 ระดับ:** *(เสร็จแล้วใน `build# ver 1.07`)* รีวาด `core/chibi-rig.js` (`1.01`) เป็นหน้าแก้มป่องนุ่ม (Mochi Cheek), เส้นหนา-บางแบบ G-Pen, เงาใต้คาง/หน้าผาก 2 ชั้น, ขีดแก้ม `///`, หูเส้นหยัก, แขนมือไร้รอยต่อ, ขาปลายเรียว + อัปเกรด `core/export-png.js` (`1.01`) เป็น `1600×2000` + ปรับ Preset 3 ระดับใน `modules/body-skin/index.js` (`1.01`: จิ๋ว `1:1.6`, กลาง `1:2.0`, โปร่ง `1:2.5`)
  2. **รอบ B — รีวาดดวงตา 36 แบบ + ทรงผม 50 ทรง:** *(เสร็จแล้วใน `build# ver 1.08`)* รีวาด `modules/eyes/index.js` (`1.02`) เป็นตาขาวเปิดข้าง + เงาเปลือกตาบน `#DDE0F0` + ขอบตาล่างเรียว (`1.7px`) + ขนตาบนแบบพู่กันปลายเรียว (`fill="{outline}"`) พร้อมเส้นชั้นตาและแววตา 3 ชั้น และรีวาด `modules/hair/index.js` (`1.02`) เพิ่มไฮไลต์แฉกอนิเมะ `CROWN_SHINE` + เส้นซอยผมด้านในละเอียด (`1.45–1.7px`) ครบ 18 ทรงหลัง + 10 ทรงหน้า + 17 เครื่องประดับผม (คง ID/ชื่อ TH-EN/เพศเดิมครบ 100%)
  3. **รอบ C — รีวาดเสื้อผ้า 95 ชิ้น + เครื่องประดับ 65 ชิ้น + เพิ่มเอฟเฟกต์ 5 แบบ:** *(เสร็จแล้วใน `build# ver 1.09`)* รีวาด `tops` (`1.02`, 50 ชิ้น), `bottoms` (`1.02`, 45 ชิ้น), `socks` (`1.02`, 20 ชิ้น), `shoes` (`1.02`, 25 ชิ้น), `bags` (`1.02`, 20 ชิ้น) เพิ่มเงา Cel 2 ชั้น, เส้นรอยพับผ้า/ตะเข็บ/ขอบลูกไม้, ไฮไลต์เงาวาวรองเท้าและกระเป๋า (แทนที่เส้น `#4A3759` เดิมทั้งหมดเป็น `#1B1720`) พร้อมสร้างโมดูลเอฟเฟกต์แยกอิสระ `modules/fx/index.js` (`1.00`) เพิ่มเอฟเฟกต์ใหม่ **5 แบบ** (รวม **6 แบบ**: คลาสสิก, ซากุระปลิว, ฟองสบู่พาสเทล, คอนเฟตตีปาร์ตี้, หิมะคริสตัล, วงเวทออร่าดาว) เลือกเปลี่ยนได้ทันทีจากแถบควบคุมแอนิเมชันและรองรับสลับภาษา TH/EN
  4. **รอบ D — ยกระดับความคมชัดพื้นหลัง 20 ฉาก + ปิดเฟส 4:** *(เสร็จแล้วใน `build# ver 1.10` / `ver 1.06`)* รีวาด `modules/backgrounds/index.js` (`1.02`) ครบ 20 ฉาก (คง `bg_04_transparent` + unique gradient IDs `bgRoom`/`bgStage`/`bgSakura`) เปลี่ยนเส้นขอบ `#4A3759` เป็นหมึกดำ `#1B1720` ทั้งหมด (`0` รายการตกค้าง) พร้อมเติมรายละเอียดลายเส้นมือวาดประกอบฉากครบทุกฉาก + ปรับ `core/chibi-rig.js` (`1.03` เพิ่ม `visibilitychange`), `manifest.webmanifest` (`1.01`), `sw.js` (`1.06` network-first HTML), และอัปเกรด `tools/validate-project.ps1`/`mjs` (`1.03`) ผ่านครบทุกเกณฑ์เฟส 4

---

## 4. ทะเบียนเวอร์ชันไฟล์และโมดูล (Module & File Build Registry)

| ไฟล์ / โมดูล | หน้าที่ | เวอร์ชันปัจจุบัน | หมายเหตุ |
| :--- | :--- | :--- | :--- |
| `project-guide.md` | เอกสารนำทางโปรเจกต์ กฎเหล็ก และ Blueprint เกม RuRi Dress Up | `build# ver 1.11` | **เตรียมส่ง Poki:** แก้ชื่อ IP-safe, ภาษาอัตโนมัติ, เสียง Web Audio, Poki SDK v2 |
| `index.html` | เปลือก Web App / PWA + `#btnSfxToggle` + `#fxStyleSelect` + ลิงก์ `?v=1.07` | `build# ver 1.07` | เพิ่มปุ่มเปิด-ปิดเสียง `#btnSfxToggle`, อัปเดต `#buildBadge` & `?v=1.07` |
| `styles/main.css` | สไตล์ Crisp Pastel Anime/Gacha UI (Responsive) | `build# ver 1.02` | ไม่ได้แก้ไขในรอบนี้ |
| `assets/icon.svg` | ไอคอนแอป RuRi Dress Up (SVG) | `build# ver 1.00` | ไม่ได้แก้ไขในรอบนี้ |
| `manifest.webmanifest` | ตั้งค่าติดตั้ง One-Step PWA (Win 11 / Android / iOS) | `build# ver 1.01` | ไม่ได้แก้ไขในรอบนี้ |
| `sw.js` | Service Worker แคชตามเวอร์ชัน `ruri-dress-up-v1.07` | `build# ver 1.07` | อัปเดต `CACHE_NAME` และ URL ของไฟล์ที่แก้ในรอบเตรียมส่ง Poki |
| `core/version-manifest.js` | ทะเบียนเลขเวอร์ชันกลางสำหรับ `?v=x.xx` | `build# ver 1.07` | ปรับ `APP_VERSION = '1.07'`, `tops: '1.03'`, `i18n: '1.02'`, `monetization: '1.01'`, เพิ่ม `sfx`/`poki-sdk` `'1.00'` |
| `core/module-loader.js` | ตัวโหลดโมดูล Lazy Loading + Cache Busting | `build# ver 1.07` | อัปเดต import `./version-manifest.js?v=1.07` |
| `core/app-state.js` | จัดการ State, Undo Stack, `localStorage` | `build# ver 1.02` | เพิ่ม `detectDefaultLang()` (TH/EN ตามเบราว์เซอร์) และ `sfxEnabled: true` |
| `core/chibi-rig.js` | 2-Layer Bone Rig SVG + ลายเส้นมือวาดหมึกดำ `#1B1720` + FX 6 แบบ | `build# ver 1.03` | ไม่ได้แก้ไขในรอบนี้ |
| `core/export-png.js` | ส่งออก PNG **Ultra-HD 1600×2000** พร้อมลายน้ำหมึกดำ `#1B1720` | `build# ver 1.01` | ไม่ได้แก้ไขในรอบนี้ |
| `core/app.js` | ตัวควบคุมแอปหลัก, UI, Filter, Randomize, i18n, Save Slots, VIP, FX, SFX, Poki | `build# ver 1.07` | เชื่อม `sfx`, `poki-sdk` lifecycle, ซ่อน `#btnInstall` ใน Poki iframe |
| `modules/i18n/index.js` | คำแปลภาษา ไทย / English | `build# ver 1.02` | เพิ่มคีย์ `sfxOn` / `sfxOff` ทั้ง TH และ EN |
| `modules/body-skin/index.js` | 3 เพศ, **16 สีผิว (ขาว→ดำ)**, Preset 3 ระดับ (1:1.6 / 1:2.0 / 1:2.5) | `build# ver 1.01` | ไม่ได้แก้ไขในรอบนี้ |
| `modules/eyes/index.js` | ดวงตามือวาดหมึกดำครบสเปก (**36 แบบไม่ซ้ำ**) | `build# ver 1.02` | ไม่ได้แก้ไขในรอบนี้ |
| `modules/hair/index.js` | ทรงผมมือวาดหมึกดำครบสเปก (**50 ทรงไม่ซ้ำ**, front+back) | `build# ver 1.02` | ไม่ได้แก้ไขในรอบนี้ |
| `modules/tops/index.js` | เสื้อมือวาดหมึกดำครบสเปก (**50 แบบไม่ซ้ำ**) | `build# ver 1.03` | แก้ชื่อ `top_29` เป็น `สเวตเตอร์หมีน้อยครีม` (ปลอดคำลิขสิทธิ์ตามกฎ Poki) |
| `modules/bottoms/index.js` | กางเกง/กระโปรงมือวาดหมึกดำ (**45 แบบไม่ซ้ำ**) | `build# ver 1.02` | **รอบ C:** เงาขอบเอว Cel 2 ชั้น, รอยพับเข่า/จีบ, ตะเข็บเดินเส้น (**2,250 คู่แมตช์**) |
| `modules/socks/index.js` | ถุงเท้ามือวาดหมึกดำ (**20 แบบไม่ซ้ำ**) | `build# ver 1.02` | **รอบ C:** ขอบจั๊ม, เงาข้อเท้า Cel 2 ชั้น, รอยย่นผ้ามือวาด |
| `modules/shoes/index.js` | รองเท้ามือวาดหมึกดำ (**25 แบบไม่ซ้ำ**) | `build# ver 1.02` | **รอบ C:** ไฮไลต์เงาวาวหัวรองเท้า, เงาพื้น Cel 2 ชั้น, เส้นเย็บขอบพื้น |
| `modules/bags/index.js` | กระเป๋ามือวาดหมึกดำ (**20 แบบไม่ซ้ำ**) | `build# ver 1.02` | **รอบ C:** เงาก้นกระเป๋า/ฝากระเป๋า, ไฮไลต์เงาวาว, เส้นเย็บตะเข็บ |
| `modules/fx/index.js` | เอฟเฟกต์ประกอบฉากมือวาด (**6 แบบไม่ซ้ำ**) | `build# ver 1.00` | **สร้างใหม่:** คลาสสิก + ซากุระ, ฟองสบู่, คอนเฟตตี, หิมะคริสตัล, วงเวทออร่าดาว |
| `modules/backgrounds/index.js` | พื้นหลังมือวาดหมึกดำ (**20 ฉาก + 1 โปร่งใส = 21 รายการ**) | `build# ver 1.02` | **รอบ D:** เปลี่ยนเส้นขอบ `#1B1720` ทั้งหมด + เติมดีเทลมือวาด 20 ฉาก |
| `modules/animations-basic/index.js` | ท่าทางพื้นฐานครบสเปก (**20 ท่าไม่ซ้ำ**) | `build# ver 1.01` | คง `basic_idle`–`basic_peace`, สูตร `sample(t)` ต่างกัน 100% |
| `modules/animations-dance/index.js` | ท่าเต้นครบสเปก (**30 ท่าไม่ซ้ำ**) | `build# ver 1.01` | คง `dance_kpop`–`dance_disco`, รวมแอนิเมชัน 50 ท่า |
| `modules/save-slots/index.js` | ระบบบันทึกชุดโปรดลงเครื่อง 6 ช่อง (`localStorage`) | `build# ver 1.00` | สร้างใหม่ (เฟส 3 — Lazy Loaded) |
| `modules/monetization/index.js` | ระบบ VIP Unlock (~17.7%) & Rewarded Ads Hook + 3s Fallback | `build# ver 1.01` | เพิ่ม optional `onAdStart`/`onAdEnd` สำหรับหยุด-เริ่ม Poki & ปิด-เปิดเสียง |
| `modules/sfx/index.js` | เสียงเอฟเฟกต์ Web Audio API ในตัว (0 KB ภายนอก) | `build# ver 1.00` | **สร้างใหม่:** `pop`/`sparkle`/`random`/`shutter`/`undo`/`save` + `setMuted` |
| `modules/poki-sdk/index.js` | ตัวหุ้ม Poki SDK v2 Lifecycle (safe no-op นอก Poki) | `build# ver 1.00` | **สร้างใหม่:** `init`/`gameLoadingFinished`/`gameplayStart`/`Stop`/`commercialBreak` |
| `modules/pwa-install/index.js` | ตัวติดตั้ง One-Step PWA (Win 11 / Android / iOS) | `build# ver 1.00` | ไม่ได้แก้ไขในเฟส 3 |
| `tools/validate-project.mjs` | สคริปต์ตรวจเวอร์ชัน, จำนวน, Gradient & Zero-Duplicate (Node.js) | `build# ver 1.03` | อัปเกรดเกณฑ์เฟส 4 (`fx >= 6`, `#4A3759`, `manifest.webmanifest`) |
| `tools/validate-project.ps1` | สคริปต์ตรวจเวอร์ชัน, Cache Busting, PWA, 60fps & Zero-Duplicate (PowerShell) | `build# ver 1.03` | เพิ่มตรวจ `fx`, `#4A3759`, PWA, `sw.js`, Ultra-HD & `visibilitychange` |

---

## 5. สิ่งที่ทำแล้ว (Completed)

- สร้างโฟลเดอร์โปรเจกต์ `C:\Users\peera\.gemini\antigravity\scratch\game-project`
- สร้างไฟล์ `project-guide.md` (`build# ver 1.00` → `1.02`) พร้อมกฎเหล็กทั้ง 6 ข้อ และ Blueprint 4 เฟส
- **ติดตั้ง Git for Windows** (`git version 2.56.1.windows.2`) ผ่าน `winget` และสร้าง **GitHub Repository** `https://github.com/peeravit980/ruri-dress-up` พร้อม `git init -b main` และผูก remote `origin`
- **พัฒนา RuRi Dress Up เฟส 1 (MVP) ครบตามโครงสร้าง Modular (`build# ver 1.00`):**
  - เปลือก Web App / PWA (`index.html`, `styles/main.css`, `assets/icon.svg`, `manifest.webmanifest`, `sw.js`, `.gitignore`)
  - ระบบแกนกลาง (`core/`: `version-manifest.js`, `module-loader.js`, `app-state.js`, `chibi-rig.js`, `export-png.js`, `app.js`)
  - **2-Layer Bone Rig SVG** แยกสัดส่วนกับแอนิเมชัน 60fps + Back Hair sync ตามศีรษะ + กะพริบตาอัตโนมัติ + เอฟเฟกต์อนุภาค (ดาว/หัวใจ/โน้ต)
  - รองรับ **3 เพศ** (หญิง / ชาย / เพศที่ 3-อิสระ), **16 สีผิวครบ** (ขาวหิมะ → ดำสนิทเงา), สไลเดอร์ปรับร่างอิสระ 6 แกน + Preset 4 แบบ, แถบตัวกรอง + ปุ่มปิดกรอง (`Filter OFF`), สลับภาษา **TH / EN** ทันที, ปุ่ม Play/Pause/Speed/FX, Undo, Randomize, Export PNG 800×1000 พร้อมลายน้ำ
  - สร้างโมดูลตัวอย่างเฟส 1 ครบ 13 โมดูล พร้อม Lazy Loading และ `?v=1.00` กันแคชค้าง
  - สร้างและรันตัวตรวจสอบอัตโนมัติ (`tools/validate-project.ps1`) ผ่าน 0 errors, 0 duplicates
- **เปิดออนไลน์จริงผ่าน GitHub Pages:** https://peeravit980.github.io/ruri-dress-up/ (`https_enforced: true`, branch `main` root `/`) พร้อมใช้งาน HTTPS และ PWA One-Step Install บน Windows 11, Android, iOS
- **พัฒนา RuRi Dress Up เฟส 2 สำเร็จครบสเปก (Zero-Duplicate 100%, รวม 246 ชิ้นไม่ซ้ำ):**
  - ดวงตา **36 แบบ**, ทรงผม **50 ทรง**, เสื้อ **50 แบบ** × กางเกง/กระโปรง **45 แบบ** = **2,250 คู่แมตช์** (เกินขั้นต่ำ 2,000 รูปแบบ), ถุงเท้า **20 แบบ**, รองเท้า **25 แบบ**, กระเป๋า **20 แบบ**
  - คง ID และลายเส้นเดิมของเฟส 1 ทั้งหมดไว้เพื่อไม่ให้เซฟผู้เล่นเดิมเสีย กระจายไอเทมครบ 3 เพศทุกหมวด (`female`, `male`, `nonbinary`) และปลอด `<linearGradient>`/`<radialGradient>` ในการ์ดพรีวิว
  - อัปเกรดและรัน `tools/validate-project.ps1` (`build# ver 1.01`) ผ่าน **0 errors, 0 duplicates** พร้อมตรวจขอบเขตพิกัด SVG และความสอดคล้องของ `?v=x.xx` ทุกไฟล์
- **พัฒนา RuRi Dress Up เฟส 3 สำเร็จครบสเปก (รวมคอนเทนต์ทั้งเกม 317 ชิ้นไม่ซ้ำ):**
  - พื้นหลังครบ **20 ฉาก + 1 โปร่งใส = 21 รายการ** (คง `bg_01`–`bg_04_transparent`, ปลอด gradient ID ชนกัน)
  - แอนิเมชันครบ **50 ท่าไม่ซ้ำ** (`animations-basic` **20 ท่า** + `animations-dance` **30 ท่า**) สูตร `sample(t)` ต่างกัน 100% ทำงานกับ `core/chibi-rig.js` เดิมโดยไม่ต้องแก้ไข
  - เพิ่มโมดูลอิสระ `modules/save-slots/index.js` (`1.00` — บันทึกชุดโปรด 6 ช่องลง `localStorage`) และ `modules/monetization/index.js` (`1.00` — ไอเทม VIP **56 ชิ้น ≈ 17.7%**, เล่นฟรีทันที **≈ 82.3%**, รองรับ SDK Poki / CrazyGames / Google H5 Ads + Modal จำลอง 3 วินาที)
  - อัปเกรดและรัน `tools/validate-project.ps1` (`build# ver 1.02`) ผ่าน **0 errors, 0 duplicates** พร้อมตรวจสอบ VIP IDs และคีย์ภาษา TH/EN ครบ 100%
- **ยกเครื่องลายเส้นมือวาดหมึกดำคมชัด — รอบ A (`build# ver 1.07`):**
  - บันทึกแผนยกเครื่องลายเส้นมือวาด 4 รอบ (A → B → C → D) และนโยบายงานต้นฉบับ 100% ลงในหัวข้อ **3.8**
  - เปลี่ยนเส้นหมึกหลักเป็น **สีดำคม `#1B1720`** (มีผลกับไอเทมทั้ง 246 ชิ้นทันทีผ่าน `{outline}`), เปิด `shape-rendering="geometricPrecision"` ทั้งบนเวทีและ Export PNG
  - รีวาดโครงตัวละครฐานแบบมือวาดต้นฉบับใน `core/chibi-rig.js` (`1.01`): หน้าแก้มป่องนุ่ม, เส้นหนา-บางแบบ G-Pen, ขีดแก้ม `///`, หูเส้นหยัก, เงาใต้คาง/หน้าผาก 2 ชั้น, แขนและมือไร้รอยต่อ, ขาปลายเรียว (คง Anchor/Pivot 2-Layer Bone Rig และ API เดิม 100%)
  - อัปเกรด `core/export-png.js` (`1.01`) เป็น **Ultra-HD `1600×2000`** พร้อมลายน้ำหมึกดำ `#1B1720`
  - ปรับ `BODY_PRESETS` ใน `modules/body-skin/index.js` (`1.01`) เป็นสัดส่วนชิบิ 3 ระดับ (จิ๋ว `1:1.6`, กลาง `1:2.0`, โปร่ง `1:2.5` + อวบน่ารัก) โดยคง ID เดิมทั้งหมด
- **ยกเครื่องลายเส้นมือวาดหมึกดำคมชัด — รอบ B (`build# ver 1.08`):**
  - รีวาดดวงตาครบทั้ง **36 แบบ** (`modules/eyes/index.js` `1.02`): ตาขาวเปิดข้างสไตล์มือวาด + เงาเปลือกตาบน `#DDE0F0` + ขอบตาล่างเส้นบาง `1.7px` + ขนตาบนแบบพู่กันหนา-เรียวปลาย (`fill="{outline}"`) พร้อมเส้นชั้นตาคู่ และม่านตาเงา 3 ชั้น (คง ID, ชื่อ TH/EN, เพศ และลูกเล่นดวงตาเดิมครบ 36 แบบ ปลอด gradient)
  - รีวาดทรงผมครบทั้ง **50 ทรง** (`modules/hair/index.js` `1.02`): เพิ่มไฮไลต์มงกุฎผมแฉกอนิเมะ (`CROWN_SHINE`) + เส้นซอยช่อผมด้านในละเอียด (`1.45–1.7px`) บนโครงผมหลัง 18 แบบ, ผมหน้า 10 แบบ, เครื่องประดับผม 17 แบบ และทรง inline `hair_01`–`hair_05` (คง ID, ชื่อ TH/EN, เพศ และโครงสร้างไม่ซ้ำกัน 100% ปลอด gradient)
  - อัปเดต Cache Busting เป็น `?v=1.04` (`sw.js`, `index.html`, `version-manifest.js`, `module-loader.js`, `app.js`) และตรวจผ่านทั้ง `tools/validate-project.ps1` + XML/Token/Key Reference QA (**0 errors, 0 duplicates, 0 XML errors, 0 missing refs**)
- **ยกเครื่องลายเส้นมือวาดหมึกดำคมชัด — รอบ C + เอฟเฟกต์ใหม่ 5 แบบ (`build# ver 1.09`):**
  - รีวาดเสื้อผ้าและเครื่องประดับครบทั้ง **160 ชิ้น** (`tops` 50, `bottoms` 45, `socks` 20, `shoes` 25, `bags` 20 → ทุกไฟล์ `v1.02`): เพิ่มเงา Cel 2 ชั้น (`rgba(27,23,32,...)`), รอยพับผ้า/ข้อเท้า/เข่า, ตะเข็บเดินเส้น, ไฮไลต์เงาวาวรองเท้าและกระเป๋า พร้อมเปลี่ยนเส้นขอบ `#4A3759` ที่เหลือทั้งหมดเป็น `{outline}` (`#1B1720`) คง ID/ชื่อ TH-EN/เพศเดิมครบ 100% ปลอด gradient
  - สร้างโมดูลแยกอิสระ `modules/fx/index.js` (`1.00`) เพิ่มเอฟเฟกต์ใหม่ **5 แบบ** (รวม **6 แบบ**): ✨ ประกายคลาสสิก (`fx_classic`), 🌸 กลีบซากุระปลิว (`fx_sakura`), 🫧 ฟองสบู่พาสเทล (`fx_bubbles`), 🎉 คอนเฟตตีปาร์ตี้ (`fx_confetti`), ❄️ หิมะคริสตัล (`fx_snow`), 🌙 วงเวทออร่าดาว (`fx_magic` — มีวงเวทหมุนด้านหลังตัวละครใน `layerFxBack`)
  - เชื่อม `setFxPreset()` ใน `core/chibi-rig.js` (`1.02`), `animation.fxId` ใน `core/app-state.js` (`1.01`), และตัวเลือก `#fxStyleSelect` ข้างปุ่ม FX (รองรับเปลี่ยนภาษา TH/EN ทันที และเปิด FX อัตโนมัติเมื่อเลือกสไตล์)
  - อัปเดต Cache Busting เป็น `?v=1.05` และตรวจผ่านทั้ง `tools/validate-project.ps1` + Deep XML/FX QA (**0 errors, 0 duplicates, 0 XML errors, 0 gradients**)
- **ยกเครื่องลายเส้นมือวาดหมึกดำ — รอบ D + ปิดเฟส 4 (`build# ver 1.10` / `ver 1.06`):**
  - รีวาดพื้นหลังครบทั้ง **20 ฉาก** (`modules/backgrounds/index.js` `1.02`, คง `bg_04_transparent` + unique gradient IDs `bgRoom`/`bgStage`/`bgSakura`) ด้วยลายเส้นหมึกดำ `#1B1720` ทั้งหมด (`0` เส้น `#4A3759` ตกค้าง) และเติมรายละเอียดมือวาดประกอบฉากไม่บังตัวละคร
  - เพิ่มประสิทธิภาพ **60fps & แบตเตอรี่** ใน `core/chibi-rig.js` (`1.03`): หยุดนับเฟรมเมื่อแท็บถูกซ่อน (`visibilitychange`) และลดการเขียน `style.display` ซ้ำทุกเฟรม
  - ปรับ **PWA One-Step Install & Cache Strategy**: เพิ่ม `"id": "./"` และ `"start_url": "./index.html"` ใน `manifest.webmanifest` (`1.01`) และเปลี่ยน `sw.js` (`1.06`) เป็น **network-first สำหรับ HTML navigation** + cache-first สำหรับไฟล์ที่มี `?v=x.xx`
  - อัปเกรด `tools/validate-project.ps1` และ `tools/validate-project.mjs` (`1.03`) เป็นเกณฑ์ **เฟส 4** และตรวจผ่าน **0 errors, 0 duplicates, 0 XML errors (ครบทั้ง 21 พื้นหลัง), 0 legacy `#4A3759`, 0 missing SW assets**
- **ปรับแก้เตรียมส่ง Poki ครบ 4 ข้อ (`build# ver 1.11` / `ver 1.07`):**
  - **IP-Safe Naming:** เปลี่ยนชื่อ `top_29` ภาษาไทยจาก `สเวตเตอร์หมีพูห์ครีม` → `สเวตเตอร์หมีน้อยครีม` (`modules/tops/index.js` `1.03`) และสแกนทั้ง `modules/` ปลอดคำลิขสิทธิ์ (`0` matches)
  - **Auto-Detect Language (TH/EN):** เพิ่ม `detectDefaultLang()` ใน `core/app-state.js` (`1.02`) ให้เครื่องภาษาไทยเปิดเป็น `TH` และเครื่องต่างประเทศเปิดเป็น `EN` อัตโนมัติ (ยังกดสลับได้ตลอดเวลา)
  - **Zero-External Web Audio SFX:** สร้าง `modules/sfx/index.js` (`1.00`) เสียงตอบสนองน่ารัก 6 แบบ (`pop`, `sparkle`, `random`, `shutter`, `undo`, `save`) น้ำหนัก 0 KB ภายนอก พร้อมปุ่มเปิด-ปิดเสียง `#btnSfxToggle`
  - **Poki SDK v2 Lifecycle Wrapper:** สร้าง `modules/poki-sdk/index.js` (`1.00`) และเพิ่ม `onAdStart`/`onAdEnd` ใน `modules/monetization/index.js` (`1.01`) เชื่อม `init`, `gameLoadingFinished`, `gameplayStart` (หลังแตะครั้งแรก), `gameplayStop` (ขณะสลับแท็บ/เปิดโฆษณา), และซ่อน `#btnInstall` อัตโนมัติเมื่อเปิดใน iframe ของ Poki

---

## 6. สิ่งที่แก้ไข (Changes / Fixes)

- **`project-guide.md` (`build# ver 1.02` → `build# ver 1.03`):**
  - ระบุชื่อเกม `RuRi Dress Up` และลิงก์ GitHub Repo `https://github.com/peeravit980/ruri-dress-up`
  - ลงทะเบียนไฟล์และโมดูลใหม่ทั้งหมด 26 ไฟล์ (`build# ver 1.00`) ในตาราง Build Registry
  - อัปเดตส่วน สิ่งที่ทำแล้ว, สิ่งที่แก้ไข, สิ่งที่ค้างอยู่ และประวัติการแก้ไข
- **`core/app.js` (แก้ไขก่อน Push ครั้งแรก — คง `build# ver 1.00`):**
  - ตรวจพบและแก้ไข bug ใน `EQUIP_MAP`: เปลี่ยน `eyes: 'eye'` เป็น `eyes: 'eyes'` เพื่อให้ตรงกับ `state.equipped.eyes` ใน `core/app-state.js` และ `resolveEquippedAssets`
- **`project-guide.md` (`build# ver 1.03` → `build# ver 1.04`):**
  - เปิดใช้งาน GitHub Pages และเพิ่มลิงก์ **Live Online URL** (`https://peeravit980.github.io/ruri-dress-up/`) ในส่วนที่ 1 พร้อมอัปเดต Build Registry, สิ่งที่ทำแล้ว และประวัติการแก้ไข
- **เฟส 2 (`build# ver 1.00` → `build# ver 1.01` เฉพาะไฟล์ที่แก้ไขจริงตามกฎข้อ 5):**
  - ขยาย 7 โมดูลแต่งตัวเป็น `1.01`: `eyes` (5→36), `hair` (5→50), `tops` (5→50), `bottoms` (5→45), `socks` (4→20), `shoes` (4→25), `bags` (4→20)
  - อัปเดต `core/version-manifest.js`, `core/module-loader.js`, `core/app.js`, `index.html`, และ `sw.js` (`ruri-dress-up-v1.01`) เฉพาะจุดอ้างอิงเวอร์ชันและ Cache Busting `?v=1.01` (คงไฟล์อื่นไว้ที่ `1.00` และไม่แตะเมนู/UI/ตัวแปรเดิม)
  - อัปเกรด `tools/validate-project.ps1` และ `tools/validate-project.mjs` เป็น `1.01` เพื่อตรวจเกณฑ์เฟส 2 (246 ชิ้น, 2,250 คู่แมตช์, zero gradients, import `?v=` consistency, balanced brackets)
  - อัปเดต `project-guide.md` เป็น `build# ver 1.05`
- **เฟส 3 (`+0.01` เฉพาะไฟล์ที่แก้ไขจริงตามกฎข้อ 5):**
  - ขยาย 3 โมดูลเป็น `1.01`: `backgrounds` (4→21), `animations-basic` (4→20), `animations-dance` (4→30)
  - สร้างโมดูลใหม่ 2 โมดูล (`1.00`): `modules/save-slots/index.js` และ `modules/monetization/index.js`
  - ต่อเติม `modules/i18n/index.js` (`1.01`) และ `styles/main.css` (`1.01`) เฉพาะส่วนใหม่โดยคงของเดิมครบถ้วน
  - อัปเดต `index.html` (`1.02`), `core/version-manifest.js` (`1.02`), `core/module-loader.js` (`1.02`), `core/app.js` (`1.02`), `sw.js` (`1.02`) พร้อม Cache Busting `?v=1.02`
  - อัปเกรด `tools/validate-project.ps1` & `tools/validate-project.mjs` (`1.02`) และ **แก้ไข bug regex** `th:`/`en:` เป็น `\bth:`/`\ben:` เพื่อไม่ให้ไปชนกับ `mouth:` ในไฟล์แอนิเมชัน
  - อัปเดต `project-guide.md` เป็น `build# ver 1.06`
- **รอบ A — ลายเส้นมือวาดหมึกดำคมชัด (`+0.01` เฉพาะไฟล์ที่แก้ไขจริงตามกฎข้อ 5):**
  - `core/chibi-rig.js` (`1.00` → `1.01`): เปลี่ยน `OUTLINE` เป็น `#1B1720`, เพิ่ม `geometricPrecision`, รีวาดโครงหน้า/หู/คิ้ว/ปาก/คอ/ลำตัว/แขนมือ/ขาแบบมือวาดพร้อมเงา 2 ชั้น
  - `core/export-png.js` (`1.00` → `1.01`): อัปเกรดเป็น `1600×2000`, `geometricPrecision`, high-quality smoothing และลายน้ำ `#1B1720`
  - `modules/body-skin/index.js` (`1.00` → `1.01`): ปรับชื่อและสัดส่วน `BODY_PRESETS` (1:1.6 / 1:2.0 / 1:2.5)
  - `core/version-manifest.js` (`1.02` → `1.03`), `core/module-loader.js` (`1.02` → `1.03`), `core/app.js` (`1.02` → `1.03`), `index.html` (`1.02` → `1.03`), `sw.js` (`1.02` → `1.03`) อัปเดต Cache Busting `?v=1.03`
  - `project-guide.md` (`1.06` → `1.07`): บันทึกแผน 4 รอบ (หัวข้อ 3.8) และสรุปผลรอบ A
- **รอบ B — ลายเส้นมือวาดดวงตา 36 แบบ & ทรงผม 50 ทรง (`+0.01` เฉพาะไฟล์ที่แก้ไขจริงตามกฎข้อ 5):**
  - `modules/eyes/index.js` (`1.01` → `1.02`): รีวาดดวงตา 36 แบบเป็นขนตาพู่กันปลายเรียว, ตาขาวเปิดข้างพร้อมเงาเปลือกตาบน, ขอบตาล่างเรียว และแววตา 3 ชั้น
  - `modules/hair/index.js` (`1.01` → `1.02`): รีวาดทรงผม 50 ทรง เพิ่มไฮไลต์แฉกอนิเมะ `CROWN_SHINE`, เส้นซอยช่อผมละเอียดด้านใน และอัปเกรดเครื่องประดับผม 17 แบบ
  - `core/version-manifest.js` (`1.03` → `1.04`), `core/module-loader.js` (`1.03` → `1.04`), `core/app.js` (`1.03` → `1.04`), `index.html` (`1.03` → `1.04`), `sw.js` (`1.03` → `1.04`) อัปเดต Cache Busting `?v=1.04` (คงไฟล์ที่ไม่เกี่ยวข้องทั้งหมดไว้ที่เวอร์ชันเดิม)
  - `project-guide.md` (`1.07` → `1.08`): อัปเดตทะเบียนเวอร์ชัน, สรุปผลรอบ B และสถานะงานค้างอยู่
- **รอบ C — ลายเส้นมือวาดเสื้อผ้า & เครื่องประดับ 160 ชิ้น + เพิ่มเอฟเฟกต์ 5 แบบ (`+0.01` เฉพาะไฟล์ที่แก้ไขจริงตามกฎข้อ 5):**
  - `modules/tops/index.js` (`1.01` → `1.02`), `modules/bottoms/index.js` (`1.01` → `1.02`), `modules/socks/index.js` (`1.01` → `1.02`), `modules/shoes/index.js` (`1.01` → `1.02`), `modules/bags/index.js` (`1.01` → `1.02`): เติมเงา Cel 2 ชั้น, รอยพับผ้า, ตะเข็บ และไฮไลต์เงาวาว; แทนที่ `stroke="#4A3759"` เป็น `{outline}` (`0` รายการตกค้าง)
  - สร้างใหม่ `modules/fx/index.js` (`1.00`): เอฟเฟกต์ 6 แบบ (`fx_classic` + 5 แบบใหม่: `fx_sakura`, `fx_bubbles`, `fx_confetti`, `fx_snow`, `fx_magic`)
  - `core/app-state.js` (`1.00` → `1.01`): เพิ่ม `animation.fxId: 'fx_classic'`
  - `core/chibi-rig.js` (`1.01` → `1.02`): เพิ่ม `setFxPreset()` และรองรับแอนิเมชัน `layerFxBack` + `layerFxFront`
  - `index.html` (`1.04` → `1.05`), `styles/main.css` (`1.01` → `1.02`), `core/app.js` (`1.04` → `1.05`), `core/version-manifest.js` (`1.04` → `1.05`), `core/module-loader.js` (`1.04` → `1.05`), `sw.js` (`1.04` → `1.05`): เพิ่ม `#fxStyleSelect`, เชื่อม Lazy Load `modules/fx` และอัปเดต Cache Busting `?v=1.05`
  - `project-guide.md` (`1.08` → `1.09`): อัปเดตทะเบียนเวอร์ชัน, สรุปผลรอบ C + FX 6 แบบ และสถานะงานค้างอยู่
- **รอบ D + เฟส 4 (`+0.01` เฉพาะไฟล์ที่แก้ไขจริงตามกฎข้อ 5):**
  - `modules/backgrounds/index.js` (`1.01` → `1.02`): อัปเกรด 20 ฉากหลังเป็นเส้นหมึกดำ `#1B1720` + เติมรายละเอียดมือวาด (คง `bg_04_transparent`)
  - `core/chibi-rig.js` (`1.02` → `1.03`): เพิ่ม `visibilitychange` และเช็ก `lastFxVisible` ลด DOM style writes
  - `manifest.webmanifest` (`1.00` → `1.01`): เพิ่ม `"id": "./"` และ `"start_url": "./index.html"` canonical
  - `sw.js` (`1.05` → `1.06`): `CACHE_NAME = 'ruri-dress-up-v1.06'` + network-first สำหรับ HTML navigation
  - `index.html` (`1.05` → `1.06`), `core/app.js` (`1.05` → `1.06`), `core/version-manifest.js` (`1.05` → `1.06`), `core/module-loader.js` (`1.05` → `1.06`): อัปเดต Cache Busting `?v=1.06`
  - `tools/validate-project.ps1` (`1.02` → `1.03`), `tools/validate-project.mjs` (`1.02` → `1.03`): เพิ่มเกณฑ์ตรวจเฟส 4 (FX, ink, PWA, SW, Ultra-HD, 60fps)
  - `project-guide.md` (`1.09` → `1.10`): สรุปปิดเฟส 4 + รอบ D ครบทุกหัวข้อ
- **Poki Pre-Submission Polish (`+0.01` เฉพาะไฟล์ที่แก้ไขจริงตามกฎข้อ 5):**
  - `modules/tops/index.js` (`1.02` → `1.03`): เปลี่ยนชื่อ `top_29` เป็น `สเวตเตอร์หมีน้อยครีม`
  - `modules/i18n/index.js` (`1.01` → `1.02`): เพิ่มคีย์ `sfxOn`/`sfxOff`
  - สร้างใหม่ `modules/sfx/index.js` (`1.00`) และ `modules/poki-sdk/index.js` (`1.00`)
  - `modules/monetization/index.js` (`1.00` → `1.01`): เพิ่ม callback `onAdStart`/`onAdEnd`
  - `core/app-state.js` (`1.01` → `1.02`): เพิ่ม `detectDefaultLang()` และ `sfxEnabled: true`
  - `index.html` (`1.06` → `1.07`), `core/app.js` (`1.06` → `1.07`), `core/version-manifest.js` (`1.06` → `1.07`), `core/module-loader.js` (`1.06` → `1.07`), `sw.js` (`1.06` → `1.07`): เพิ่ม `#btnSfxToggle`, เชื่อม `sfx`/`poki-sdk` และอัปเดต `?v=1.07`
  - `project-guide.md` (`1.10` → `1.11`): บันทึกการปรับแก้เตรียมส่ง Poki

---

## 7. สิ่งที่ค้างอยู่ (Pending / Next Steps)

- **งานพัฒนาทั้ง 4 เฟส + ลายเส้นมือวาดครบ 4 รอบ + ปรับแก้เตรียมส่ง Poki เสร็จสมบูรณ์แล้ว (`ver 1.07`)!**
- ผู้ใช้ส่งแบบฟอร์มสมัคร **Poki for Developers** ต่อด้วยลิงก์ https://peeravit980.github.io/ruri-dress-up/ (`ver 1.07`) ได้เลย
- **รายการต่อยอดในอนาคต (เมื่อผ่านการคัดเลือกจาก Poki):**
  - แพ็กไฟล์ `.zip` พร้อมแนบ `<script src="https://game-cdn.poki.com/scripts/v2/poki-sdk.js"></script>` ในหน้า `index.html` ของชุดอัปโหลด Poki โดยตรง (ตัว wrapper `modules/poki-sdk/index.js` เชื่อมไว้พร้อมใช้งานแล้ว)
  - *(หมายเหตุ: เครื่องยังไม่มี `node` จึงรันตัวตรวจสอบอัตโนมัติผ่าน `tools/validate-project.ps1` แทน)*

---

## 8. ประวัติการแก้ไข (Build History)

| วันที่ | ไฟล์ / โมดูล | เวอร์ชัน | รายละเอียดการเปลี่ยนแปลง |
| :--- | :--- | :--- | :--- |
| `2026-12-28` | `project-guide.md` | `build# ver 1.00` | สร้างเอกสารนำทางและบันทึกกฎเหล็กประจำโปรเจกต์เริ่มต้น |
| `2026-12-28` | `project-guide.md` | `build# ver 1.01` | บันทึกแผนการพัฒนาเกมแต่งตัวชิบิ (Blueprint 4 เฟส, ระบบปรับร่างอิสระ, 3 เพศ, ตัวกรอง/ปิดกรอง, TH/EN, พื้นหลัง 20 แบบ, แอนิเมชันพื้นฐาน 20 + ท่าเต้น 30) |
| `2026-12-28` | `project-guide.md` | `build# ver 1.02` | เพิ่มกฎเหล็กข้อ 6 (สรุปผลทดสอบภาษาไทย, สรุปสิ่งที่ทำ/แก้ไข/ค้างอยู่, อัปเดตขึ้น GitHub ทุกครั้ง) และเพิ่มส่วนสิ่งที่แก้ไขและสถานะ GitHub Repository |
| `2026-12-28` | `project-guide.md` + เฟส 1 MVP (26 ไฟล์) | `build# ver 1.03` / `1.00` | ติดตั้ง Git 2.56.1.2, สร้าง GitHub Repo `ruri-dress-up`, พัฒนา RuRi Dress Up เฟส 1 (2-Layer Rig, 3 เพศ, 16 สีผิว, Filter/OFF, TH/EN, PWA One-Step Install, โมดูลตัวอย่าง 13 โมดูล), แก้ `EQUIP_MAP.eyes`, ทดสอบผ่าน 0 errors/0 duplicates |
| `2026-12-28` | `project-guide.md` | `build# ver 1.04` | เปิดใช้งาน GitHub Pages ออนไลน์จริง (`https://peeravit980.github.io/ruri-dress-up/`) และบันทึก Live URL |
| `2026-12-28` | `project-guide.md` + 7 โมดูล + core/sw/index/tools | `build# ver 1.05` / `1.01` | เฟส 2 ครบสเปก: ตา 36, ผม 50, เสื้อ 50 × ล่าง 45 (2,250 คู่แมตช์), ถุงเท้า 20, รองเท้า 25, กระเป๋า 20 (รวม 246 ชิ้นไม่ซ้ำ), อัปเดต `?v=1.01` เฉพาะไฟล์ที่แก้ และตรวจผ่าน 0 errors/0 duplicates |
| `2026-12-28` | `project-guide.md` + 5 โมดูล + core/styles/index/sw/tools | `build# ver 1.06` / `1.02` | เฟส 3 ครบสเปก: พื้นหลัง 20+1 (21), ท่าทางพื้นฐาน 20, ท่าเต้น 30 (รวม 50 ท่า), สร้าง `save-slots` & `monetization` (VIP 56 ชิ้น ≈17.7%), แก้ regex `\bth:`/`\ben:` ใน validator และตรวจผ่าน 0 errors/0 duplicates |
| `2026-12-28` | `project-guide.md` + `chibi-rig`/`export-png`/`body-skin`/manifest/loader/app/index/sw | `build# ver 1.07` / `1.03` | บันทึกแผนยกเครื่องลายเส้นมือวาด 4 รอบ (หัวข้อ 3.8) และดำเนิน **รอบ A**: เส้นหมึกดำ `#1B1720`, `geometricPrecision`, รีวาดโครงฐานแก้มป่องมือวาด + เงา 2 ชั้น, Export Ultra-HD `1600×2000`, Preset 3 ระดับ (1:1.6/1:2.0/1:2.5), ตรวจผ่าน 0 errors/0 duplicates |
| `2026-12-28` | `project-guide.md` + `eyes`/`hair`/manifest/loader/app/index/sw | `build# ver 1.08` / `1.04` | **รอบ B:** รีวาดดวงตา 36 แบบ (`eyes` `1.02` ขนตาพู่กันปลายเรียว/เงาเปลือกตา/แววตา 3 ชั้น) และทรงผม 50 ทรง (`hair` `1.02` ไฮไลต์แฉกอนิเมะ `CROWN_SHINE`/เส้นซอยผมละเอียด), อัปเดต `?v=1.04` เฉพาะไฟล์ที่แก้, ตรวจผ่าน 0 errors/0 duplicates/0 XML errors |
| `2026-12-28` | `project-guide.md` + `tops`/`bottoms`/`socks`/`shoes`/`bags` + `fx` (new) + core/styles/index/sw | `build# ver 1.09` / `1.05` | **รอบ C + เอฟเฟกต์ 5 แบบ:** รีวาดเสื้อผ้า/เครื่องประดับ 160 ชิ้น (`v1.02`, เงา Cel 2 ชั้น/รอยพับ/ตะเข็บ/ไฮไลต์เงาวาว, ลบเส้น `#4A3759`), เพิ่ม `modules/fx/index.js` (`1.00`, รวม 6 แบบ: คลาสสิก/ซากุระ/ฟองสบู่/คอนเฟตตี/หิมะ/วงเวทออร่าดาว), เชื่อม `#fxStyleSelect` TH/EN, อัปเดต `?v=1.05`, ตรวจผ่าน 0 errors/0 duplicates/0 XML errors |
| `2026-12-28` | `project-guide.md` + `backgrounds`/`chibi-rig`/`manifest`/`sw`/core/index/tools | `build# ver 1.10` / `1.06` | **รอบ D + ปิดเฟส 4:** รีวาดพื้นหลัง 20 ฉากลายเส้นหมึกดำ `#1B1720` (`backgrounds` `1.02`), เพิ่ม `visibilitychange` 60fps (`chibi-rig` `1.03`), PWA canonical (`manifest` `1.01`) + network-first HTML (`sw.js` `1.06`), Validator `1.03` ผ่าน 0 errors/0 duplicates/0 XML errors |
| `2026-12-29` | `project-guide.md` + `tops`/`i18n`/`monetization` + `sfx`/`poki-sdk` (new) + core/index/sw | `build# ver 1.11` / `1.07` | **Poki Pre-Submission Polish:** แก้ชื่อ IP-safe `top_29` (`สเวตเตอร์หมีน้อยครีม`), Auto-detect ภาษา TH/EN, เพิ่มเสียง Web Audio API (`sfx v1.00`) + ปุ่มเปิด-ปิดเสียง, เพิ่ม Poki SDK v2 wrapper (`poki-sdk v1.00`) + ซ่อน PWA install ใน iframe, ตรวจผ่าน 0 errors/0 duplicates/0 IP matches |

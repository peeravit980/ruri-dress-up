# Project-Guide (เอกสารนำทางโปรเจกต์เกม)

- **เวอร์ชันเอกสาร:** `build# ver 1.07`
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
4. **เฟส 4 — ทดสอบทุกหน้าจอ & One-Step Install + ปิดงาน:**
   - ทดสอบ 60fps บนมือถือ/แท็บเล็ต/Windows 11, ตรวจ Zero-Duplicate ครบทุกหมวด, ทดสอบ One-Step Install PWA และ Cache Busting, อัปเดต `project-guide.md`

### 3.8 แผนยกเครื่องลายเส้นมือวาดคมชัด (Hand-Drawn Black Ink Overhaul — รอบ A ถึง D)
- **สีเส้นหมึกหลัก (Outline Color):** **สีหมึกดำคม `#1B1720`** (เปลี่ยนทั้งระบบผ่าน `OUTLINE` และ `{outline}` เพื่อให้ทุกชิ้นคมเข้มชัดเจนสไตล์มือวาด)
- **ความคมชัดระดับสูง:** เปิด `shape-rendering="geometricPrecision"` ทั้งบนหน้าเวที `#chibiStage` และตอนส่งออก PNG พร้อมอัปเกรด **Export PNG เป็น Ultra-HD `1600×2000`**
- **ลิขสิทธิ์:** ใช้ภาพอ้างอิงของผู้ใช้เป็นแรงบันดาลใจด้านสัดส่วนและน้ำหนักเส้นเท่านั้น วาดโครงสร้างใหม่ทั้งหมดเป็นงาน **Original Art 100%** เพื่อนำไปทำเงินเชิงพาณิชย์ได้อย่างปลอดภัย
- **4 รอบการดำเนินงาน (คงเมนู/UI/ตัวแปร/ID เดิม 100%):**
  1. **รอบ A — โครงตัวละครฐาน + เส้นหมึกดำ + Export HD + Preset 3 ระดับ:** *(เสร็จแล้วใน `build# ver 1.07`)* รีวาด `core/chibi-rig.js` (`1.01`) เป็นหน้าแก้มป่องนุ่ม (Mochi Cheek), เส้นหนา-บางแบบ G-Pen, เงาใต้คาง/หน้าผาก 2 ชั้น, ขีดแก้ม `///`, หูเส้นหยัก, แขนมือไร้รอยต่อ, ขาปลายเรียว + อัปเกรด `core/export-png.js` (`1.01`) เป็น `1600×2000` + ปรับ Preset 3 ระดับใน `modules/body-skin/index.js` (`1.01`: จิ๋ว `1:1.6`, กลาง `1:2.0`, โปร่ง `1:2.5`)
  2. **รอบ B — รีวาดดวงตา 36 แบบ + ทรงผม 50 ทรง:** (`modules/eyes/`, `modules/hair/`) ขอบตาบนหนาเรียวปลาย, แววตา 3 ชั้น, ช่อผมปลายแหลม + เส้นซอยผมด้านใน + ไฮไลต์แฉกอนิเมะ
  3. **รอบ C — รีวาดเสื้อผ้า 95 ชิ้น + เครื่องประดับ 65 ชิ้น:** (`tops` 50, `bottoms` 45, `socks` 20, `shoes` 25, `bags` 20) เพิ่มเส้นหนา-บาง รอยพับผ้า ตะเข็บ เงาใต้คอ/เอว และขอบลูกไม้มือวาด
  4. **รอบ D — ยกระดับความคมชัดพื้นหลัง 20 ฉาก + ปิดเฟส 4:** (`modules/backgrounds/`) เส้นตัดขอบมือวาดเข้าชุดกับตัวละคร + ทดสอบทุกหน้าจอ/PWA One-Step Install และปิดงาน

---

## 4. ทะเบียนเวอร์ชันไฟล์และโมดูล (Module & File Build Registry)

| ไฟล์ / โมดูล | หน้าที่ | เวอร์ชันปัจจุบัน | หมายเหตุ |
| :--- | :--- | :--- | :--- |
| `project-guide.md` | เอกสารนำทางโปรเจกต์ กฎเหล็ก และ Blueprint เกม RuRi Dress Up | `build# ver 1.07` | บันทึกแผนยกเครื่องลายเส้นมือวาด 4 รอบ + ผลรอบ A (หมึกดำ `#1B1720` + HD) |
| `index.html` | เปลือก Web App / PWA + `#rewardModal` + ลิงก์ `?v=1.03` | `build# ver 1.03` | เพิ่ม `shape-rendering="geometricPrecision"`, อัปเดต `#buildBadge` & `core/app.js?v=1.03` |
| `styles/main.css` | สไตล์ Crisp Pastel Anime/Gacha UI (Responsive) | `build# ver 1.01` | ไม่ได้แก้ไขในรอบ A |
| `assets/icon.svg` | ไอคอนแอป RuRi Dress Up (SVG) | `build# ver 1.00` | ไม่ได้แก้ไขในรอบ A |
| `manifest.webmanifest` | ตั้งค่าติดตั้ง One-Step PWA (Win 11 / Android / iOS) | `build# ver 1.00` | ไม่ได้แก้ไขในรอบ A |
| `sw.js` | Service Worker แคชตามเวอร์ชัน `ruri-dress-up-v1.03` | `build# ver 1.03` | อัปเดต `CACHE_NAME` และ URL ของไฟล์ที่แก้ |
| `core/version-manifest.js` | ทะเบียนเลขเวอร์ชันกลางสำหรับ `?v=x.xx` | `build# ver 1.03` | ปรับ `APP_VERSION = '1.03'` และเวอร์ชันเฉพาะไฟล์ที่แก้ |
| `core/module-loader.js` | ตัวโหลดโมดูล Lazy Loading + Cache Busting | `build# ver 1.03` | อัปเดต import `./version-manifest.js?v=1.03` |
| `core/app-state.js` | จัดการ State, Undo Stack, `localStorage` | `build# ver 1.00` | ไม่ได้แก้ไขในรอบ A |
| `core/chibi-rig.js` | 2-Layer Bone Rig SVG + ลายเส้นมือวาดหมึกดำ `#1B1720` + 60fps FX | `build# ver 1.01` | รีวาดหน้าแก้มป่อง, เส้นหนา-บาง, เงา 2 ชั้น, แขนมือไร้รอยต่อ, ขาเรียว |
| `core/export-png.js` | ส่งออก PNG **Ultra-HD 1600×2000** พร้อมลายน้ำหมึกดำ `#1B1720` | `build# ver 1.01` | อัปเกรดความละเอียด 2×, `geometricPrecision`, high-quality smoothing |
| `core/app.js` | ตัวควบคุมแอปหลัก, UI, Filter, Randomize, i18n, Save Slots, VIP | `build# ver 1.03` | อัปเดต import `?v=` เท่านั้น (คง UI/เมนู/ตัวแปรเดิม) |
| `modules/i18n/index.js` | คำแปลภาษา ไทย / English | `build# ver 1.01` | ไม่ได้แก้ไขในรอบ A |
| `modules/body-skin/index.js` | 3 เพศ, **16 สีผิว (ขาว→ดำ)**, Preset 3 ระดับ (1:1.6 / 1:2.0 / 1:2.5) | `build# ver 1.01` | ปรับชื่อและค่าสัดส่วน `BODY_PRESETS` (คง ID เดิม) |
| `modules/eyes/index.js` | ดวงตาครบสเปก (**36 แบบไม่ซ้ำ**) | `build# ver 1.01` | ไม่ได้แก้ไขในเฟส 3 |
| `modules/hair/index.js` | ทรงผมครบสเปก (**50 ทรงไม่ซ้ำ**, front+back) | `build# ver 1.01` | ไม่ได้แก้ไขในเฟส 3 |
| `modules/tops/index.js` | เสื้อครบสเปก (**50 แบบไม่ซ้ำ**) | `build# ver 1.01` | ไม่ได้แก้ไขในเฟส 3 |
| `modules/bottoms/index.js` | กางเกง/กระโปรงครบสเปก (**45 แบบไม่ซ้ำ**) | `build# ver 1.01` | ไม่ได้แก้ไขในเฟส 3 (**50×45 = 2,250 คู่แมตช์**) |
| `modules/socks/index.js` | ถุงเท้าครบสเปก (**20 แบบไม่ซ้ำ**) | `build# ver 1.01` | ไม่ได้แก้ไขในเฟส 3 |
| `modules/shoes/index.js` | รองเท้าครบสเปก (**25 แบบไม่ซ้ำ**) | `build# ver 1.01` | ไม่ได้แก้ไขในเฟส 3 |
| `modules/bags/index.js` | กระเป๋าครบสเปก (**20 แบบไม่ซ้ำ**) | `build# ver 1.01` | ไม่ได้แก้ไขในเฟส 3 |
| `modules/backgrounds/index.js` | พื้นหลังครบสเปก (**20 ฉาก + 1 โปร่งใส = 21 รายการ**) | `build# ver 1.01` | คง `bg_01`–`bg_04_transparent`, Zero gradient ID collisions |
| `modules/animations-basic/index.js` | ท่าทางพื้นฐานครบสเปก (**20 ท่าไม่ซ้ำ**) | `build# ver 1.01` | คง `basic_idle`–`basic_peace`, สูตร `sample(t)` ต่างกัน 100% |
| `modules/animations-dance/index.js` | ท่าเต้นครบสเปก (**30 ท่าไม่ซ้ำ**) | `build# ver 1.01` | คง `dance_kpop`–`dance_disco`, รวมแอนิเมชัน 50 ท่า |
| `modules/save-slots/index.js` | ระบบบันทึกชุดโปรดลงเครื่อง 6 ช่อง (`localStorage`) | `build# ver 1.00` | สร้างใหม่ (เฟส 3 — Lazy Loaded) |
| `modules/monetization/index.js` | ระบบ VIP Unlock (~17.7%) & Rewarded Ads Hook + 3s Fallback | `build# ver 1.00` | สร้างใหม่ (เฟส 3 — เล่นฟรี ~82.3%) |
| `modules/pwa-install/index.js` | ตัวติดตั้ง One-Step PWA (Win 11 / Android / iOS) | `build# ver 1.00` | ไม่ได้แก้ไขในเฟส 3 |
| `tools/validate-project.mjs` | สคริปต์ตรวจเวอร์ชัน, จำนวน, Gradient & Zero-Duplicate (Node.js) | `build# ver 1.02` | อัปเกรดเกณฑ์เฟส 3 (21 BG, 50 anims) |
| `tools/validate-project.ps1` | สคริปต์ตรวจเวอร์ชัน, Cache Busting, จำนวน, Gradient & Zero-Duplicate (PowerShell) | `build# ver 1.02` | แก้ regex `\bth:`/`\ben:` และผ่าน 0 errors, 0 duplicates |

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

---

## 7. สิ่งที่ค้างอยู่ (Pending / Next Steps)

- รอผู้ใช้ทดลองตรวจลายเส้นมือวาดหมึกดำ **รอบ A** (โครงฐานแก้มป่อง, เส้นหนา-บาง `#1B1720`, Preset 3 ระดับ, Export Ultra-HD `1600×2000`) บนเว็บออนไลน์ https://peeravit980.github.io/ruri-dress-up/ ก่อนเริ่มรอบ B
- **แผนยกเครื่องลายเส้นมือวาดส่วนที่เหลือ (หัวข้อ 3.8):**
  - **รอบ B:** รีวาดดวงตา 36 แบบ + ทรงผม 50 ทรง (`modules/eyes/`, `modules/hair/`) ให้มีเส้นหนา-บางเรียวปลาย แววตา 3 ชั้น และเส้นซอยผมมือวาด
  - **รอบ C:** รีวาดเสื้อผ้า 95 ชิ้น + เครื่องประดับ 65 ชิ้น (`tops`, `bottoms`, `socks`, `shoes`, `bags`) เพิ่มรอยพับผ้า ตะเข็บ เงา 2 ชั้น และลูกไม้มือวาด
  - **รอบ D:** ยกระดับความคมชัดพื้นหลัง 20 ฉาก (`modules/backgrounds/`) + **ปิดเฟส 4** (ทดสอบทุกหน้าจอ 60fps บน Android/iOS/Windows 11, One-Step Install PWA, Cache Busting, และต่อ Ad Network จริงเมื่อพร้อม)
  - *(หมายเหตุ: เครื่องยังไม่มี `node` จึงทดสอบอัตโนมัติด้วย `tools/validate-project.ps1` แทน)*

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

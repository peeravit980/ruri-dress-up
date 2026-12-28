/* RuRi Dress Up — Backgrounds Module (Round D: 20 Hand-Drawn Black Ink Scenes + Transparent PNG) (build# ver 1.02) */
export const MODULE_VERSION = '1.02';

export const ITEMS = [
  /* Phase 1 Preserved IDs (bg_01 - bg_04_transparent) — Round D Hand-Drawn Black Ink */
  {
    id: 'bg_01',
    name: { th: 'ห้องนอนพาสเทล', en: 'Pastel Bedroom' },
    svg: `
      <defs>
        <linearGradient id="bgRoom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFE6F2"/>
          <stop offset="72%" stop-color="#FFF7FB"/>
          <stop offset="72%" stop-color="#F7DFC9"/>
          <stop offset="100%" stop-color="#ECC7A8"/>
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#bgRoom)"/>
      <line x1="0" y1="360" x2="400" y2="360" stroke="#1B1720" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="0" y1="348" x2="400" y2="348" stroke="#1B1720" stroke-width="1.3" opacity="0.32"/>
      <path d="M28 60 Q48 134 26 218 L52 218 Q62 138 56 60 Z" fill="#FFC8E2" stroke="#1B1720" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M312 64 Q306 144 334 218 L368 218 Q350 144 358 64 Z" fill="#FFC8E2" stroke="#1B1720" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M24 148 Q42 156 58 148 M316 148 Q340 156 362 148" fill="none" stroke="#1B1720" stroke-width="2.1" stroke-linecap="round"/>
      <rect x="44" y="64" width="124" height="148" rx="16" fill="#C9EDFF" stroke="#1B1720" stroke-width="3.4"/>
      <path d="M58 78 L86 78 L62 126 Z" fill="#FFFFFF" opacity="0.52"/>
      <line x1="106" y1="64" x2="106" y2="212" stroke="#1B1720" stroke-width="2.6"/>
      <line x1="44" y1="138" x2="168" y2="138" stroke="#1B1720" stroke-width="2.6"/>
      <rect x="38" y="208" width="136" height="10" rx="5" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.5"/>
      <path d="M68 106 Q72 90 86 94 Q98 84 112 96 Q122 96 122 108 Z" fill="#FFFFFF" stroke="#1B1720" stroke-width="1.6" stroke-linejoin="round" opacity="0.88"/>
      <rect x="318" y="294" width="52" height="58" rx="6" fill="#FFF0F7" stroke="#1B1720" stroke-width="2.6"/>
      <line x1="318" y1="322" x2="370" y2="322" stroke="#1B1720" stroke-width="1.8"/>
      <circle cx="344" cy="308" r="3" fill="#FF8FC4" stroke="#1B1720" stroke-width="1.3"/>
      <circle cx="344" cy="336" r="3" fill="#FF8FC4" stroke="#1B1720" stroke-width="1.3"/>
      <ellipse cx="200" cy="436" rx="146" ry="30" fill="#FFD1E6" stroke="#1B1720" stroke-width="2.8"/>
      <ellipse cx="200" cy="436" rx="116" ry="20" fill="#FFF0F7" stroke="#1B1720" stroke-width="1.4" stroke-dasharray="6 5" opacity="0.6"/>
    `
  },
  {
    id: 'bg_02',
    name: { th: 'เวทีคอนเสิร์ตไอดอล', en: 'Idol Concert Stage' },
    svg: `
      <defs>
        <linearGradient id="bgStage" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#483075"/>
          <stop offset="55%" stop-color="#9A68D8"/>
          <stop offset="75%" stop-color="#FF9ECF"/>
          <stop offset="100%" stop-color="#5B398C"/>
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#bgStage)"/>
      <line x1="0" y1="32" x2="400" y2="32" stroke="#1B1720" stroke-width="6"/>
      <line x1="0" y1="18" x2="400" y2="18" stroke="#1B1720" stroke-width="3"/>
      <path d="M20 18 L44 32 L68 18 L92 32 L116 18 L140 32 M260 18 L284 32 L308 18 L332 32 L356 18 L380 32" fill="none" stroke="#1B1720" stroke-width="1.8"/>
      <rect x="82" y="26" width="22" height="14" rx="3" fill="#FFE38A" stroke="#1B1720" stroke-width="2.2"/>
      <rect x="296" y="26" width="22" height="14" rx="3" fill="#FFE38A" stroke="#1B1720" stroke-width="2.2"/>
      <polygon points="88,40 102,40 242,424 108,424" fill="#FFFFFF" opacity="0.16"/>
      <polygon points="312,40 298,40 158,424 292,424" fill="#FFE680" opacity="0.16"/>
      <ellipse cx="200" cy="434" rx="168" ry="34" fill="#7D4FC2" stroke="#1B1720" stroke-width="3.2"/>
      <ellipse cx="200" cy="434" rx="158" ry="29" fill="none" stroke="#FFE38A" stroke-width="3"/>
      <ellipse cx="200" cy="434" rx="126" ry="22" fill="#B78BFF" stroke="#1B1720" stroke-width="1.6" stroke-dasharray="8 6" opacity="0.72"/>
      <path d="M62 66 L65 73 L72 74 L66 79 L68 86 L62 82 L56 86 L58 79 L52 74 L59 73 Z" fill="#FFE88A" stroke="#1B1720" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M338 88 L341 95 L348 96 L342 101 L344 108 L338 104 L332 108 L334 101 L328 96 L335 95 Z" fill="#FF9ED6" stroke="#1B1720" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="110" cy="148" r="5" fill="#9EE6FF" stroke="#1B1720" stroke-width="1.4"/>
      <circle cx="300" cy="64" r="6" fill="#FFFFFF" stroke="#1B1720" stroke-width="1.4"/>
      <path d="M22 396 L38 352 M56 404 L68 362 M378 396 L362 352 M344 404 L332 362" stroke="#FF9ED6" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
    `
  },
  {
    id: 'bg_03',
    name: { th: 'สวนซากุระสดใส', en: 'Sakura Park' },
    svg: `
      <defs>
        <linearGradient id="bgSakura" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#A8E2FF"/>
          <stop offset="68%" stop-color="#E7F7FF"/>
          <stop offset="68%" stop-color="#B9F0C8"/>
          <stop offset="100%" stop-color="#87DCA4"/>
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#bgSakura)"/>
      <path d="M0 360 Q110 315 210 360 T400 350 L400 500 L0 500 Z" fill="#A2E6B8" stroke="#1B1720" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M18 352 Q26 240 44 128 L66 132 Q46 248 48 356 Z" fill="#8C6248" stroke="#1B1720" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M382 354 Q372 246 352 134 L330 138 Q352 250 354 356 Z" fill="#8C6248" stroke="#1B1720" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M32 280 L38 220 M366 286 L360 226" stroke="#1B1720" stroke-width="1.3" stroke-linecap="round" opacity="0.4"/>
      <circle cx="52" cy="84" r="68" fill="#FFC4DF" stroke="#1B1720" stroke-width="2.8"/>
      <circle cx="110" cy="64" r="48" fill="#FFD9EB" stroke="#1B1720" stroke-width="2.4"/>
      <circle cx="352" cy="92" r="74" fill="#FFC4DF" stroke="#1B1720" stroke-width="2.8"/>
      <circle cx="294" cy="66" r="46" fill="#FFD9EB" stroke="#1B1720" stroke-width="2.4"/>
      <path d="M34 94 Q52 110 72 96 M336 106 Q356 122 376 108" fill="none" stroke="#1B1720" stroke-width="1.5" stroke-linecap="round" opacity="0.42"/>
      <path d="M88 214 C94 204 104 208 98 218 C92 222 86 220 88 214 Z" fill="#FF9EC9" stroke="#1B1720" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M312 232 C306 222 296 226 302 236 C308 240 314 238 312 232 Z" fill="#FF9EC9" stroke="#1B1720" stroke-width="1.5" stroke-linejoin="round"/>
      <ellipse cx="200" cy="438" rx="115" ry="22" fill="#D4F8DE" stroke="#1B1720" stroke-width="1.8" opacity="0.88"/>
      <path d="M46 420 Q50 408 54 420 M344 416 Q348 404 352 416" fill="none" stroke="#1B1720" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/>
    `
  },
  {
    id: 'bg_04_transparent',
    name: { th: 'พื้นหลังโปร่งใส (PNG)', en: 'Transparent (PNG)' },
    svg: ''
  },

  /* Phase 3 Additions (bg_05 - bg_21) — Round D Hand-Drawn Black Ink, zero gradient IDs */
  {
    id: 'bg_05',
    name: { th: 'คาเฟ่ขนมหวาน', en: 'Sweet Pastry Cafe' },
    svg: `
      <rect width="400" height="360" fill="#FFF2E5"/>
      <rect y="360" width="400" height="140" fill="#F2D0B8"/>
      <line x1="0" y1="360" x2="400" y2="360" stroke="#1B1720" stroke-width="2.8"/>
      <line x1="0" y1="406" x2="400" y2="406" stroke="#1B1720" stroke-width="1.2" opacity="0.28"/>
      <rect x="0" y="0" width="50" height="52" fill="#FF9EC9"/>
      <rect x="50" y="0" width="50" height="52" fill="#FFFFFF"/>
      <rect x="100" y="0" width="50" height="52" fill="#FF9EC9"/>
      <rect x="150" y="0" width="50" height="52" fill="#FFFFFF"/>
      <rect x="200" y="0" width="50" height="52" fill="#FF9EC9"/>
      <rect x="250" y="0" width="50" height="52" fill="#FFFFFF"/>
      <rect x="300" y="0" width="50" height="52" fill="#FF9EC9"/>
      <rect x="350" y="0" width="50" height="52" fill="#FFFFFF"/>
      <path d="M0 52 Q25 74 50 52 Q75 74 100 52 Q125 74 150 52 Q175 74 200 52 Q225 74 250 52 Q275 74 300 52 Q325 74 350 52 Q375 74 400 52" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M50 0 L50 52 M100 0 L100 52 M150 0 L150 52 M200 0 L200 52 M250 0 L250 52 M300 0 L300 52 M350 0 L350 52" stroke="#1B1720" stroke-width="1.3" opacity="0.35"/>
      <rect x="28" y="254" width="96" height="114" rx="10" fill="#FFFFFF" stroke="#1B1720" stroke-width="3"/>
      <rect x="38" y="276" width="76" height="44" rx="6" fill="#FFE6F2" stroke="#1B1720" stroke-width="2"/>
      <circle cx="58" cy="306" r="10" fill="#FF8FC4" stroke="#1B1720" stroke-width="1.8"/>
      <circle cx="58" cy="296" r="3" fill="#FF4F7B" stroke="#1B1720" stroke-width="1.2"/>
      <circle cx="90" cy="306" r="10" fill="#FFE38A" stroke="#1B1720" stroke-width="1.8"/>
      <path d="M84 298 Q90 291 96 298" fill="#FFFFFF" stroke="#1B1720" stroke-width="1.4"/>
      <rect x="292" y="138" width="76" height="58" rx="10" fill="#8C6248" stroke="#1B1720" stroke-width="3"/>
      <rect x="299" y="145" width="62" height="44" rx="6" fill="#5D4136" stroke="#1B1720" stroke-width="1.4"/>
      <path d="M308 164 L350 164 M308 178 L338 178" stroke="#FFF2E5" stroke-width="3.6" stroke-linecap="round"/>
      <ellipse cx="200" cy="440" rx="142" ry="26" fill="#FFE3EE" stroke="#1B1720" stroke-width="2.6"/>
      <ellipse cx="200" cy="440" rx="116" ry="17" fill="none" stroke="#1B1720" stroke-width="1.2" stroke-dasharray="5 5" opacity="0.45"/>
    `
  },
  {
    id: 'bg_06',
    name: { th: 'ห้องเรียนอนิเมะ', en: 'Anime Classroom' },
    svg: `
      <rect width="400" height="350" fill="#FFF8E8"/>
      <rect y="350" width="400" height="150" fill="#E6C7A1"/>
      <rect x="18" y="76" width="136" height="168" rx="6" fill="#B8E8FF" stroke="#1B1720" stroke-width="3.2"/>
      <path d="M26 84 L62 84 L30 148 Z" fill="#FFFFFF" opacity="0.48"/>
      <line x1="86" y1="76" x2="86" y2="244" stroke="#1B1720" stroke-width="2.6"/>
      <line x1="18" y1="160" x2="154" y2="160" stroke="#1B1720" stroke-width="2.6"/>
      <rect x="14" y="242" width="144" height="8" rx="3" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.2"/>
      <rect x="188" y="102" width="194" height="122" rx="6" fill="#4C7D68" stroke="#1B1720" stroke-width="3.2"/>
      <rect x="194" y="108" width="182" height="110" rx="3" fill="none" stroke="#A8744C" stroke-width="5"/>
      <rect x="206" y="220" width="158" height="8" rx="2" fill="#A8744C" stroke="#1B1720" stroke-width="2"/>
      <path d="M214 140 L318 140 M214 166 L286 166 M214 192 L342 192" stroke="#FFFFFF" stroke-width="3.8" stroke-linecap="round" opacity="0.82"/>
      <circle cx="348" cy="54" r="22" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.8"/>
      <line x1="348" y1="54" x2="348" y2="40" stroke="#1B1720" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="348" y1="54" x2="360" y2="58" stroke="#1B1720" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="0" y1="350" x2="400" y2="350" stroke="#1B1720" stroke-width="2.8"/>
      <line x1="0" y1="406" x2="400" y2="406" stroke="#1B1720" stroke-width="1.3" opacity="0.32"/>
      <line x1="0" y1="458" x2="400" y2="458" stroke="#1B1720" stroke-width="1.3" opacity="0.32"/>
      <path d="M90 350 L54 500 M310 350 L346 500" stroke="#1B1720" stroke-width="1.2" opacity="0.22"/>
    `
  },
  {
    id: 'bg_07',
    name: { th: 'ชายหาดซัมเมอร์', en: 'Summer Beach' },
    svg: `
      <rect width="400" height="270" fill="#8ADBFF"/>
      <rect y="270" width="400" height="90" fill="#4AC4F0"/>
      <rect y="360" width="400" height="140" fill="#FFE6B0"/>
      <line x1="0" y1="270" x2="400" y2="270" stroke="#1B1720" stroke-width="2"/>
      <circle cx="328" cy="76" r="42" fill="#FFE88A" stroke="#1B1720" stroke-width="2.6"/>
      <circle cx="328" cy="76" r="54" fill="#FFE88A" opacity="0.32"/>
      <path d="M26 112 Q52 84 82 104 Q112 88 134 114 Z" fill="#FFFFFF" stroke="#1B1720" stroke-width="2" stroke-linejoin="round"/>
      <path d="M180 78 Q204 56 226 72 Q248 60 264 80 Z" fill="#FFFFFF" stroke="#1B1720" stroke-width="2" stroke-linejoin="round"/>
      <path d="M0 298 Q50 282 100 298 T200 298 T300 298 T400 298" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.78"/>
      <path d="M0 364 Q90 342 200 364 T400 356 L400 398 L0 398 Z" fill="#FFFFFF" stroke="#1B1720" stroke-width="2" opacity="0.82"/>
      <path d="M24 388 L68 232" stroke="#1B1720" stroke-width="12" stroke-linecap="round"/>
      <path d="M24 388 L68 232" stroke="#A8744C" stroke-width="7" stroke-linecap="round"/>
      <path d="M12 246 Q68 192 132 238 Q72 222 12 246 Z" fill="#FF86BE" stroke="#1B1720" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M72 212 Q50 226 42 240 M72 212 Q78 224 88 234" fill="none" stroke="#1B1720" stroke-width="1.6" opacity="0.5"/>
      <circle cx="340" cy="432" r="14" fill="#FF9ED6" stroke="#1B1720" stroke-width="2.4"/>
      <path d="M333 432 Q340 422 347 432 Q340 440 336 434" fill="none" stroke="#1B1720" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M62 448 Q72 442 82 448 M290 462 Q302 456 312 462" fill="none" stroke="#1B1720" stroke-width="1.4" stroke-linecap="round" opacity="0.38"/>
    `
  },
  {
    id: 'bg_08',
    name: { th: 'ทุ่งเมฆสายรุ้ง', en: 'Rainbow Cloud Sky' },
    svg: `
      <rect width="400" height="500" fill="#CDEEFF"/>
      <circle cx="200" cy="450" r="260" fill="none" stroke="#FF9ED6" stroke-width="18" opacity="0.9"/>
      <circle cx="200" cy="450" r="242" fill="none" stroke="#FFE38A" stroke-width="18" opacity="0.9"/>
      <circle cx="200" cy="450" r="224" fill="none" stroke="#9BF0C7" stroke-width="18" opacity="0.9"/>
      <circle cx="200" cy="450" r="206" fill="none" stroke="#9DD8FF" stroke-width="18" opacity="0.9"/>
      <circle cx="200" cy="450" r="188" fill="none" stroke="#CBB2FF" stroke-width="18" opacity="0.9"/>
      <circle cx="200" cy="450" r="269" fill="none" stroke="#1B1720" stroke-width="2.2" opacity="0.45"/>
      <circle cx="200" cy="450" r="179" fill="none" stroke="#1B1720" stroke-width="2.2" opacity="0.45"/>
      <circle cx="46" cy="442" r="68" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.6"/>
      <circle cx="132" cy="456" r="76" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.6"/>
      <circle cx="242" cy="462" r="82" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.6"/>
      <circle cx="348" cy="446" r="74" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.6"/>
      <rect x="0" y="446" width="400" height="56" fill="#FFFFFF"/>
      <path d="M40 124 Q52 84 86 92 Q112 66 142 96 Q162 98 158 126 Z" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M276 110 Q290 76 318 84 Q342 64 366 90 Q382 92 376 112 Z" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M200 58 L203 65 L210 66 L203 69 L200 76 L197 69 L190 66 L197 65 Z" fill="#FFE88A" stroke="#1B1720" stroke-width="1.3"/>
    `
  },
  {
    id: 'bg_09',
    name: { th: 'ฟลอร์ดิสโก้นีออน', en: 'Neon Disco Floor' },
    svg: `
      <rect width="400" height="360" fill="#2A1E47"/>
      <rect y="360" width="400" height="140" fill="#3B2A63"/>
      <line x1="0" y1="360" x2="400" y2="360" stroke="#1B1720" stroke-width="3"/>
      <line x1="200" y1="0" x2="200" y2="30" stroke="#1B1720" stroke-width="5"/>
      <line x1="200" y1="0" x2="200" y2="30" stroke="#FFE38A" stroke-width="2.5"/>
      <circle cx="200" cy="64" r="34" fill="#E3EBFF" stroke="#1B1720" stroke-width="3"/>
      <path d="M168 64 L232 64 M200 30 L200 98 M176 42 L224 86 M224 42 L176 86" stroke="#1B1720" stroke-width="1.6" opacity="0.62"/>
      <circle cx="188" cy="52" r="5" fill="#FFFFFF"/>
      <polygon points="0,0 120,0 260,360 120,360" fill="#FF6EC7" opacity="0.18"/>
      <polygon points="400,0 280,0 140,360 280,360" fill="#63F2FF" opacity="0.18"/>
      <rect x="20" y="384" width="60" height="34" rx="4" fill="#FF6EC7" stroke="#1B1720" stroke-width="2.2" opacity="0.9"/>
      <rect x="92" y="384" width="60" height="34" rx="4" fill="#FFE36E" stroke="#1B1720" stroke-width="2.2" opacity="0.9"/>
      <rect x="164" y="384" width="60" height="34" rx="4" fill="#63F2FF" stroke="#1B1720" stroke-width="2.2" opacity="0.9"/>
      <rect x="236" y="384" width="60" height="34" rx="4" fill="#B68CFF" stroke="#1B1720" stroke-width="2.2" opacity="0.9"/>
      <rect x="308" y="384" width="60" height="34" rx="4" fill="#7EFFBE" stroke="#1B1720" stroke-width="2.2" opacity="0.9"/>
      <rect x="52" y="432" width="76" height="36" rx="4" fill="#63F2FF" stroke="#1B1720" stroke-width="2.2" opacity="0.82"/>
      <rect x="148" y="432" width="96" height="36" rx="4" fill="#FF6EC7" stroke="#1B1720" stroke-width="2.2" opacity="0.82"/>
      <rect x="262" y="432" width="84" height="36" rx="4" fill="#FFE36E" stroke="#1B1720" stroke-width="2.2" opacity="0.82"/>
    `
  },
  {
    id: 'bg_10',
    name: { th: 'สตูดิโอซ้อมเต้น', en: 'Dance Studio' },
    svg: `
      <rect width="400" height="352" fill="#F2F0FF"/>
      <rect y="352" width="400" height="148" fill="#E6C9A8"/>
      <rect x="26" y="64" width="348" height="262" rx="10" fill="#DDF3FF" stroke="#1B1720" stroke-width="3.2"/>
      <rect x="32" y="70" width="336" height="250" rx="6" fill="none" stroke="#8592B8" stroke-width="3.6"/>
      <polygon points="44,70 124,70 58,320 32,320" fill="#FFFFFF" opacity="0.5"/>
      <polygon points="210,70 258,70 190,320 142,320" fill="#FFFFFF" opacity="0.38"/>
      <line x1="0" y1="286" x2="400" y2="286" stroke="#1B1720" stroke-width="9"/>
      <line x1="0" y1="286" x2="400" y2="286" stroke="#A8744C" stroke-width="5"/>
      <line x1="0" y1="352" x2="400" y2="352" stroke="#1B1720" stroke-width="2.8"/>
      <line x1="200" y1="352" x2="200" y2="500" stroke="#1B1720" stroke-width="1.5" opacity="0.35"/>
      <line x1="100" y1="352" x2="36" y2="500" stroke="#1B1720" stroke-width="1.5" opacity="0.35"/>
      <line x1="300" y1="352" x2="364" y2="500" stroke="#1B1720" stroke-width="1.5" opacity="0.35"/>
      <circle cx="64" cy="30" r="9" fill="#FF9ED6" stroke="#1B1720" stroke-width="2"/>
      <circle cx="336" cy="30" r="9" fill="#7CE0C3" stroke="#1B1720" stroke-width="2"/>
    `
  },
  {
    id: 'bg_11',
    name: { th: 'สวนสนุกชิงช้าสวรรค์', en: 'Pastel Theme Park' },
    svg: `
      <rect width="400" height="360" fill="#FFDDF0"/>
      <rect y="360" width="400" height="140" fill="#C4F2D6"/>
      <line x1="0" y1="360" x2="400" y2="360" stroke="#1B1720" stroke-width="2.6"/>
      <path d="M0 38 Q50 74 100 38 Q150 74 200 38 Q250 74 300 38 Q350 74 400 38" fill="none" stroke="#1B1720" stroke-width="1.8"/>
      <polygon points="34,44 50,58 66,44" fill="#FFE38A" stroke="#1B1720" stroke-width="1.4"/>
      <polygon points="134,44 150,58 166,44" fill="#8ADBFF" stroke="#1B1720" stroke-width="1.4"/>
      <polygon points="234,44 250,58 266,44" fill="#FF8FC4" stroke="#1B1720" stroke-width="1.4"/>
      <polygon points="334,44 350,58 366,44" fill="#B79CFF" stroke="#1B1720" stroke-width="1.4"/>
      <circle cx="290" cy="186" r="108" fill="none" stroke="#1B1720" stroke-width="12"/>
      <circle cx="290" cy="186" r="108" fill="none" stroke="#FFFFFF" stroke-width="7"/>
      <circle cx="290" cy="186" r="98" fill="none" stroke="#FF8FC4" stroke-width="3.6"/>
      <path d="M290 78 L290 294 M182 186 L398 186 M214 110 L366 262 M366 110 L214 262" stroke="#1B1720" stroke-width="1.3" opacity="0.32"/>
      <line x1="290" y1="186" x2="226" y2="368" stroke="#1B1720" stroke-width="6" stroke-linecap="round"/>
      <line x1="290" y1="186" x2="354" y2="368" stroke="#1B1720" stroke-width="6" stroke-linecap="round"/>
      <circle cx="290" cy="78" r="12" fill="#FFE38A" stroke="#1B1720" stroke-width="2.4"/>
      <circle cx="290" cy="294" r="12" fill="#8ADBFF" stroke="#1B1720" stroke-width="2.4"/>
      <circle cx="182" cy="186" r="12" fill="#B79CFF" stroke="#1B1720" stroke-width="2.4"/>
      <circle cx="398" cy="186" r="12" fill="#FF9ED6" stroke="#1B1720" stroke-width="2.4"/>
      <polygon points="34,364 34,264 82,216 130,264 130,364" fill="#FFF0A6" stroke="#1B1720" stroke-width="2.8"/>
      <path d="M22 264 L82 212 L142 264 Z" fill="#FF86BE" stroke="#1B1720" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M82 212 L62 264 M82 212 L102 264" stroke="#FFFFFF" stroke-width="2.5" opacity="0.72"/>
      <ellipse cx="200" cy="438" rx="134" ry="22" fill="#FFF7FB" stroke="#1B1720" stroke-width="1.6" opacity="0.88"/>
    `
  },
  {
    id: 'bg_12',
    name: { th: 'ป่าเวทมนตร์หิ่งห้อย', en: 'Mystic Firefly Forest' },
    svg: `
      <rect width="400" height="500" fill="#2B3D54"/>
      <circle cx="312" cy="86" r="38" fill="#FFF4B8" stroke="#1B1720" stroke-width="2.6"/>
      <circle cx="312" cy="86" r="48" fill="#FFF4B8" opacity="0.2"/>
      <rect x="28" y="0" width="38" height="390" fill="#1F2E42" stroke="#1B1720" stroke-width="2.4"/>
      <rect x="336" y="0" width="44" height="390" fill="#1F2E42" stroke="#1B1720" stroke-width="2.4"/>
      <path d="M40 120 L40 180 M52 240 L52 310 M350 140 L350 210 M366 260 L366 330" stroke="#1B1720" stroke-width="1.5" opacity="0.55"/>
      <circle cx="64" cy="44" r="68" fill="#3B6E68" stroke="#1B1720" stroke-width="2.8"/>
      <circle cx="348" cy="54" r="78" fill="#3B6E68" stroke="#1B1720" stroke-width="2.8"/>
      <path d="M0 374 Q120 338 220 374 T400 364 L400 500 L0 500 Z" fill="#3A6E63" stroke="#1B1720" stroke-width="2.6" stroke-linejoin="round"/>
      <ellipse cx="200" cy="440" rx="132" ry="24" fill="#6EC2A4" stroke="#1B1720" stroke-width="1.6" opacity="0.55"/>
      <circle cx="88" cy="184" r="5" fill="#FFE88A" stroke="#1B1720" stroke-width="1.2"/>
      <circle cx="136" cy="248" r="4" fill="#B6FFE6" stroke="#1B1720" stroke-width="1.2"/>
      <circle cx="272" cy="166" r="5" fill="#FFE88A" stroke="#1B1720" stroke-width="1.2"/>
      <circle cx="318" cy="264" r="4.5" fill="#B6FFE6" stroke="#1B1720" stroke-width="1.2"/>
      <circle cx="114" cy="316" r="4" fill="#FFE88A" stroke="#1B1720" stroke-width="1.2"/>
      <circle cx="246" cy="322" r="5" fill="#FFE88A" stroke="#1B1720" stroke-width="1.2"/>
      <rect x="73" y="420" width="10" height="12" rx="3" fill="#FFF0DB" stroke="#1B1720" stroke-width="1.8"/>
      <ellipse cx="78" cy="414" rx="14" ry="8" fill="#FF8FC4" stroke="#1B1720" stroke-width="2"/>
      <circle cx="74" cy="412" r="2" fill="#FFFFFF"/>
      <circle cx="83" cy="415" r="1.8" fill="#FFFFFF"/>
    `
  },
  {
    id: 'bg_13',
    name: { th: 'ระเบียงดูดาวกาแล็กซี', en: 'Galaxy Balcony' },
    svg: `
      <rect width="400" height="374" fill="#30285C"/>
      <ellipse cx="210" cy="156" rx="164" ry="56" fill="#6F51B8" opacity="0.38" transform="rotate(-18 210 156)"/>
      <circle cx="84" cy="78" r="24" fill="#FFE88A" stroke="#1B1720" stroke-width="2.2"/>
      <circle cx="92" cy="72" r="21" fill="#30285C"/>
      <path d="M182 48 L184 53 L189 54 L184 56 L182 61 L180 56 L175 54 L180 53 Z" fill="#FFFFFF"/>
      <path d="M328 118 L331 125 L338 126 L331 129 L328 136 L325 129 L318 126 L325 125 Z" fill="#9EE6FF"/>
      <circle cx="268" cy="88" r="3.5" fill="#FF9ED6"/>
      <circle cx="62" cy="196" r="3.5" fill="#FFE88A"/>
      <circle cx="344" cy="238" r="4" fill="#FFFFFF"/>
      <circle cx="144" cy="154" r="3" fill="#9EE6FF"/>
      <rect y="374" width="400" height="126" fill="#514682"/>
      <line x1="0" y1="374" x2="400" y2="374" stroke="#1B1720" stroke-width="2.8"/>
      <line x1="0" y1="312" x2="400" y2="312" stroke="#1B1720" stroke-width="11"/>
      <line x1="0" y1="312" x2="400" y2="312" stroke="#D8C9FF" stroke-width="6"/>
      <path d="M36 312 L36 374 M118 312 L118 374 M200 312 L200 374 M282 312 L282 374 M364 312 L364 374" stroke="#1B1720" stroke-width="7"/>
      <path d="M36 312 L36 374 M118 312 L118 374 M200 312 L200 374 M282 312 L282 374 M364 312 L364 374" stroke="#D8C9FF" stroke-width="3.6"/>
      <circle cx="77" cy="343" r="10" fill="none" stroke="#D8C9FF" stroke-width="2.4"/>
      <circle cx="323" cy="343" r="10" fill="none" stroke="#D8C9FF" stroke-width="2.4"/>
    `
  },
  {
    id: 'bg_14',
    name: { th: 'ห้องเกมอาร์เคด', en: 'Retro Arcade Room' },
    svg: `
      <rect width="400" height="360" fill="#2A2042"/>
      <rect y="360" width="400" height="140" fill="#46326E"/>
      <line x1="0" y1="360" x2="400" y2="360" stroke="#1B1720" stroke-width="2.8"/>
      <rect x="24" y="138" width="88" height="224" rx="10" fill="#4A3F7A" stroke="#1B1720" stroke-width="3.2"/>
      <rect x="28" y="142" width="80" height="216" rx="7" fill="none" stroke="#FF7BC6" stroke-width="2.4"/>
      <rect x="36" y="160" width="64" height="58" rx="6" fill="#6BF0FF" stroke="#1B1720" stroke-width="2.4"/>
      <path d="M40 164 L66 164 L42 192 Z" fill="#FFFFFF" opacity="0.45"/>
      <circle cx="52" cy="242" r="5" fill="#FF7BC6" stroke="#1B1720" stroke-width="1.6"/>
      <circle cx="78" cy="242" r="4" fill="#FFE38A" stroke="#1B1720" stroke-width="1.5"/>
      <rect x="288" y="138" width="88" height="224" rx="10" fill="#4A3F7A" stroke="#1B1720" stroke-width="3.2"/>
      <rect x="292" y="142" width="80" height="216" rx="7" fill="none" stroke="#7CE0C3" stroke-width="2.4"/>
      <rect x="300" y="160" width="64" height="58" rx="6" fill="#FFE38A" stroke="#1B1720" stroke-width="2.4"/>
      <path d="M304 164 L330 164 L306 192 Z" fill="#FFFFFF" opacity="0.45"/>
      <circle cx="322" cy="242" r="5" fill="#7CE0C3" stroke="#1B1720" stroke-width="1.6"/>
      <circle cx="348" cy="242" r="4" fill="#FF7BC6" stroke="#1B1720" stroke-width="1.5"/>
      <line x1="0" y1="396" x2="400" y2="396" stroke="#FF7BC6" stroke-width="3" opacity="0.65"/>
      <line x1="0" y1="442" x2="400" y2="442" stroke="#6BF0FF" stroke-width="3" opacity="0.65"/>
      <line x1="120" y1="360" x2="40" y2="500" stroke="#B79CFF" stroke-width="2.4" opacity="0.6"/>
      <line x1="200" y1="360" x2="200" y2="500" stroke="#B79CFF" stroke-width="2.4" opacity="0.6"/>
      <line x1="280" y1="360" x2="360" y2="500" stroke="#B79CFF" stroke-width="2.4" opacity="0.6"/>
      <rect x="134" y="42" width="132" height="38" rx="19" fill="none" stroke="#1B1720" stroke-width="6.5"/>
      <rect x="134" y="42" width="132" height="38" rx="19" fill="none" stroke="#FFE36E" stroke-width="3.2"/>
    `
  },
  {
    id: 'bg_15',
    name: { th: 'ทุ่งดอกทานตะวัน', en: 'Sunflower Meadow' },
    svg: `
      <rect width="400" height="316" fill="#9EE2FF"/>
      <path d="M0 316 Q110 278 210 316 T400 308 L400 500 L0 500 Z" fill="#A6E69A" stroke="#1B1720" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M46 106 Q70 78 96 96 Q120 82 140 108 Z" fill="#FFFFFF" stroke="#1B1720" stroke-width="2" stroke-linejoin="round"/>
      <rect x="52" y="294" width="10" height="96" fill="#52AD56" stroke="#1B1720" stroke-width="2"/>
      <path d="M52 348 Q30 336 28 354 Q40 364 52 356 Z" fill="#63C767" stroke="#1B1720" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="57" cy="284" r="28" fill="#FFD94A" stroke="#1B1720" stroke-width="2.6"/>
      <circle cx="57" cy="284" r="14" fill="#8C5230" stroke="#1B1720" stroke-width="2"/>
      <rect x="336" y="286" width="10" height="108" fill="#52AD56" stroke="#1B1720" stroke-width="2"/>
      <path d="M346 346 Q368 334 370 352 Q358 362 346 354 Z" fill="#63C767" stroke="#1B1720" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="341" cy="276" r="30" fill="#FFD94A" stroke="#1B1720" stroke-width="2.6"/>
      <circle cx="341" cy="276" r="15" fill="#8C5230" stroke="#1B1720" stroke-width="2"/>
      <rect x="116" y="346" width="7" height="58" fill="#52AD56" stroke="#1B1720" stroke-width="1.8"/>
      <circle cx="119" cy="340" r="18" fill="#FFE36E" stroke="#1B1720" stroke-width="2.2"/>
      <circle cx="119" cy="340" r="8" fill="#8C5230" stroke="#1B1720" stroke-width="1.6"/>
      <ellipse cx="200" cy="442" rx="126" ry="22" fill="#D8F8CC" stroke="#1B1720" stroke-width="1.6" opacity="0.9"/>
    `
  },
  {
    id: 'bg_16',
    name: { th: 'ห้องสมุดเวทมนตร์', en: 'Magic Library' },
    svg: `
      <rect width="400" height="370" fill="#FFF0DB"/>
      <rect y="370" width="400" height="130" fill="#D9B48F"/>
      <line x1="0" y1="370" x2="400" y2="370" stroke="#1B1720" stroke-width="2.6"/>
      <rect x="16" y="48" width="104" height="322" rx="6" fill="#8C5F42" stroke="#1B1720" stroke-width="3"/>
      <rect x="280" y="48" width="104" height="322" rx="6" fill="#8C5F42" stroke="#1B1720" stroke-width="3"/>
      <rect x="28" y="84" width="18" height="44" rx="2" fill="#FF8FC4" stroke="#1B1720" stroke-width="1.8"/>
      <rect x="50" y="80" width="16" height="48" rx="2" fill="#8ADBFF" stroke="#1B1720" stroke-width="1.8"/>
      <rect x="70" y="86" width="20" height="42" rx="2" fill="#FFE38A" stroke="#1B1720" stroke-width="1.8"/>
      <rect x="292" y="156" width="20" height="48" rx="2" fill="#C7B2FF" stroke="#1B1720" stroke-width="1.8"/>
      <rect x="316" y="160" width="16" height="44" rx="2" fill="#8CE3B8" stroke="#1B1720" stroke-width="1.8"/>
      <rect x="336" y="152" width="22" height="52" rx="2" fill="#FF9E64" stroke="#1B1720" stroke-width="1.8"/>
      <rect x="28" y="128" width="80" height="8" rx="2" fill="#5E3C26" stroke="#1B1720" stroke-width="1.8"/>
      <rect x="28" y="216" width="80" height="8" rx="2" fill="#5E3C26" stroke="#1B1720" stroke-width="1.8"/>
      <rect x="292" y="204" width="80" height="8" rx="2" fill="#5E3C26" stroke="#1B1720" stroke-width="1.8"/>
      <path d="M150 280 Q200 180 250 280 Z" fill="#FFE6B0" opacity="0.52"/>
      <path d="M200 66 L203 73 L210 74 L203 77 L200 84 L197 77 L190 74 L197 73 Z" fill="#FFE38A" stroke="#1B1720" stroke-width="1.4"/>
      <ellipse cx="200" cy="442" rx="136" ry="26" fill="#B87E8C" stroke="#1B1720" stroke-width="2.6"/>
      <ellipse cx="200" cy="442" rx="112" ry="17" fill="none" stroke="#FFE38A" stroke-width="1.8" stroke-dasharray="6 4"/>
    `
  },
  {
    id: 'bg_17',
    name: { th: 'เวทีสตรีทฮิปฮอป', en: 'Street Hip-Hop Alley' },
    svg: `
      <rect width="400" height="364" fill="#4D4B63"/>
      <rect y="364" width="400" height="136" fill="#6F6C87"/>
      <line x1="0" y1="364" x2="400" y2="364" stroke="#1B1720" stroke-width="2.8"/>
      <rect x="0" y="110" width="120" height="254" fill="#7D5BA6" stroke="#1B1720" stroke-width="2.8"/>
      <path d="M12 146 L52 146 M68 146 L108 146 M26 178 L78 178 M12 292 L58 292 M72 322 L112 322" stroke="#1B1720" stroke-width="1.3" opacity="0.4"/>
      <rect x="280" y="96" width="120" height="268" fill="#5998C5" stroke="#1B1720" stroke-width="2.8"/>
      <path d="M294 134 L340 134 M354 134 L390 134 M308 296 L362 296 M292 328 L334 328" stroke="#1B1720" stroke-width="1.3" opacity="0.4"/>
      <path d="M24 220 Q72 162 110 218" fill="none" stroke="#1B1720" stroke-width="14" stroke-linecap="round"/>
      <path d="M24 220 Q72 162 110 218" fill="none" stroke="#FFE36E" stroke-width="8" stroke-linecap="round"/>
      <circle cx="330" cy="186" r="32" fill="#FF7EB6" stroke="#1B1720" stroke-width="2.6" opacity="0.9"/>
      <rect x="304" y="232" width="52" height="12" rx="6" fill="#7CE0C3" stroke="#1B1720" stroke-width="2.2"/>
      <rect x="128" y="346" width="144" height="18" rx="3" fill="#3B384F" stroke="#1B1720" stroke-width="2.4"/>
      <ellipse cx="200" cy="436" rx="140" ry="24" fill="#8A87A3" stroke="#1B1720" stroke-width="2"/>
      <line x1="0" y1="468" x2="400" y2="468" stroke="#FFE36E" stroke-width="6" stroke-dasharray="28 18"/>
    `
  },
  {
    id: 'bg_18',
    name: { th: 'โถงปราสาทคริสตัล', en: 'Crystal Castle Hall' },
    svg: `
      <rect width="400" height="370" fill="#ECE6FF"/>
      <rect y="370" width="400" height="130" fill="#D5C8FA"/>
      <line x1="0" y1="370" x2="400" y2="370" stroke="#1B1720" stroke-width="2.4"/>
      <path d="M100 370 L100 160 Q200 42 300 160 L300 370 Z" fill="#C9EEFF" stroke="#1B1720" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M106 370 L106 164 Q200 50 294 164 L294 370" fill="none" stroke="#8C7AD6" stroke-width="4.2"/>
      <path d="M132 370 L132 178 Q200 84 268 178 L268 370 Z" fill="#E8F9FF" stroke="#1B1720" stroke-width="1.4" opacity="0.82"/>
      <rect x="28" y="92" width="44" height="278" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.8"/>
      <path d="M42 104 L42 358 M58 104 L58 358" stroke="#8C7AD6" stroke-width="1.8" opacity="0.55"/>
      <rect x="328" y="92" width="44" height="278" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.8"/>
      <path d="M342 104 L342 358 M358 104 L358 358" stroke="#8C7AD6" stroke-width="1.8" opacity="0.55"/>
      <polygon points="160,370 240,370 286,500 114,500" fill="#FF9ED6" stroke="#1B1720" stroke-width="2.4"/>
      <polygon points="172,370 228,370 264,500 136,500" fill="#FFB8DF" stroke="#FFE38A" stroke-width="2.2"/>
      <path d="M200 66 L207 82 L224 84 L211 94 L214 110 L200 101 L186 110 L189 94 L176 84 L193 82 Z" fill="#FFE38A" stroke="#1B1720" stroke-width="2" stroke-linejoin="round"/>
    `
  },
  {
    id: 'bg_19',
    name: { th: 'เมืองหิมะพาสเทล', en: 'Pastel Snow Town' },
    svg: `
      <rect width="400" height="360" fill="#B8DEFF"/>
      <path d="M0 326 Q110 278 210 318 T400 302 L400 500 L0 500 Z" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="36" y="256" width="66" height="66" fill="#FFD6E8" stroke="#1B1720" stroke-width="2.6"/>
      <rect x="58" y="274" width="22" height="22" rx="3" fill="#FFF3B0" stroke="#1B1720" stroke-width="1.8"/>
      <polygon points="26,256 69,216 112,256" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.6" stroke-linejoin="round"/>
      <rect x="304" y="246" width="66" height="72" fill="#E5DCFF" stroke="#1B1720" stroke-width="2.6"/>
      <rect x="326" y="266" width="22" height="22" rx="3" fill="#FFF3B0" stroke="#1B1720" stroke-width="1.8"/>
      <polygon points="294,246 337,204 380,246" fill="#FFFFFF" stroke="#1B1720" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="108,324 126,274 144,324" fill="#A6E3C9" stroke="#1B1720" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="256,318 274,268 292,318" fill="#A6E3C9" stroke="#1B1720" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="84" cy="72" r="5" fill="#FFFFFF" stroke="#1B1720" stroke-width="1.2"/>
      <circle cx="152" cy="116" r="6" fill="#FFFFFF" stroke="#1B1720" stroke-width="1.2"/>
      <circle cx="242" cy="64" r="4.5" fill="#FFFFFF" stroke="#1B1720" stroke-width="1.2"/>
      <circle cx="318" cy="134" r="5.5" fill="#FFFFFF" stroke="#1B1720" stroke-width="1.2"/>
      <circle cx="114" cy="196" r="4" fill="#FFFFFF" stroke="#1B1720" stroke-width="1.2"/>
      <circle cx="286" cy="176" r="4.5" fill="#FFFFFF" stroke="#1B1720" stroke-width="1.2"/>
      <ellipse cx="200" cy="438" rx="134" ry="24" fill="#E6F5FF" stroke="#1B1720" stroke-width="1.6" opacity="0.9"/>
    `
  },
  {
    id: 'bg_20',
    name: { th: 'โลกใต้น้ำปะการัง', en: 'Coral Reef Lagoon' },
    svg: `
      <rect width="400" height="378" fill="#59C3E8"/>
      <rect y="378" width="400" height="122" fill="#F2DCA6"/>
      <path d="M0 378 Q100 366 200 378 T400 374" fill="none" stroke="#1B1720" stroke-width="2.4"/>
      <polygon points="60,0 120,0 176,378 86,378" fill="#FFFFFF" opacity="0.18"/>
      <polygon points="250,0 320,0 264,378 190,378" fill="#FFFFFF" opacity="0.15"/>
      <path d="M36 392 Q28 336 52 316 Q64 342 62 392 Z" fill="#FF8FC4" stroke="#1B1720" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M62 384 Q80 348 92 332 Q96 356 80 388 Z" fill="#FFB8DF" stroke="#1B1720" stroke-width="2" stroke-linejoin="round"/>
      <path d="M324 398 Q314 334 340 310 Q358 342 356 398 Z" fill="#7CE0C3" stroke="#1B1720" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M318 394 Q296 356 292 340 Q288 368 308 396 Z" fill="#A6F0DA" stroke="#1B1720" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="88" cy="212" r="10" fill="rgba(255,255,255,0.22)" stroke="#1B1720" stroke-width="2"/>
      <path d="M83 208 A6 6 0 0 1 88 205" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      <circle cx="102" cy="166" r="7" fill="rgba(255,255,255,0.22)" stroke="#1B1720" stroke-width="1.8"/>
      <circle cx="318" cy="198" r="12" fill="rgba(255,255,255,0.22)" stroke="#1B1720" stroke-width="2"/>
      <path d="M312 193 A7 7 0 0 1 319 189" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      <circle cx="294" cy="126" r="6" fill="rgba(255,255,255,0.22)" stroke="#1B1720" stroke-width="1.6"/>
      <ellipse cx="200" cy="438" rx="126" ry="20" fill="#FFECC2" stroke="#1B1720" stroke-width="1.5" opacity="0.85"/>
    `
  },
  {
    id: 'bg_21',
    name: { th: 'เวทีแกรนด์ฟินาเล่ทองคำ', en: 'Grand Gold Finale' },
    svg: `
      <rect width="400" height="360" fill="#4B2E6B"/>
      <polygon points="150,0 250,0 320,420 80,420" fill="#FFE89E" opacity="0.22"/>
      <path d="M0 0 L120 0 Q90 120 0 220 Z" fill="#C94B7C" stroke="#1B1720" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M0 0 L114 0 Q84 114 0 212" fill="none" stroke="#FFE38A" stroke-width="3.4"/>
      <path d="M400 0 L280 0 Q310 120 400 220 Z" fill="#C94B7C" stroke="#1B1720" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M400 0 L286 0 Q316 114 400 212" fill="none" stroke="#FFE38A" stroke-width="3.4"/>
      <circle cx="72" cy="138" r="6" fill="#FFE38A" stroke="#1B1720" stroke-width="1.6"/>
      <circle cx="328" cy="138" r="6" fill="#FFE38A" stroke="#1B1720" stroke-width="1.6"/>
      <rect y="360" width="400" height="140" fill="#6E3F99"/>
      <line x1="0" y1="360" x2="400" y2="360" stroke="#1B1720" stroke-width="2.6"/>
      <ellipse cx="200" cy="432" rx="176" ry="38" fill="#FFD966" stroke="#1B1720" stroke-width="3.2"/>
      <ellipse cx="200" cy="432" rx="166" ry="33" fill="none" stroke="#FFFFFF" stroke-width="2.8"/>
      <ellipse cx="200" cy="432" rx="134" ry="26" fill="#FFF2B2" stroke="#1B1720" stroke-width="1.6" stroke-dasharray="8 6"/>
      <polygon points="200,46 208,66 230,68 212,82 218,104 200,92 182,104 188,82 170,68 192,66" fill="#FFE88A" stroke="#1B1720" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="104" cy="136" r="6" fill="#FFFFFF" stroke="#1B1720" stroke-width="1.3"/>
      <circle cx="296" cy="136" r="6" fill="#FFFFFF" stroke="#1B1720" stroke-width="1.3"/>
      <circle cx="72" cy="242" r="5" fill="#FF9ED6" stroke="#1B1720" stroke-width="1.3"/>
      <circle cx="328" cy="242" r="5" fill="#9EE6FF" stroke="#1B1720" stroke-width="1.3"/>
    `
  }
];

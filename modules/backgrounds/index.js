/* RuRi Dress Up — Backgrounds Module (Phase 3: 20 Unique Scenes + Transparent PNG) (build# ver 1.01) */
export const MODULE_VERSION = '1.01';

export const ITEMS = [
  /* Phase 1 Preserved IDs (bg_01 - bg_04_transparent) */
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
      <rect x="44" y="64" width="124" height="148" rx="16" fill="#C9EDFF" stroke="#4A3759" stroke-width="4"/>
      <line x1="106" y1="64" x2="106" y2="212" stroke="#4A3759" stroke-width="3"/>
      <line x1="44" y1="138" x2="168" y2="138" stroke="#4A3759" stroke-width="3"/>
      <circle cx="80" cy="100" r="14" fill="#FFFFFF" opacity="0.8"/>
      <circle cx="100" cy="104" r="18" fill="#FFFFFF" opacity="0.8"/>
      <ellipse cx="200" cy="436" rx="146" ry="30" fill="#FFD1E6" stroke="#4A3759" stroke-width="3"/>
      <ellipse cx="200" cy="436" rx="116" ry="20" fill="#FFF0F7"/>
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
      <polygon points="80,0 140,0 240,420 110,420" fill="#FFFFFF" opacity="0.14"/>
      <polygon points="320,0 260,0 160,420 290,420" fill="#FFE680" opacity="0.14"/>
      <ellipse cx="200" cy="434" rx="168" ry="34" fill="#7D4FC2" stroke="#FFE38A" stroke-width="4"/>
      <ellipse cx="200" cy="434" rx="126" ry="22" fill="#B78BFF" opacity="0.65"/>
      <circle cx="62" cy="74" r="6" fill="#FFE88A"/>
      <circle cx="338" cy="96" r="5" fill="#FF9ED6"/>
      <circle cx="110" cy="148" r="4" fill="#9EE6FF"/>
      <circle cx="300" cy="54" r="7" fill="#FFFFFF"/>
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
      <path d="M0 360 Q110 315 210 360 T400 350 L400 500 L0 500 Z" fill="#A2E6B8"/>
      <circle cx="52" cy="84" r="68" fill="#FFC4DF"/>
      <circle cx="110" cy="64" r="48" fill="#FFD9EB"/>
      <circle cx="352" cy="92" r="74" fill="#FFC4DF"/>
      <circle cx="294" cy="66" r="46" fill="#FFD9EB"/>
      <ellipse cx="90" cy="210" rx="8" ry="4" fill="#FF9EC9" transform="rotate(25 90 210)"/>
      <ellipse cx="310" cy="230" rx="8" ry="4" fill="#FF9EC9" transform="rotate(-20 310 230)"/>
      <ellipse cx="200" cy="438" rx="115" ry="22" fill="#D4F8DE"/>
    `
  },
  {
    id: 'bg_04_transparent',
    name: { th: 'พื้นหลังโปร่งใส (PNG)', en: 'Transparent (PNG)' },
    svg: ''
  },

  /* Phase 3 Additions (bg_05 - bg_21: zero gradient IDs to prevent preview collisions) */
  {
    id: 'bg_05',
    name: { th: 'คาเฟ่ขนมหวาน', en: 'Sweet Pastry Cafe' },
    svg: `
      <rect width="400" height="360" fill="#FFF2E5"/>
      <rect y="360" width="400" height="140" fill="#F2D0B8"/>
      <rect x="0" y="0" width="50" height="52" fill="#FF9EC9"/>
      <rect x="50" y="0" width="50" height="52" fill="#FFFFFF"/>
      <rect x="100" y="0" width="50" height="52" fill="#FF9EC9"/>
      <rect x="150" y="0" width="50" height="52" fill="#FFFFFF"/>
      <rect x="200" y="0" width="50" height="52" fill="#FF9EC9"/>
      <rect x="250" y="0" width="50" height="52" fill="#FFFFFF"/>
      <rect x="300" y="0" width="50" height="52" fill="#FF9EC9"/>
      <rect x="350" y="0" width="50" height="52" fill="#FFFFFF"/>
      <path d="M0 52 Q25 74 50 52 Q75 74 100 52 Q125 74 150 52 Q175 74 200 52 Q225 74 250 52 Q275 74 300 52 Q325 74 350 52 Q375 74 400 52" fill="none" stroke="#4A3759" stroke-width="3"/>
      <rect x="28" y="254" width="96" height="114" rx="10" fill="#FFFFFF" stroke="#4A3759" stroke-width="3.2"/>
      <rect x="38" y="276" width="76" height="44" rx="6" fill="#FFE6F2"/>
      <circle cx="58" cy="306" r="10" fill="#FF8FC4"/>
      <circle cx="90" cy="306" r="10" fill="#FFE38A"/>
      <rect x="292" y="138" width="74" height="56" rx="10" fill="#8C6248" stroke="#4A3759" stroke-width="3"/>
      <path d="M306 164 L352 164 M306 178 L338 178" stroke="#FFF2E5" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="200" cy="440" rx="142" ry="26" fill="#FFE3EE" stroke="#4A3759" stroke-width="2.5"/>
    `
  },
  {
    id: 'bg_06',
    name: { th: 'ห้องเรียนอนิเมะ', en: 'Anime Classroom' },
    svg: `
      <rect width="400" height="350" fill="#FFF8E8"/>
      <rect y="350" width="400" height="150" fill="#E6C7A1"/>
      <rect x="18" y="76" width="136" height="168" rx="6" fill="#B8E8FF" stroke="#4A3759" stroke-width="3.5"/>
      <line x1="86" y1="76" x2="86" y2="244" stroke="#4A3759" stroke-width="3"/>
      <line x1="18" y1="160" x2="154" y2="160" stroke="#4A3759" stroke-width="3"/>
      <rect x="188" y="102" width="194" height="122" rx="6" fill="#4C7D68" stroke="#A8744C" stroke-width="8"/>
      <path d="M214 140 L318 140 M214 166 L286 166 M214 192 L342 192" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.75"/>
      <circle cx="348" cy="54" r="22" fill="#FFFFFF" stroke="#4A3759" stroke-width="3"/>
      <line x1="348" y1="54" x2="348" y2="40" stroke="#4A3759" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="348" y1="54" x2="360" y2="58" stroke="#4A3759" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="0" y1="350" x2="400" y2="350" stroke="#4A3759" stroke-width="3"/>
      <line x1="0" y1="406" x2="400" y2="406" stroke="#C7A479" stroke-width="2.2"/>
      <line x1="0" y1="458" x2="400" y2="458" stroke="#C7A479" stroke-width="2.2"/>
    `
  },
  {
    id: 'bg_07',
    name: { th: 'ชายหาดซัมเมอร์', en: 'Summer Beach' },
    svg: `
      <rect width="400" height="270" fill="#8ADBFF"/>
      <rect y="270" width="400" height="90" fill="#4AC4F0"/>
      <rect y="360" width="400" height="140" fill="#FFE6B0"/>
      <circle cx="328" cy="76" r="42" fill="#FFE88A"/>
      <circle cx="328" cy="76" r="54" fill="#FFE88A" opacity="0.35"/>
      <path d="M26 112 Q52 84 82 104 Q112 88 134 114 Z" fill="#FFFFFF"/>
      <path d="M180 78 Q204 56 226 72 Q248 60 264 80 Z" fill="#FFFFFF"/>
      <path d="M0 298 Q50 282 100 298 T200 298 T300 298 T400 298" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.7"/>
      <path d="M0 364 Q90 342 200 364 T400 356 L400 400 L0 400 Z" fill="#FFFFFF" opacity="0.65"/>
      <path d="M24 388 L68 232" stroke="#A8744C" stroke-width="10" stroke-linecap="round"/>
      <path d="M12 246 Q68 192 132 238 Q72 222 12 246 Z" fill="#FF86BE" stroke="#4A3759" stroke-width="3"/>
      <circle cx="340" cy="432" r="14" fill="#FF9ED6" stroke="#4A3759" stroke-width="2.4"/>
    `
  },
  {
    id: 'bg_08',
    name: { th: 'ทุ่งเมฆสายรุ้ง', en: 'Rainbow Cloud Sky' },
    svg: `
      <rect width="400" height="500" fill="#CDEEFF"/>
      <circle cx="200" cy="450" r="260" fill="none" stroke="#FF9ED6" stroke-width="18" opacity="0.85"/>
      <circle cx="200" cy="450" r="242" fill="none" stroke="#FFE38A" stroke-width="18" opacity="0.85"/>
      <circle cx="200" cy="450" r="224" fill="none" stroke="#9BF0C7" stroke-width="18" opacity="0.85"/>
      <circle cx="200" cy="450" r="206" fill="none" stroke="#9DD8FF" stroke-width="18" opacity="0.85"/>
      <circle cx="200" cy="450" r="188" fill="none" stroke="#CBB2FF" stroke-width="18" opacity="0.85"/>
      <circle cx="46" cy="442" r="68" fill="#FFFFFF"/>
      <circle cx="132" cy="456" r="76" fill="#FFFFFF"/>
      <circle cx="242" cy="462" r="82" fill="#FFFFFF"/>
      <circle cx="348" cy="446" r="74" fill="#FFFFFF"/>
      <circle cx="72" cy="112" r="32" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="106" cy="108" r="38" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="140" cy="116" r="26" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="304" cy="96" r="28" fill="#FFFFFF" opacity="0.85"/>
      <circle cx="336" cy="92" r="34" fill="#FFFFFF" opacity="0.85"/>
    `
  },
  {
    id: 'bg_09',
    name: { th: 'ฟลอร์ดิสโก้นีออน', en: 'Neon Disco Floor' },
    svg: `
      <rect width="400" height="360" fill="#2A1E47"/>
      <rect y="360" width="400" height="140" fill="#3B2A63"/>
      <circle cx="200" cy="64" r="34" fill="#E3EBFF" stroke="#4A3759" stroke-width="3"/>
      <line x1="200" y1="0" x2="200" y2="30" stroke="#FFE38A" stroke-width="4"/>
      <path d="M168 64 L232 64 M200 30 L200 98 M176 42 L224 86 M224 42 L176 86" stroke="#8FA8FF" stroke-width="2"/>
      <polygon points="0,0 120,0 260,360 120,360" fill="#FF6EC7" opacity="0.18"/>
      <polygon points="400,0 280,0 140,360 280,360" fill="#63F2FF" opacity="0.18"/>
      <rect x="20" y="384" width="60" height="34" rx="4" fill="#FF6EC7" opacity="0.85"/>
      <rect x="92" y="384" width="60" height="34" rx="4" fill="#FFE36E" opacity="0.85"/>
      <rect x="164" y="384" width="60" height="34" rx="4" fill="#63F2FF" opacity="0.85"/>
      <rect x="236" y="384" width="60" height="34" rx="4" fill="#B68CFF" opacity="0.85"/>
      <rect x="308" y="384" width="60" height="34" rx="4" fill="#7EFFBE" opacity="0.85"/>
      <rect x="52" y="432" width="76" height="36" rx="4" fill="#63F2FF" opacity="0.7"/>
      <rect x="148" y="432" width="96" height="36" rx="4" fill="#FF6EC7" opacity="0.7"/>
      <rect x="262" y="432" width="84" height="36" rx="4" fill="#FFE36E" opacity="0.7"/>
    `
  },
  {
    id: 'bg_10',
    name: { th: 'สตูดิโอซ้อมเต้น', en: 'Dance Studio' },
    svg: `
      <rect width="400" height="352" fill="#F2F0FF"/>
      <rect y="352" width="400" height="148" fill="#E6C9A8"/>
      <rect x="26" y="64" width="348" height="262" rx="10" fill="#DDF3FF" stroke="#8592B8" stroke-width="6"/>
      <polygon points="44,68 124,68 58,322 30,322" fill="#FFFFFF" opacity="0.45"/>
      <polygon points="210,68 258,68 190,322 142,322" fill="#FFFFFF" opacity="0.35"/>
      <line x1="0" y1="286" x2="400" y2="286" stroke="#A8744C" stroke-width="7"/>
      <line x1="0" y1="352" x2="400" y2="352" stroke="#4A3759" stroke-width="3"/>
      <line x1="200" y1="352" x2="200" y2="500" stroke="#C9A882" stroke-width="2.5"/>
      <line x1="100" y1="352" x2="36" y2="500" stroke="#C9A882" stroke-width="2.5"/>
      <line x1="300" y1="352" x2="364" y2="500" stroke="#C9A882" stroke-width="2.5"/>
      <circle cx="64" cy="30" r="9" fill="#FF9ED6"/>
      <circle cx="336" cy="30" r="9" fill="#7CE0C3"/>
    `
  },
  {
    id: 'bg_11',
    name: { th: 'สวนสนุกชิงช้าสวรรค์', en: 'Pastel Theme Park' },
    svg: `
      <rect width="400" height="360" fill="#FFDDF0"/>
      <rect y="360" width="400" height="140" fill="#C4F2D6"/>
      <circle cx="290" cy="186" r="108" fill="none" stroke="#FFFFFF" stroke-width="10"/>
      <circle cx="290" cy="186" r="98" fill="none" stroke="#FF8FC4" stroke-width="4"/>
      <line x1="290" y1="186" x2="226" y2="368" stroke="#4A3759" stroke-width="6"/>
      <line x1="290" y1="186" x2="354" y2="368" stroke="#4A3759" stroke-width="6"/>
      <circle cx="290" cy="78" r="12" fill="#FFE38A" stroke="#4A3759" stroke-width="2.4"/>
      <circle cx="290" cy="294" r="12" fill="#8ADBFF" stroke="#4A3759" stroke-width="2.4"/>
      <circle cx="182" cy="186" r="12" fill="#B79CFF" stroke="#4A3759" stroke-width="2.4"/>
      <circle cx="398" cy="186" r="12" fill="#FF9ED6" stroke="#4A3759" stroke-width="2.4"/>
      <polygon points="34,364 34,264 82,216 130,264 130,364" fill="#FFF0A6" stroke="#4A3759" stroke-width="3"/>
      <path d="M22 264 L82 212 L142 264 Z" fill="#FF86BE" stroke="#4A3759" stroke-width="3"/>
      <ellipse cx="200" cy="438" rx="134" ry="22" fill="#FFF7FB"/>
    `
  },
  {
    id: 'bg_12',
    name: { th: 'ป่าเวทมนตร์หิ่งห้อย', en: 'Mystic Firefly Forest' },
    svg: `
      <rect width="400" height="500" fill="#2B3D54"/>
      <circle cx="312" cy="86" r="38" fill="#FFF4B8"/>
      <rect x="28" y="0" width="38" height="390" fill="#1F2E42"/>
      <rect x="336" y="0" width="44" height="390" fill="#1F2E42"/>
      <circle cx="64" cy="44" r="68" fill="#3B6E68"/>
      <circle cx="348" cy="54" r="78" fill="#3B6E68"/>
      <path d="M0 374 Q120 338 220 374 T400 364 L400 500 L0 500 Z" fill="#3A6E63"/>
      <ellipse cx="200" cy="440" rx="132" ry="24" fill="#6EC2A4" opacity="0.45"/>
      <circle cx="88" cy="184" r="5" fill="#FFE88A"/>
      <circle cx="136" cy="248" r="4" fill="#B6FFE6"/>
      <circle cx="272" cy="166" r="5" fill="#FFE88A"/>
      <circle cx="318" cy="264" r="4.5" fill="#B6FFE6"/>
      <circle cx="114" cy="316" r="4" fill="#FFE88A"/>
      <circle cx="246" cy="322" r="5" fill="#FFE88A"/>
      <ellipse cx="78" cy="414" rx="14" ry="8" fill="#FF8FC4"/>
      <rect x="73" y="420" width="10" height="12" rx="3" fill="#FFF0DB"/>
    `
  },
  {
    id: 'bg_13',
    name: { th: 'ระเบียงดูดาวกาแล็กซี', en: 'Galaxy Balcony' },
    svg: `
      <rect width="400" height="374" fill="#30285C"/>
      <ellipse cx="210" cy="156" rx="164" ry="56" fill="#6F51B8" opacity="0.35" transform="rotate(-18 210 156)"/>
      <circle cx="84" cy="78" r="24" fill="#FFE88A"/>
      <circle cx="92" cy="72" r="21" fill="#30285C"/>
      <circle cx="182" cy="54" r="4" fill="#FFFFFF"/>
      <circle cx="268" cy="88" r="3.5" fill="#FF9ED6"/>
      <circle cx="328" cy="126" r="5" fill="#9EE6FF"/>
      <circle cx="62" cy="196" r="3.5" fill="#FFE88A"/>
      <circle cx="344" cy="238" r="4" fill="#FFFFFF"/>
      <circle cx="144" cy="154" r="3" fill="#9EE6FF"/>
      <rect y="374" width="400" height="126" fill="#514682"/>
      <line x1="0" y1="312" x2="400" y2="312" stroke="#D8C9FF" stroke-width="8"/>
      <line x1="36" y1="312" x2="36" y2="374" stroke="#D8C9FF" stroke-width="5"/>
      <line x1="118" y1="312" x2="118" y2="374" stroke="#D8C9FF" stroke-width="5"/>
      <line x1="200" y1="312" x2="200" y2="374" stroke="#D8C9FF" stroke-width="5"/>
      <line x1="282" y1="312" x2="282" y2="374" stroke="#D8C9FF" stroke-width="5"/>
      <line x1="364" y1="312" x2="364" y2="374" stroke="#D8C9FF" stroke-width="5"/>
    `
  },
  {
    id: 'bg_14',
    name: { th: 'ห้องเกมอาร์เคด', en: 'Retro Arcade Room' },
    svg: `
      <rect width="400" height="360" fill="#2A2042"/>
      <rect y="360" width="400" height="140" fill="#46326E"/>
      <rect x="24" y="138" width="88" height="224" rx="10" fill="#4A3F7A" stroke="#FF7BC6" stroke-width="4"/>
      <rect x="36" y="160" width="64" height="58" rx="6" fill="#6BF0FF"/>
      <rect x="288" y="138" width="88" height="224" rx="10" fill="#4A3F7A" stroke="#7CE0C3" stroke-width="4"/>
      <rect x="300" y="160" width="64" height="58" rx="6" fill="#FFE38A"/>
      <line x1="0" y1="396" x2="400" y2="396" stroke="#FF7BC6" stroke-width="3" opacity="0.65"/>
      <line x1="0" y1="442" x2="400" y2="442" stroke="#6BF0FF" stroke-width="3" opacity="0.65"/>
      <line x1="120" y1="360" x2="40" y2="500" stroke="#B79CFF" stroke-width="2.5" opacity="0.6"/>
      <line x1="200" y1="360" x2="200" y2="500" stroke="#B79CFF" stroke-width="2.5" opacity="0.6"/>
      <line x1="280" y1="360" x2="360" y2="500" stroke="#B79CFF" stroke-width="2.5" opacity="0.6"/>
      <rect x="134" y="42" width="132" height="38" rx="19" fill="none" stroke="#FFE36E" stroke-width="4"/>
    `
  },
  {
    id: 'bg_15',
    name: { th: 'ทุ่งดอกทานตะวัน', en: 'Sunflower Meadow' },
    svg: `
      <rect width="400" height="316" fill="#9EE2FF"/>
      <path d="M0 316 Q110 278 210 316 T400 308 L400 500 L0 500 Z" fill="#A6E69A"/>
      <rect x="52" y="294" width="10" height="96" fill="#52AD56"/>
      <circle cx="57" cy="284" r="28" fill="#FFD94A" stroke="#4A3759" stroke-width="2.4"/>
      <circle cx="57" cy="284" r="14" fill="#8C5230"/>
      <rect x="336" y="286" width="10" height="108" fill="#52AD56"/>
      <circle cx="341" cy="276" r="30" fill="#FFD94A" stroke="#4A3759" stroke-width="2.4"/>
      <circle cx="341" cy="276" r="15" fill="#8C5230"/>
      <rect x="116" y="346" width="7" height="58" fill="#52AD56"/>
      <circle cx="119" cy="340" r="18" fill="#FFE36E" stroke="#4A3759" stroke-width="2"/>
      <circle cx="119" cy="340" r="8" fill="#8C5230"/>
      <ellipse cx="200" cy="442" rx="126" ry="22" fill="#D8F8CC"/>
    `
  },
  {
    id: 'bg_16',
    name: { th: 'ห้องสมุดเวทมนตร์', en: 'Magic Library' },
    svg: `
      <rect width="400" height="370" fill="#FFF0DB"/>
      <rect y="370" width="400" height="130" fill="#D9B48F"/>
      <rect x="16" y="48" width="104" height="322" rx="6" fill="#8C5F42" stroke="#4A3759" stroke-width="3"/>
      <rect x="280" y="48" width="104" height="322" rx="6" fill="#8C5F42" stroke="#4A3759" stroke-width="3"/>
      <rect x="28" y="84" width="18" height="44" fill="#FF8FC4"/>
      <rect x="50" y="80" width="16" height="48" fill="#8ADBFF"/>
      <rect x="70" y="86" width="20" height="42" fill="#FFE38A"/>
      <rect x="292" y="156" width="20" height="48" fill="#C7B2FF"/>
      <rect x="316" y="160" width="16" height="44" fill="#8CE3B8"/>
      <rect x="336" y="152" width="22" height="52" fill="#FF9E64"/>
      <rect x="28" y="216" width="80" height="8" fill="#5E3C26"/>
      <rect x="292" y="216" width="80" height="8" fill="#5E3C26"/>
      <path d="M150 280 Q200 180 250 280 Z" fill="#FFE6B0" opacity="0.5"/>
      <ellipse cx="200" cy="442" rx="136" ry="26" fill="#B87E8C" stroke="#4A3759" stroke-width="2.6"/>
    `
  },
  {
    id: 'bg_17',
    name: { th: 'เวทีสตรีทฮิปฮอป', en: 'Street Hip-Hop Alley' },
    svg: `
      <rect width="400" height="364" fill="#4D4B63"/>
      <rect y="364" width="400" height="136" fill="#6F6C87"/>
      <rect x="0" y="110" width="120" height="254" fill="#7D5BA6"/>
      <rect x="280" y="96" width="120" height="268" fill="#5998C5"/>
      <path d="M24 220 Q72 162 110 218" fill="none" stroke="#FFE36E" stroke-width="10" stroke-linecap="round"/>
      <circle cx="330" cy="186" r="32" fill="#FF7EB6" opacity="0.8"/>
      <rect x="304" y="232" width="52" height="12" rx="6" fill="#7CE0C3"/>
      <rect x="128" y="346" width="144" height="18" fill="#3B384F"/>
      <ellipse cx="200" cy="436" rx="140" ry="24" fill="#8A87A3"/>
      <line x1="0" y1="468" x2="400" y2="468" stroke="#FFE36E" stroke-width="6" stroke-dasharray="28 18"/>
    `
  },
  {
    id: 'bg_18',
    name: { th: 'โถงปราสาทคริสตัล', en: 'Crystal Castle Hall' },
    svg: `
      <rect width="400" height="370" fill="#ECE6FF"/>
      <rect y="370" width="400" height="130" fill="#D5C8FA"/>
      <path d="M100 370 L100 160 Q200 42 300 160 L300 370 Z" fill="#C9EEFF" stroke="#8C7AD6" stroke-width="6"/>
      <path d="M132 370 L132 178 Q200 84 268 178 L268 370 Z" fill="#E8F9FF" opacity="0.8"/>
      <rect x="28" y="92" width="44" height="278" fill="#FFFFFF" stroke="#8C7AD6" stroke-width="3.2"/>
      <rect x="328" y="92" width="44" height="278" fill="#FFFFFF" stroke="#8C7AD6" stroke-width="3.2"/>
      <polygon points="160,370 240,370 286,500 114,500" fill="#FF9ED6"/>
      <polygon points="172,370 228,370 264,500 136,500" fill="#FFB8DF"/>
      <path d="M200 66 L207 82 L224 84 L211 94 L214 110 L200 101 L186 110 L189 94 L176 84 L193 82 Z" fill="#FFE38A" stroke="#4A3759" stroke-width="2"/>
    `
  },
  {
    id: 'bg_19',
    name: { th: 'เมืองหิมะพาสเทล', en: 'Pastel Snow Town' },
    svg: `
      <rect width="400" height="360" fill="#B8DEFF"/>
      <path d="M0 326 Q110 278 210 318 T400 302 L400 500 L0 500 Z" fill="#FFFFFF"/>
      <rect x="36" y="256" width="66" height="66" fill="#FFD6E8" stroke="#4A3759" stroke-width="2.6"/>
      <polygon points="26,256 69,216 112,256" fill="#FFFFFF" stroke="#4A3759" stroke-width="2.6"/>
      <rect x="304" y="246" width="66" height="72" fill="#E5DCFF" stroke="#4A3759" stroke-width="2.6"/>
      <polygon points="294,246 337,204 380,246" fill="#FFFFFF" stroke="#4A3759" stroke-width="2.6"/>
      <circle cx="84" cy="72" r="5" fill="#FFFFFF"/>
      <circle cx="152" cy="116" r="6" fill="#FFFFFF"/>
      <circle cx="242" cy="64" r="4.5" fill="#FFFFFF"/>
      <circle cx="318" cy="134" r="5.5" fill="#FFFFFF"/>
      <circle cx="114" cy="196" r="4" fill="#FFFFFF"/>
      <circle cx="286" cy="176" r="4.5" fill="#FFFFFF"/>
      <ellipse cx="200" cy="438" rx="134" ry="24" fill="#E6F5FF"/>
    `
  },
  {
    id: 'bg_20',
    name: { th: 'โลกใต้น้ำปะการัง', en: 'Coral Reef Lagoon' },
    svg: `
      <rect width="400" height="378" fill="#59C3E8"/>
      <rect y="378" width="400" height="122" fill="#F2DCA6"/>
      <polygon points="60,0 120,0 176,378 86,378" fill="#FFFFFF" opacity="0.16"/>
      <polygon points="250,0 320,0 264,378 190,378" fill="#FFFFFF" opacity="0.14"/>
      <path d="M36 392 Q28 336 52 316 Q64 342 62 392 Z" fill="#FF8FC4" stroke="#4A3759" stroke-width="2.4"/>
      <path d="M324 398 Q314 334 340 310 Q358 342 356 398 Z" fill="#7CE0C3" stroke="#4A3759" stroke-width="2.4"/>
      <circle cx="88" cy="212" r="10" fill="none" stroke="#FFFFFF" stroke-width="3"/>
      <circle cx="102" cy="166" r="7" fill="none" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="318" cy="198" r="12" fill="none" stroke="#FFFFFF" stroke-width="3"/>
      <circle cx="294" cy="126" r="6" fill="none" stroke="#FFFFFF" stroke-width="2.2"/>
      <ellipse cx="200" cy="438" rx="126" ry="20" fill="#FFECC2"/>
    `
  },
  {
    id: 'bg_21',
    name: { th: 'เวทีแกรนด์ฟินาเล่ทองคำ', en: 'Grand Gold Finale' },
    svg: `
      <rect width="400" height="360" fill="#4B2E6B"/>
      <path d="M0 0 L120 0 Q90 120 0 220 Z" fill="#C94B7C" stroke="#FFE38A" stroke-width="4"/>
      <path d="M400 0 L280 0 Q310 120 400 220 Z" fill="#C94B7C" stroke="#FFE38A" stroke-width="4"/>
      <polygon points="150,0 250,0 320,420 80,420" fill="#FFE89E" opacity="0.22"/>
      <rect y="360" width="400" height="140" fill="#6E3F99"/>
      <ellipse cx="200" cy="432" rx="176" ry="38" fill="#FFD966" stroke="#FFFFFF" stroke-width="4"/>
      <ellipse cx="200" cy="432" rx="134" ry="26" fill="#FFF2B2"/>
      <polygon points="200,46 208,66 230,68 212,82 218,104 200,92 182,104 188,82 170,68 192,66" fill="#FFE88A"/>
      <circle cx="104" cy="136" r="6" fill="#FFFFFF"/>
      <circle cx="296" cy="136" r="6" fill="#FFFFFF"/>
      <circle cx="72" cy="242" r="5" fill="#FF9ED6"/>
      <circle cx="328" cy="242" r="5" fill="#9EE6FF"/>
    `
  }
];

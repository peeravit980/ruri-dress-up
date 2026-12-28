/* RuRi Dress Up — Backgrounds Module (Phase 1: 4 Unique Samples incl. Transparent) (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

export const ITEMS = [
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
  }
];

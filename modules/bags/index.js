/* RuRi Dress Up — Bags Module (Phase 1: 4 Unique Samples) (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

export const ITEMS = [
  {
    id: 'bag_01',
    gender: 'nonbinary',
    name: { th: 'ไม่สะพายกระเป๋า', en: 'No Bag' },
    back: '',
    front: ''
  },
  {
    id: 'bag_02',
    gender: 'female',
    name: { th: 'กระเป๋าสะพายหัวใจ', en: 'Heart Crossbody' },
    back: '',
    front: `
      <path d="M178 242 L238 308" fill="none" stroke="{outline}" stroke-width="4" stroke-linecap="round"/>
      <path d="M244 334 C228 320 226 304 238 302 C243 302 244 306 244 306 C244 306 246 302 251 302 C263 304 261 320 244 334 Z"
            fill="#FF7EB6" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
    `
  },
  {
    id: 'bag_03',
    gender: 'male',
    name: { th: 'เป้สะพายหลังสปอร์ต', en: 'Sport Mini Backpack' },
    back: `
      <rect x="148" y="246" width="104" height="80" rx="22" fill="#89C9FF" stroke="{outline}" stroke-width="3.4"/>
      <rect x="164" y="276" width="72" height="32" rx="10" fill="#B5E0FF" stroke="{outline}" stroke-width="2.4"/>
    `,
    front: `
      <path d="M175 242 Q170 278 168 304" fill="none" stroke="#5AA4EA" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M225 242 Q230 278 232 304" fill="none" stroke="#5AA4EA" stroke-width="5.5" stroke-linecap="round"/>
    `
  },
  {
    id: 'bag_04',
    gender: 'nonbinary',
    name: { th: 'กระเป๋าโท้ทแมว', en: 'Kitty Tote Bag' },
    back: '',
    front: `
      <path d="M242 292 Q252 272 262 292" fill="none" stroke="{outline}" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="234" y="294" width="38" height="40" rx="10" fill="#FFF7D6" stroke="{outline}" stroke-width="3"/>
      <circle cx="247" cy="312" r="2.2" fill="{outline}"/>
      <circle cx="259" cy="312" r="2.2" fill="{outline}"/>
      <path d="M250 318 Q253 321 256 318" fill="none" stroke="{outline}" stroke-width="2" stroke-linecap="round"/>
    `
  }
];

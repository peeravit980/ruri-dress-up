/* RuRi Dress Up — Bottoms Module (Phase 1: 5 Unique Samples) (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

export const ITEMS = [
  {
    id: 'bot_01',
    gender: 'female',
    name: { th: 'กระโปรงจีบพาสเทล', en: 'Pleated Pastel Skirt' },
    hip: `
      <path d="M166 310 L234 310 L250 364 Q200 374 150 364 Z"
            fill="#A6D8FF" stroke="{outline}" stroke-width="3.3" stroke-linejoin="round"/>
      <path d="M180 312 L172 365 M194 312 L190 368 M206 312 L210 368 M220 312 L228 365"
            stroke="{outline}" stroke-width="2.1" opacity="0.65"/>
      <rect x="165" y="308" width="70" height="10" rx="5" fill="#FFFFFF" stroke="{outline}" stroke-width="2.4"/>
    `,
    legL: '',
    legR: ''
  },
  {
    id: 'bot_02',
    gender: 'male',
    name: { th: 'กางเกงยีนส์ขายาว', en: 'Classic Denim Jeans' },
    hip: `
      <path d="M166 309 L234 309 L234 334 Q200 342 166 334 Z"
            fill="#6DA4E8" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="165" y="308" width="70" height="9" rx="4" fill="#5184C7" stroke="{outline}" stroke-width="2.4"/>
    `,
    legL: `
      <path d="M170 314 L196 314 L194 402 Q182 406 170 402 Z"
            fill="#6DA4E8" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>
    `,
    legR: `
      <path d="M204 314 L230 314 L230 402 Q218 406 206 402 Z"
            fill="#6DA4E8" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>
    `
  },
  {
    id: 'bot_03',
    gender: 'nonbinary',
    name: { th: 'กางเกงขาสั้นคาร์โก้', en: 'Cargo Shorts' },
    hip: `
      <path d="M166 309 L234 309 L236 332 Q200 338 164 332 Z"
            fill="#9BD4B6" stroke="{outline}" stroke-width="3.2"/>
    `,
    legL: `
      <path d="M168 316 L197 316 L196 362 L166 362 Z"
            fill="#9BD4B6" stroke="{outline}" stroke-width="3.1" stroke-linejoin="round"/>
    `,
    legR: `
      <path d="M203 316 L232 316 L234 362 L204 362 Z"
            fill="#9BD4B6" stroke="{outline}" stroke-width="3.1" stroke-linejoin="round"/>
    `
  },
  {
    id: 'bot_04',
    gender: 'female',
    name: { th: 'กระโปรงพองลูกไม้', en: 'Fluffy Lace Skirt' },
    hip: `
      <path d="M166 310 L234 310 Q258 340 248 368 Q232 378 220 368 Q208 380 200 368 Q192 380 180 368 Q168 378 152 368 Q142 340 166 310 Z"
            fill="#FFD4E9" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M158 358 Q200 370 242 358" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-dasharray="6 4"/>
    `,
    legL: '',
    legR: ''
  },
  {
    id: 'bot_05',
    gender: 'nonbinary',
    name: { th: 'กางเกงวอร์มแถบข้าง', en: 'Sport Track Pants' },
    hip: `
      <path d="M166 309 L234 309 L234 334 Q200 340 166 334 Z"
            fill="#4F4568" stroke="{outline}" stroke-width="3.2"/>
    `,
    legL: `
      <path d="M170 314 L196 314 L194 404 Q182 408 170 404 Z"
            fill="#4F4568" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M175 318 L175 398" stroke="#FFE38A" stroke-width="3.5"/>
    `,
    legR: `
      <path d="M204 314 L230 314 L230 404 Q218 408 206 404 Z"
            fill="#4F4568" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M225 318 L225 398" stroke="#FFE38A" stroke-width="3.5"/>
    `
  }
];

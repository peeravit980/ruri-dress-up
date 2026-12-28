/* RuRi Dress Up — Shoes Module (Phase 1: 4 Unique Samples) (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

export const ITEMS = [
  {
    id: 'shoe_01',
    gender: 'nonbinary',
    name: { th: 'ผ้าใบพาสเทลพื้นขาว', en: 'Pastel Sneakers' },
    left: `
      <path d="M168 412 L195 412 L195 426 Q178 432 162 426 Q160 417 168 412 Z" fill="#FF97C6" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M162 423 L195 423 L195 429 Q178 433 162 429 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.3"/>
    `,
    right: `
      <path d="M205 412 L232 412 Q240 417 238 426 Q222 432 205 426 Z" fill="#FF97C6" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M205 423 L238 423 L238 429 Q222 433 205 429 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.3"/>
    `
  },
  {
    id: 'shoe_02',
    gender: 'female',
    name: { th: 'แมรี่เจนโบว์น่ารัก', en: 'Ribbon Mary Janes' },
    left: `
      <path d="M168 413 L194 413 L195 428 Q176 433 162 426 Q161 418 168 413 Z" fill="#5D4157" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M170 416 L192 416" stroke="#FFE38A" stroke-width="3.2" stroke-linecap="round"/>
    `,
    right: `
      <path d="M206 413 L232 413 Q239 418 238 426 Q224 433 205 428 Z" fill="#5D4157" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M208 416 L230 416" stroke="#FFE38A" stroke-width="3.2" stroke-linecap="round"/>
    `
  },
  {
    id: 'shoe_03',
    gender: 'male',
    name: { th: 'บูทสั้นสตรีทฟ้า', en: 'Sky Short Boots' },
    left: `
      <path d="M168 398 L195 398 L196 427 Q178 432 161 427 Q161 414 168 410 Z" fill="#6BB6FF" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M161 424 L196 424 L196 430 Q178 434 161 430 Z" fill="#4A3759"/>
    `,
    right: `
      <path d="M205 398 L232 398 L232 410 Q239 414 239 427 Q222 432 204 427 Z" fill="#6BB6FF" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M204 424 L239 424 L239 430 Q222 434 204 430 Z" fill="#4A3759"/>
    `
  },
  {
    id: 'shoe_04',
    gender: 'nonbinary',
    name: { th: 'รองเท้าหมีนุ่มฟู', en: 'Cozy Bear Slippers' },
    left: `
      <circle cx="168" cy="410" r="6" fill="#D2A679" stroke="{outline}" stroke-width="2.4"/>
      <circle cx="184" cy="409" r="6" fill="#D2A679" stroke="{outline}" stroke-width="2.4"/>
      <path d="M163 414 Q180 407 196 414 L196 427 Q178 434 159 427 Z" fill="#E3BC93" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
    `,
    right: `
      <circle cx="216" cy="409" r="6" fill="#D2A679" stroke="{outline}" stroke-width="2.4"/>
      <circle cx="232" cy="410" r="6" fill="#D2A679" stroke="{outline}" stroke-width="2.4"/>
      <path d="M204 414 Q220 407 237 414 L241 427 Q222 434 204 427 Z" fill="#E3BC93" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
    `
  }
];

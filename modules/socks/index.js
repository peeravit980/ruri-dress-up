/* RuRi Dress Up — Socks Module (Phase 1: 4 Unique Samples) (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

export const ITEMS = [
  {
    id: 'sock_01',
    gender: 'nonbinary',
    name: { th: 'ข้อสั้นขาวแถบชมพู', en: 'White Ankle Pink Stripe' },
    left: `
      <path d="M172 390 L193 390 L192 418 L172 418 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>
      <path d="M172 396 L193 396" stroke="#FF8FC4" stroke-width="3.2"/>
    `,
    right: `
      <path d="M207 390 L228 390 L228 418 L208 418 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>
      <path d="M207 396 L228 396" stroke="#FF8FC4" stroke-width="3.2"/>
    `
  },
  {
    id: 'sock_02',
    gender: 'female',
    name: { th: 'ถุงเท้าเหนือเข่าลายทาง', en: 'Over-Knee Striped' },
    left: `
      <path d="M171 348 L194 348 L192 418 L172 418 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.7"/>
      <path d="M171 356 L194 356 M171 368 L194 368 M172 380 L193 380" stroke="#B79CFF" stroke-width="4.2"/>
    `,
    right: `
      <path d="M206 348 L229 348 L228 418 L208 418 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.7"/>
      <path d="M206 356 L229 356 M206 368 L229 368 M207 380 L228 380" stroke="#B79CFF" stroke-width="4.2"/>
    `
  },
  {
    id: 'sock_03',
    gender: 'male',
    name: { th: 'ข้อยาวสปอร์ตมิ้นต์', en: 'Mint Crew Sport' },
    left: `
      <path d="M171 372 L194 372 L192 418 L172 418 Z" fill="#D4F7EC" stroke="{outline}" stroke-width="2.6"/>
      <path d="M171 378 L194 378 M171 384 L194 384" stroke="#3FB896" stroke-width="2.8"/>
    `,
    right: `
      <path d="M206 372 L229 372 L228 418 L208 418 Z" fill="#D4F7EC" stroke="{outline}" stroke-width="2.6"/>
      <path d="M206 378 L229 378 M206 384 L229 384" stroke="#3FB896" stroke-width="2.8"/>
    `
  },
  {
    id: 'sock_04',
    gender: 'nonbinary',
    name: { th: 'ปลอกขาอุ่นฟูๆ', en: 'Fluffy Leg Warmers' },
    left: `
      <path d="M170 374 Q182 368 195 374 L197 416 Q182 422 167 416 Z" fill="#FFE6F2" stroke="{outline}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M170 388 Q182 392 195 388 M169 402 Q182 406 196 402" fill="none" stroke="#FFC4DF" stroke-width="3"/>
    `,
    right: `
      <path d="M205 374 Q218 368 230 374 L233 416 Q218 422 203 416 Z" fill="#FFE6F2" stroke="{outline}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M205 388 Q218 392 230 388 M204 402 Q218 406 231 402" fill="none" stroke="#FFC4DF" stroke-width="3"/>
    `
  }
];

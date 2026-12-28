/* RuRi Dress Up — Socks Module (Round C: 20 Hand-Drawn Black Ink Styles) (build# ver 1.02) */
export const MODULE_VERSION = '1.02';

function buildSock(topY, color, trim = null, detailL = '', detailR = '', asymColor = null) {
  const rCol = asymColor || color;
  const makeLeg = (x1, x2, col, detail) => {
    const mid = (x1 + x2) / 2;
    const body = `<path d="M${x1} ${topY} L${x2} ${topY} L${x2 - 1} 418 Q${mid} 422 ${x1 + 1} 418 Z" fill="${col}" stroke="{outline}" stroke-width="2.6" stroke-linejoin="round"/>`;
    const shade = `<path d="M${x2 - 5} ${topY + 2} L${x2 - 1} 418 L${x2 - 6} 418 L${x2 - 8} ${topY + 2} Z" fill="rgba(27,23,32,0.10)"/>`;
    const cuff = `<path d="M${x1 + 4} ${topY + 1} L${x1 + 4} ${topY + 7} M${mid} ${topY + 1} L${mid} ${topY + 7} M${x2 - 4} ${topY + 1} L${x2 - 4} ${topY + 7}" fill="none" stroke="{outline}" stroke-width="1.2" opacity="0.32"/>`;
    const ankle = `<path d="M${x1 + 4} 404 Q${mid} 407 ${x2 - 4} 404" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.48"/>`;
    return `${body}${shade}${cuff}${ankle}${detail}`;
  };
  return {
    left: makeLeg(171, 194, color, `${trim ? trim(171, 194, topY) : ''}${detailL}`),
    right: makeLeg(206, 229, rCol, `${trim ? trim(206, 229, topY) : ''}${detailR}`)
  };
}

export const ITEMS = [
  /* Phase 1 Preserved IDs (sock_01 - sock_04) — Round C Hand-Drawn Black Ink */
  {
    id: 'sock_01',
    gender: 'nonbinary',
    name: { th: 'ข้อสั้นขาวแถบชมพู', en: 'White Ankle Pink Stripe' },
    left: `
      <path d="M172 390 L193 390 L192 418 L172 418 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M188 391 L192 418 L186 418 L185 391 Z" fill="rgba(27,23,32,0.09)"/>
      <path d="M172 396 L193 396" stroke="#FF8FC4" stroke-width="3.2"/>
      <path d="M176 406 Q182 409 189 406" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.45"/>
    `,
    right: `
      <path d="M207 390 L228 390 L228 418 L208 418 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M223 391 L228 418 L222 418 L220 391 Z" fill="rgba(27,23,32,0.09)"/>
      <path d="M207 396 L228 396" stroke="#FF8FC4" stroke-width="3.2"/>
      <path d="M211 406 Q218 409 224 406" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.45"/>
    `
  },
  {
    id: 'sock_02',
    gender: 'female',
    name: { th: 'ถุงเท้าเหนือเข่าลายทาง', en: 'Over-Knee Striped' },
    left: `
      <path d="M171 348 L194 348 L192 418 L172 418 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.7" stroke-linejoin="round"/>
      <path d="M188 349 L192 418 L186 418 L185 349 Z" fill="rgba(27,23,32,0.09)"/>
      <path d="M171 356 L194 356 M171 368 L194 368 M172 380 L193 380" stroke="#B79CFF" stroke-width="4.2"/>
      <path d="M176 404 Q182 407 188 404" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.48"/>
    `,
    right: `
      <path d="M206 348 L229 348 L228 418 L208 418 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.7" stroke-linejoin="round"/>
      <path d="M223 349 L228 418 L222 418 L220 349 Z" fill="rgba(27,23,32,0.09)"/>
      <path d="M206 356 L229 356 M206 368 L229 368 M207 380 L228 380" stroke="#B79CFF" stroke-width="4.2"/>
      <path d="M212 404 Q218 407 224 404" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.48"/>
    `
  },
  {
    id: 'sock_03',
    gender: 'male',
    name: { th: 'ข้อยาวสปอร์ตมิ้นต์', en: 'Mint Crew Sport' },
    left: `
      <path d="M171 372 L194 372 L192 418 L172 418 Z" fill="#D4F7EC" stroke="{outline}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M188 373 L192 418 L186 418 L185 373 Z" fill="rgba(27,23,32,0.10)"/>
      <path d="M171 378 L194 378 M171 384 L194 384" stroke="#3FB896" stroke-width="2.8"/>
      <path d="M176 405 Q182 408 189 405" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.48"/>
    `,
    right: `
      <path d="M206 372 L229 372 L228 418 L208 418 Z" fill="#D4F7EC" stroke="{outline}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M223 373 L228 418 L222 418 L220 373 Z" fill="rgba(27,23,32,0.10)"/>
      <path d="M206 378 L229 378 M206 384 L229 384" stroke="#3FB896" stroke-width="2.8"/>
      <path d="M211 405 Q218 408 224 405" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.48"/>
    `
  },
  {
    id: 'sock_04',
    gender: 'nonbinary',
    name: { th: 'ปลอกขาอุ่นฟูๆ', en: 'Fluffy Leg Warmers' },
    left: `
      <path d="M170 374 Q182 368 195 374 L197 416 Q182 422 167 416 Z" fill="#FFE6F2" stroke="{outline}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M170 388 Q182 392 195 388 M169 402 Q182 406 196 402" fill="none" stroke="#FFC4DF" stroke-width="3"/>
      <path d="M172 391 Q182 395 193 391 M171 405 Q182 409 194 405" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.48"/>
    `,
    right: `
      <path d="M205 374 Q218 368 230 374 L233 416 Q218 422 203 416 Z" fill="#FFE6F2" stroke="{outline}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M205 388 Q218 392 230 388 M204 402 Q218 406 231 402" fill="none" stroke="#FFC4DF" stroke-width="3"/>
      <path d="M207 391 Q218 395 228 391 M206 405 Q218 409 229 405" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.48"/>
    `
  },

  /* Phase 2 Additions (sock_05 - sock_20) */
  {
    id: 'sock_05',
    gender: 'nonbinary',
    name: { th: 'ไม่ใส่ถุงเท้า', en: 'No Socks' },
    left: '',
    right: ''
  },
  {
    id: 'sock_06',
    gender: 'female',
    name: { th: 'ข้อสั้นระบายลูกไม้', en: 'Lace Frill Ankle' },
    ...buildSock(392, '#FFFFFF', (x1, x2, y) => `<path d="M${x1 - 2} ${y} Q${x1 + 3} ${y - 6} ${x1 + 8} ${y} Q${x1 + 13} ${y - 6} ${x1 + 18} ${y} Q${x2 + 1} ${y - 6} ${x2 + 2} ${y}" fill="#FFFFFF" stroke="{outline}" stroke-width="2.1"/>`, `<circle cx="182" cy="404" r="2.2" fill="#FF9ED6"/>`, `<circle cx="218" cy="404" r="2.2" fill="#FF9ED6"/>`)
  },
  {
    id: 'sock_07',
    gender: 'female',
    name: { th: 'ถุงน่องขาวเต็มขา', en: 'White Full Tights' },
    ...buildSock(326, '#FFF9FC', null, `<path d="M182 332 L182 414" stroke="#F0D8E8" stroke-width="2" stroke-dasharray="4 4"/>`, `<path d="M218 332 L218 414" stroke="#F0D8E8" stroke-width="2" stroke-dasharray="4 4"/>`)
  },
  {
    id: 'sock_08',
    gender: 'male',
    name: { th: 'ข้อยาวดำแถบเหลือง', en: 'Black Yellow Stripe' },
    ...buildSock(368, '#413752', (x1, x2, y) => `<path d="M${x1} ${y + 7} L${x2} ${y + 7} M${x1} ${y + 13} L${x2} ${y + 13}" stroke="#FFE38A" stroke-width="3.2"/>`)
  },
  {
    id: 'sock_09',
    gender: 'female',
    name: { th: 'เหนือเข่าโบว์ข้าง', en: 'Bow Thigh High' },
    ...buildSock(344, '#FFD6EA', (x1, x2, y) => `<rect x="${x1 - 1}" y="${y}" width="${x2 - x1 + 2}" height="7" rx="3" fill="#FF86BE" stroke="{outline}" stroke-width="1.8"/>`, `<circle cx="171" cy="348" r="4" fill="#FFFFFF" stroke="{outline}" stroke-width="1.8"/>`, `<circle cx="229" cy="348" r="4" fill="#FFFFFF" stroke="{outline}" stroke-width="1.8"/>`)
  },
  {
    id: 'sock_10',
    gender: 'nonbinary',
    name: { th: 'ถุงเท้าลายจุดฟ้า', en: 'Sky Polka Dots' },
    ...buildSock(374, '#D9F1FF', null, `<circle cx="178" cy="385" r="2.6" fill="#FFFFFF"/><circle cx="187" cy="397" r="2.6" fill="#FFFFFF"/><circle cx="177" cy="408" r="2.6" fill="#FFFFFF"/>`, `<circle cx="214" cy="385" r="2.6" fill="#FFFFFF"/><circle cx="223" cy="397" r="2.6" fill="#FFFFFF"/><circle cx="213" cy="408" r="2.6" fill="#FFFFFF"/>`)
  },
  {
    id: 'sock_11',
    gender: 'nonbinary',
    name: { th: 'ถุงเท้าสลับสีพาสเทล', en: 'Mismatched Duo' },
    ...buildSock(370, '#FFB7D5', (x1, x2, y) => `<path d="M${x1} ${y + 6} L${x2} ${y + 6}" stroke="#FFFFFF" stroke-width="3.5"/>`, `<circle cx="182" cy="396" r="3" fill="#FFE38A"/>`, `<circle cx="218" cy="396" r="3" fill="#FFFFFF"/>`, '#A6D8FF')
  },
  {
    id: 'sock_12',
    gender: 'female',
    name: { th: 'ถุงเท้าลายหัวใจชมพู', en: 'Sweet Heart Print' },
    ...buildSock(366, '#FFFFFF', (x1, x2, y) => `<path d="M${x1} ${y + 5} L${x2} ${y + 5}" stroke="#FF8FC4" stroke-width="3"/>`, `<path d="M182 392 C177 388 177 383 180 383 C181.5 383 182 385 182 385 C182 385 182.5 383 184 383 C187 383 187 388 182 392 Z" fill="#FF72B6"/>`, `<path d="M218 392 C213 388 213 383 216 383 C217.5 383 218 385 218 385 C218 385 218.5 383 220 383 C223 383 223 388 218 392 Z" fill="#FF72B6"/>`)
  },
  {
    id: 'sock_13',
    gender: 'male',
    name: { th: 'ถุงเท้าลายตารางสเก็ต', en: 'Checkered Skate' },
    ...buildSock(370, '#FFFFFF', null, `<rect x="172" y="376" width="7" height="7" fill="#4A3759"/><rect x="186" y="376" width="7" height="7" fill="#4A3759"/><rect x="179" y="383" width="7" height="7" fill="#4A3759"/><rect x="172" y="390" width="7" height="7" fill="#4A3759"/><rect x="186" y="390" width="7" height="7" fill="#4A3759"/>`, `<rect x="207" y="376" width="7" height="7" fill="#4A3759"/><rect x="221" y="376" width="7" height="7" fill="#4A3759"/><rect x="214" y="383" width="7" height="7" fill="#4A3759"/><rect x="207" y="390" width="7" height="7" fill="#4A3759"/><rect x="221" y="390" width="7" height="7" fill="#4A3759"/>`)
  },
  {
    id: 'sock_14',
    gender: 'female',
    name: { th: 'เหนือเข่าลายแมวเหมียว', en: 'Kitty Ear Thigh High' },
    ...buildSock(352, '#4A3759', (x1, x2, y) => `<polygon points="${x1 + 2},${y} ${x1 + 6},${y - 8} ${x1 + 11},${y}" fill="#4A3759"/><polygon points="${x2 - 11},${y} ${x2 - 6},${y - 8} ${x2 - 2},${y}" fill="#4A3759"/>`, `<circle cx="179" cy="364" r="1.8" fill="#FFE38A"/><circle cx="186" cy="364" r="1.8" fill="#FFE38A"/>`, `<circle cx="214" cy="364" r="1.8" fill="#FFE38A"/><circle cx="221" cy="364" r="1.8" fill="#FFE38A"/>`)
  },
  {
    id: 'sock_15',
    gender: 'nonbinary',
    name: { th: 'ถุงเท้ารุ้งพาสเทล', en: 'Pastel Rainbow Crew' },
    ...buildSock(366, '#FFFFFF', (x1, x2, y) => `<path d="M${x1} ${y + 6} L${x2} ${y + 6}" stroke="#FF97C6" stroke-width="5"/><path d="M${x1} ${y + 12} L${x2} ${y + 12}" stroke="#FFE38A" stroke-width="5"/><path d="M${x1} ${y + 18} L${x2} ${y + 18}" stroke="#8FE3C4" stroke-width="5"/><path d="M${x1} ${y + 24} L${x2} ${y + 24}" stroke="#9DD8FF" stroke-width="5"/>`)
  },
  {
    id: 'sock_16',
    gender: 'male',
    name: { th: 'ข้อยาวกรมท่าคลาสสิก', en: 'Navy Classic Crew' },
    ...buildSock(368, '#4E6299', (x1, x2, y) => `<path d="M${x1} ${y + 8} L${x2} ${y + 8}" stroke="#FFFFFF" stroke-width="2.6"/><path d="M${x1} ${y + 13} L${x2} ${y + 13}" stroke="#FF8FC4" stroke-width="2.2"/>`)
  },
  {
    id: 'sock_17',
    gender: 'female',
    name: { th: 'ถุงน่องตาข่ายน่ารัก', en: 'Cute Mesh Tights' },
    ...buildSock(336, '#F7EBFF', null, `<path d="M172 344 L192 368 M192 344 L172 368 M172 372 L192 396 M192 372 L172 396" stroke="#8C74A6" stroke-width="1.5" opacity="0.65"/>`, `<path d="M208 344 L228 368 M228 344 L208 368 M208 372 L228 396 M228 372 L208 396" stroke="#8C74A6" stroke-width="1.5" opacity="0.65"/>`)
  },
  {
    id: 'sock_18',
    gender: 'nonbinary',
    name: { th: 'ปลอกขาสตรีทยีนส์', en: 'Denim Leg Warmers' },
    left: `<path d="M170 368 L195 368 L198 416 Q182 422 166 416 Z" fill="#82B6ED" stroke="{outline}" stroke-width="2.7" stroke-linejoin="round"/><path d="M170 384 L195 384 M168 402 L197 402" stroke="#FFE38A" stroke-width="2" stroke-dasharray="4 3"/>`,
    right: `<path d="M205 368 L230 368 L234 416 Q218 422 202 416 Z" fill="#82B6ED" stroke="{outline}" stroke-width="2.7" stroke-linejoin="round"/><path d="M205 384 L230 384 M203 402 L232 402" stroke="#FFE38A" stroke-width="2" stroke-dasharray="4 3"/>`
  },
  {
    id: 'sock_19',
    gender: 'male',
    name: { th: 'ข้อสั้นสปอร์ตส้มพีช', en: 'Peach Run Ankle' },
    ...buildSock(394, '#FFDEC9', (x1, x2, y) => `<path d="M${x1} ${y + 5} L${x2} ${y + 5}" stroke="#FF8C66" stroke-width="3.6"/>`)
  },
  {
    id: 'sock_20',
    gender: 'female',
    name: { th: 'ถุงเท้ายาวลายดาวทอง', en: 'Gold Star Long' },
    ...buildSock(348, '#C8B8FF', (x1, x2, y) => `<path d="M${x1} ${y + 5} L${x2} ${y + 5}" stroke="#FFE38A" stroke-width="3.4"/>`, `<path d="M182 372 L184 377 L189 377 L185 380 L186 385 L182 382 L178 385 L179 380 L175 377 L180 377 Z" fill="#FFE88A"/>`, `<path d="M218 372 L220 377 L225 377 L221 380 L222 385 L218 382 L214 385 L215 380 L211 377 L216 377 Z" fill="#FFE88A"/>`)
  }
];

/* RuRi Dress Up — Hair Module (Phase 1: 5 Unique Styles) (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

export const ITEMS = [
  {
    id: 'hair_01',
    gender: 'female',
    name: { th: 'บ๊อบพาสเทลปอยนุ่ม', en: 'Soft Pastel Bob' },
    back: `
      <path d="M116 155 C112 96 288 96 284 155 L290 242 Q256 260 200 256 Q144 260 110 242 Z"
            fill="{hairShadow}" stroke="{outline}" stroke-width="3.6" stroke-linejoin="round"/>
    `,
    front: `
      <path d="M122 178 C114 96 286 96 278 178 L272 224 Q260 218 258 182 Q242 152 224 146 Q212 162 200 144 Q188 162 176 146 Q158 152 142 182 Q140 218 128 224 Z"
            fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M150 118 Q200 100 250 118" fill="none" stroke="{hairHighlight}" stroke-width="7" stroke-linecap="round" opacity="0.65"/>
      <path d="M200 94 Q212 72 226 84" fill="none" stroke="{outline}" stroke-width="3.4" stroke-linecap="round"/>
    `
  },
  {
    id: 'hair_02',
    gender: 'male',
    name: { th: 'สั้นชี้เท่ไอดอล', en: 'Idol Spiky Short' },
    back: `
      <path d="M126 154 C122 94 278 94 274 154 L264 202 Q200 214 136 202 Z"
            fill="{hairShadow}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>
    `,
    front: `
      <path d="M122 172 L114 142 L134 130 Q144 88 200 84 Q256 88 266 130 L286 142 L278 172 L262 160 L254 190 L240 152 L222 164 L214 140 L198 164 L182 138 L170 162 L152 148 L142 188 L134 158 Z"
            fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M154 114 Q200 98 244 112" fill="none" stroke="{hairHighlight}" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
    `
  },
  {
    id: 'hair_03',
    gender: 'female',
    name: { th: 'ทวินเทลโบว์คู่', en: 'Ribbon Twin Tails' },
    back: `
      <path d="M118 148 Q74 158 76 232 Q78 272 108 270 Q130 264 128 214 Z"
            fill="{hair}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M282 148 Q326 158 324 232 Q322 272 292 270 Q270 264 272 214 Z"
            fill="{hair}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M124 150 C122 92 278 92 276 150 L270 218 Q200 226 130 218 Z"
            fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>
    `,
    front: `
      <path d="M126 170 C118 90 282 90 274 170 Q258 146 238 148 Q222 134 206 152 Q196 132 182 150 Q162 140 144 154 Z"
            fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>
      <circle cx="116" cy="146" r="10" fill="#FFE38A" stroke="{outline}" stroke-width="2.8"/>
      <circle cx="284" cy="146" r="10" fill="#FFE38A" stroke="{outline}" stroke-width="2.8"/>
      <path d="M150 116 Q200 102 250 116" fill="none" stroke="{hairHighlight}" stroke-width="6.5" stroke-linecap="round" opacity="0.65"/>
    `
  },
  {
    id: 'hair_04',
    gender: 'nonbinary',
    name: { th: 'วูล์ฟคัตประบ่า', en: 'Trendy Wolf Cut' },
    back: `
      <path d="M120 154 C114 90 286 90 280 154 L298 228 L272 238 L286 276 L248 264 L200 278 L152 264 L114 276 L128 238 L102 228 Z"
            fill="{hairShadow}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/>
    `,
    front: `
      <path d="M122 178 C114 94 286 94 278 178 L272 216 L256 176 L246 146 Q226 164 214 142 Q200 166 184 140 Q166 164 152 146 L142 180 L128 216 Z"
            fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M148 118 Q200 104 252 118" fill="none" stroke="{hairHighlight}" stroke-width="6" stroke-linecap="round" opacity="0.55"/>
    `
  },
  {
    id: 'hair_05',
    gender: 'nonbinary',
    name: { th: 'ดังโงะคู่หูหมี', en: 'Twin Space Buns' },
    back: `
      <circle cx="132" cy="100" r="28" fill="{hair}" stroke="{outline}" stroke-width="3.5"/>
      <circle cx="268" cy="100" r="28" fill="{hair}" stroke="{outline}" stroke-width="3.5"/>
      <circle cx="128" cy="92" r="9" fill="{hairHighlight}" opacity="0.45"/>
      <circle cx="264" cy="92" r="9" fill="{hairHighlight}" opacity="0.45"/>
      <path d="M126 156 C126 98 274 98 274 156 L268 214 Q200 224 132 214 Z"
            fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>
    `,
    front: `
      <path d="M126 174 C120 96 280 96 274 174 Q256 146 234 152 Q218 134 200 156 Q182 134 166 152 Q144 146 126 174 Z"
            fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M152 118 Q200 104 248 118" fill="none" stroke="{hairHighlight}" stroke-width="6.5" stroke-linecap="round" opacity="0.65"/>
    `
  }
];

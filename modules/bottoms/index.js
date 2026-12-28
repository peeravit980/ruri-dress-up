/* RuRi Dress Up — Bottoms Module (Round C: 45 Hand-Drawn Black Ink Styles -> 50 x 45 = 2,250 Combos!) (build# ver 1.02) */
export const MODULE_VERSION = '1.02';

function skirt(col, hemY = 364, detail = '', belt = '') {
  return {
    hip: `<path d="M166 310 L234 310 L250 ${hemY} Q200 ${hemY + 12} 150 ${hemY} Z" fill="${col}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M166 310 L234 310 L237 324 Q200 330 163 324 Z" fill="rgba(27,23,32,0.11)"/><path d="M153 ${hemY - 7} Q200 ${hemY + 4} 247 ${hemY - 7}" fill="none" stroke="{outline}" stroke-width="1.35" stroke-dasharray="4 3" opacity="0.45"/><path d="M174 334 L168 ${hemY - 8} M226 334 L232 ${hemY - 8}" fill="none" stroke="{outline}" stroke-width="1.45" stroke-linecap="round" opacity="0.48"/>${detail}${belt}`,
    legL: '',
    legR: ''
  };
}

function shorts(col, hemY = 360, detailHip = '', detailL = '', detailR = '') {
  return {
    hip: `<path d="M166 309 L234 309 L236 332 Q200 338 164 332 Z" fill="${col}" stroke="{outline}" stroke-width="3.2"/><path d="M166 309 L234 309 L235 320 Q200 325 165 320 Z" fill="rgba(27,23,32,0.11)"/>${detailHip}`,
    legL: `<path d="M168 316 L197 316 L196 ${hemY} L166 ${hemY} Z" fill="${col}" stroke="{outline}" stroke-width="3.1" stroke-linejoin="round"/><path d="M167 ${hemY - 6} L196 ${hemY - 6}" fill="none" stroke="{outline}" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.45"/><path d="M174 334 Q180 338 186 336" fill="none" stroke="{outline}" stroke-width="1.45" stroke-linecap="round" opacity="0.5"/>${detailL}`,
    legR: `<path d="M203 316 L232 316 L234 ${hemY} L204 ${hemY} Z" fill="${col}" stroke="{outline}" stroke-width="3.1" stroke-linejoin="round"/><path d="M204 ${hemY - 6} L233 ${hemY - 6}" fill="none" stroke="{outline}" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.45"/><path d="M226 334 Q220 338 214 336" fill="none" stroke="{outline}" stroke-width="1.45" stroke-linecap="round" opacity="0.5"/>${detailR}`
  };
}

function pants(col, detailHip = '', detailL = '', detailR = '', flare = 0) {
  return {
    hip: `<path d="M166 309 L234 309 L234 334 Q200 342 166 334 Z" fill="${col}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M166 309 L234 309 L234 321 Q200 327 166 321 Z" fill="rgba(27,23,32,0.11)"/><path d="M200 318 L200 334" fill="none" stroke="{outline}" stroke-width="1.45" stroke-linecap="round" opacity="0.5"/>${detailHip}`,
    legL: `<path d="M170 314 L196 314 L${194 + flare} 404 Q182 408 ${170 - flare} 404 Z" fill="${col}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M175 358 Q182 362 189 358 M174 394 Q182 397 190 394" fill="none" stroke="{outline}" stroke-width="1.45" stroke-linecap="round" opacity="0.5"/>${detailL}`,
    legR: `<path d="M204 314 L230 314 L${230 + flare} 404 Q218 408 ${206 - flare} 404 Z" fill="${col}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M211 358 Q218 362 225 358 M210 394 Q218 397 226 394" fill="none" stroke="{outline}" stroke-width="1.45" stroke-linecap="round" opacity="0.5"/>${detailR}`
  };
}

const beltBand = (col) => `<rect x="165" y="308" width="70" height="9" rx="4" fill="${col}" stroke="{outline}" stroke-width="2.4"/><path d="M172 312.5 L228 312.5" fill="none" stroke="{outline}" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.4"/>`;
const pleats = `<path d="M180 312 L172 365 M194 312 L190 368 M206 312 L210 368 M220 312 L228 365" stroke="{outline}" stroke-width="2.1" stroke-linecap="round" opacity="0.65"/><path d="M183 318 L178 360 M217 318 L222 360" stroke="{outline}" stroke-width="1.2" opacity="0.32"/>`;

export const ITEMS = [
  /* Phase 1 Preserved IDs (bot_01 - bot_05) — Round C Hand-Drawn Black Ink */
  {
    id: 'bot_01',
    gender: 'female',
    name: { th: 'กระโปรงจีบพาสเทล', en: 'Pleated Pastel Skirt' },
    hip: `
      <path d="M166 310 L234 310 L250 364 Q200 374 150 364 Z" fill="#A6D8FF" stroke="{outline}" stroke-width="3.3" stroke-linejoin="round"/>
      <path d="M166 310 L234 310 L237 325 Q200 331 163 325 Z" fill="rgba(27,23,32,0.11)"/>
      <path d="M180 312 L172 365 M194 312 L190 368 M206 312 L210 368 M220 312 L228 365" stroke="{outline}" stroke-width="2.1" stroke-linecap="round" opacity="0.65"/>
      <path d="M153 358 Q200 368 247 358" fill="none" stroke="{outline}" stroke-width="1.35" stroke-dasharray="4 3" opacity="0.45"/>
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
      <path d="M166 309 L234 309 L234 334 Q200 342 166 334 Z" fill="#6DA4E8" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M166 309 L234 309 L234 321 Q200 327 166 321 Z" fill="rgba(27,23,32,0.11)"/>
      <path d="M200 317 L200 335" fill="none" stroke="{outline}" stroke-width="1.45" opacity="0.5"/>
      <rect x="165" y="308" width="70" height="9" rx="4" fill="#5184C7" stroke="{outline}" stroke-width="2.4"/>
    `,
    legL: `<path d="M170 314 L196 314 L194 402 Q182 406 170 402 Z" fill="#6DA4E8" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M175 358 Q182 362 189 358 M172 396 L192 396" fill="none" stroke="{outline}" stroke-width="1.4" opacity="0.5"/>`,
    legR: `<path d="M204 314 L230 314 L230 402 Q218 406 206 402 Z" fill="#6DA4E8" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M211 358 Q218 362 225 358 M208 396 L228 396" fill="none" stroke="{outline}" stroke-width="1.4" opacity="0.5"/>`
  },
  {
    id: 'bot_03',
    gender: 'nonbinary',
    name: { th: 'กางเกงขาสั้นคาร์โก้', en: 'Cargo Shorts' },
    hip: `<path d="M166 309 L234 309 L236 332 Q200 338 164 332 Z" fill="#9BD4B6" stroke="{outline}" stroke-width="3.2"/><path d="M166 309 L234 309 L235 320 Q200 325 165 320 Z" fill="rgba(27,23,32,0.11)"/>`,
    legL: `<path d="M168 316 L197 316 L196 362 L166 362 Z" fill="#9BD4B6" stroke="{outline}" stroke-width="3.1" stroke-linejoin="round"/><path d="M170 336 L181 336 L181 349 L170 349 Z" fill="rgba(27,23,32,0.08)" stroke="{outline}" stroke-width="1.4"/><path d="M168 356 L195 356" fill="none" stroke="{outline}" stroke-width="1.35" stroke-dasharray="3 3" opacity="0.45"/>`,
    legR: `<path d="M203 316 L232 316 L234 362 L204 362 Z" fill="#9BD4B6" stroke="{outline}" stroke-width="3.1" stroke-linejoin="round"/><path d="M219 336 L230 336 L230 349 L219 349 Z" fill="rgba(27,23,32,0.08)" stroke="{outline}" stroke-width="1.4"/><path d="M205 356 L232 356" fill="none" stroke="{outline}" stroke-width="1.35" stroke-dasharray="3 3" opacity="0.45"/>`
  },
  {
    id: 'bot_04',
    gender: 'female',
    name: { th: 'กระโปรงพองลูกไม้', en: 'Fluffy Lace Skirt' },
    hip: `
      <path d="M166 310 L234 310 Q258 340 248 368 Q232 378 220 368 Q208 380 200 368 Q192 380 180 368 Q168 378 152 368 Q142 340 166 310 Z"
            fill="#FFD4E9" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M166 310 L234 310 L238 326 Q200 332 162 326 Z" fill="rgba(27,23,32,0.11)"/>
      <path d="M174 330 Q168 352 166 364 M200 326 L200 364 M226 330 Q232 352 234 364" fill="none" stroke="{outline}" stroke-width="1.45" stroke-linecap="round" opacity="0.45"/>
      <path d="M158 358 Q200 370 242 358" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-dasharray="6 4"/>
    `,
    legL: '',
    legR: ''
  },
  {
    id: 'bot_05',
    gender: 'nonbinary',
    name: { th: 'กางเกงวอร์มแถบข้าง', en: 'Sport Track Pants' },
    hip: `<path d="M166 309 L234 309 L234 334 Q200 340 166 334 Z" fill="#4F4568" stroke="{outline}" stroke-width="3.2"/><path d="M166 309 L234 309 L234 320 Q200 325 166 320 Z" fill="rgba(27,23,32,0.14)"/>`,
    legL: `<path d="M170 314 L196 314 L194 404 Q182 408 170 404 Z" fill="#4F4568" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M175 318 L175 398" stroke="#FFE38A" stroke-width="3.5"/><path d="M179 358 Q185 362 191 358" fill="none" stroke="{outline}" stroke-width="1.4" opacity="0.5"/>`,
    legR: `<path d="M204 314 L230 314 L230 404 Q218 408 206 404 Z" fill="#4F4568" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M225 318 L225 398" stroke="#FFE38A" stroke-width="3.5"/><path d="M209 358 Q215 362 221 358" fill="none" stroke="{outline}" stroke-width="1.4" opacity="0.5"/>`
  },

  /* Group A: Skirts (bot_06 - bot_20) */
  { id: 'bot_06', gender: 'female', name: { th: 'กระโปรงจีบชมพูสตรอว์ฯ', en: 'Pink Pleat Skirt' }, ...skirt('#FF9EC9', 362, pleats, beltBand('#FFFFFF')) },
  { id: 'bot_07', gender: 'female', name: { th: 'กระโปรงลายสก๊อตแดง', en: 'Red Plaid Skirt' }, ...skirt('#FF7B8E', 364, `<path d="M162 336 L238 336 M156 352 L244 352 M186 312 L182 366 M214 312 L218 366" stroke="#A63248" stroke-width="3.5" opacity="0.7"/>`, beltBand('#4A3759')) },
  { id: 'bot_08', gender: 'female', name: { th: 'กระโปรงเทนนิสขาว', en: 'White Tennis Skirt' }, ...skirt('#FFFFFF', 356, `${pleats}<path d="M154 348 Q200 356 246 348" fill="none" stroke="#7CE0C3" stroke-width="4.5"/>`) },
  { id: 'bot_09', gender: 'female', name: { th: 'กระโปรงยาวเจ้าหญิงฟ้า', en: 'Long Fairy Skirt' }, ...skirt('#B8E5FF', 392, `<path d="M152 374 Q200 384 248 374" fill="none" stroke="#FFFFFF" stroke-width="5"/>`, beltBand('#FFE38A')) },
  { id: 'bot_10', gender: 'female', name: { th: 'กระโปรงชั้นทูทู่ม่วง', en: 'Violet Tutu Skirt' }, ...skirt('#C7B2FF', 368, `<path d="M158 336 Q200 348 242 336 M152 354 Q200 366 248 354" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>`) },
  { id: 'bot_11', gender: 'female', name: { th: 'กระโปรงยีนส์กระดุมหน้า', en: 'Button Denim Skirt' }, ...skirt('#78ACEA', 358, `<circle cx="200" cy="324" r="3" fill="#FFE38A"/><circle cx="200" cy="340" r="3" fill="#FFE38A"/><circle cx="200" cy="354" r="3" fill="#FFE38A"/>`, beltBand('#5184C7')) },
  { id: 'bot_12', gender: 'female', name: { th: 'กระโปรงลายสก๊อตเขียว', en: 'Mint Plaid Skirt' }, ...skirt('#8CE5C4', 364, `<path d="M162 336 L238 336 M156 352 L244 352 M186 312 L182 366 M214 312 L218 366" stroke="#3F9E7B" stroke-width="3.4" opacity="0.7"/>`, beltBand('#FFFFFF')) },
  { id: 'bot_13', gender: 'female', name: { th: 'กระโปรงไอดอลเข็มขัดดาว', en: 'Idol Star Skirt' }, ...skirt('#4A3759', 360, `<path d="M156 350 Q200 360 244 350" fill="none" stroke="#FF8FC4" stroke-width="5"/>`, `${beltBand('#FFE38A')}<circle cx="200" cy="312" r="5" fill="#FF8FC4" stroke="{outline}" stroke-width="1.6"/>`) },
  { id: 'bot_14', gender: 'female', name: { th: 'กระโปรงระบายชั้นเหลือง', en: 'Lemon Tiered Skirt' }, ...skirt('#FFF0A6', 376, `<path d="M160 336 Q200 344 240 336 M156 356 Q200 364 244 356" fill="none" stroke="#FFD166" stroke-width="4"/>`) },
  { id: 'bot_15', gender: 'female', name: { th: 'กระโปรงลายจุดชมพู', en: 'Polka Dot Skirt' }, ...skirt('#FFB7D5', 362, `<circle cx="176" cy="336" r="4" fill="#FFFFFF"/><circle cx="200" cy="348" r="4" fill="#FFFFFF"/><circle cx="224" cy="336" r="4" fill="#FFFFFF"/><circle cx="170" cy="356" r="4" fill="#FFFFFF"/><circle cx="230" cy="356" r="4" fill="#FFFFFF"/>`) },
  { id: 'bot_16', gender: 'nonbinary', name: { th: 'กระโปรงกางเกงพีช', en: 'Peach Skort' }, ...skirt('#FFC9B5', 354, `<line x1="200" y1="322" x2="200" y2="358" stroke="{outline}" stroke-width="2" opacity="0.5"/>`, beltBand('#FFFFFF')) },
  { id: 'bot_17', gender: 'female', name: { th: 'กระโปรงกำมะหยี่เบอร์รี่', en: 'Berry Velvet Skirt' }, ...skirt('#9E5B88', 368, `<path d="M160 356 Q200 366 240 356" fill="none" stroke="#FFE38A" stroke-width="3.5" stroke-dasharray="5 3"/>`) },
  { id: 'bot_18', gender: 'female', name: { th: 'กระโปรงแมททีเรียลกิโมโน', en: 'Hakama Long Skirt' }, ...skirt('#B84B6E', 398, `<path d="M178 312 L170 398 M200 312 L200 402 M222 312 L230 398" stroke="#7A2943" stroke-width="2.6"/>`, beltBand('#FFE38A')) },
  { id: 'bot_19', gender: 'female', name: { th: 'กระโปรงสายรุ้งชั้น', en: 'Rainbow Tier Skirt' }, ...skirt('#FFFFFF', 370, `<path d="M162 326 L238 326" stroke="#FF97C6" stroke-width="11"/><path d="M158 340 L242 340" stroke="#FFE38A" stroke-width="11"/><path d="M154 354 L246 354" stroke="#8FE3C4" stroke-width="11"/><path d="M151 365 L249 365" stroke="#9DD8FF" stroke-width="8"/>`) },
  { id: 'bot_20', gender: 'nonbinary', name: { th: 'กระโปรงผ้าคลุมนักเวท', en: 'Starry Mage Skirt' }, ...skirt('#5F4F9E', 378, `<circle cx="176" cy="346" r="3" fill="#FFE88A"/><circle cx="222" cy="340" r="3.5" fill="#FFE88A"/><circle cx="198" cy="364" r="3" fill="#9EE6FF"/>`, beltBand('#FFE38A')) },

  /* Group B: Shorts (bot_21 - bot_30) */
  { id: 'bot_21', gender: 'male', name: { th: 'ขาสั้นยีนส์พับขา', en: 'Cuffed Denim Shorts' }, ...shorts('#7AAEF0', 356, beltBand('#5184C7'), `<rect x="165" y="349" width="32" height="7" rx="3" fill="#B5D8FF" stroke="{outline}" stroke-width="2"/>`, `<rect x="203" y="349" width="32" height="7" rx="3" fill="#B5D8FF" stroke="{outline}" stroke-width="2"/>`) },
  { id: 'bot_22', gender: 'nonbinary', name: { th: 'ขาสั้นสปอร์ตดำ', en: 'Sport Runner Shorts' }, ...shorts('#453D54', 350, `<path d="M166 312 L234 312" stroke="#FFFFFF" stroke-width="4"/>`, `<path d="M170 318 L170 348" stroke="#FFFFFF" stroke-width="3"/>`, `<path d="M230 318 L230 348" stroke="#FFFFFF" stroke-width="3"/>`) },
  { id: 'bot_23', gender: 'male', name: { th: 'ขาสั้นกากีนักสำรวจ', en: 'Khaki Scout Shorts' }, ...shorts('#D9C096', 362, beltBand('#8E5A3E'), `<rect x="170" y="330" width="12" height="14" rx="2" fill="#C4A576" stroke="{outline}" stroke-width="1.8"/>`, `<rect x="218" y="330" width="12" height="14" rx="2" fill="#C4A576" stroke="{outline}" stroke-width="1.8"/>`) },
  { id: 'bot_24', gender: 'female', name: { th: 'กางเกงฟักทองชมพู', en: 'Puff Pumpkin Shorts' }, ...shorts('#FFD1E6', 354, beltBand('#FF86BE')) },
  { id: 'bot_25', gender: 'nonbinary', name: { th: 'ขาสั้นลาเวนเดอร์', en: 'Lilac Chill Shorts' }, ...shorts('#C8B8FF', 352, `<circle cx="200" cy="316" r="4" fill="#FFFFFF"/>`) },
  { id: 'bot_26', gender: 'male', name: { th: 'ขาสั้นบาสเก็ตบอลแดง', en: 'Hoops Red Shorts' }, ...shorts('#FF7B8E', 364, beltBand('#FFFFFF'), `<path d="M168 358 L196 358" stroke="#FFFFFF" stroke-width="4"/>`, `<path d="M204 358 L232 358" stroke="#FFFFFF" stroke-width="4"/>`) },
  { id: 'bot_27', gender: 'nonbinary', name: { th: 'ขาสั้นเอี๊ยมยีนส์', en: 'Denim Shortalls' }, ...shorts('#6DA4E8', 354, `<rect x="174" y="302" width="12" height="14" fill="#6DA4E8" stroke="{outline}" stroke-width="2"/><rect x="214" y="302" width="12" height="14" fill="#6DA4E8" stroke="{outline}" stroke-width="2"/><circle cx="180" cy="314" r="3" fill="#FFE38A"/><circle cx="220" cy="314" r="3" fill="#FFE38A"/>`) },
  { id: 'bot_28', gender: 'male', name: { th: 'ขาสั้นลายทางกะลาสี', en: 'Sailor Stripe Shorts' }, ...shorts('#FFFFFF', 352, beltBand('#4E6299'), `<path d="M168 334 L196 334 M167 344 L196 344" stroke="#4E6299" stroke-width="3.6"/>`, `<path d="M204 334 L232 334 M204 344 L233 344" stroke="#4E6299" stroke-width="3.6"/>`) },
  { id: 'bot_29', gender: 'female', name: { th: 'ขาสั้นผ้าฝ้ายครีม', en: 'Cream Bow Shorts' }, ...shorts('#FFF3DE', 350, `${beltBand('#FFB7D5')}<circle cx="200" cy="312" r="4.5" fill="#FF7EB6"/>`) },
  { id: 'bot_30', gender: 'nonbinary', name: { th: 'ขาสั้นสลับสีพาสเทล', en: 'Colorblock Shorts' }, hip: `<path d="M166 309 L200 309 L200 336 L164 332 Z" fill="#A6D8FF" stroke="{outline}" stroke-width="3.1"/><path d="M200 309 L234 309 L236 332 L200 336 Z" fill="#FFE38A" stroke="{outline}" stroke-width="3.1"/>`, legL: `<path d="M168 316 L197 316 L196 356 L166 356 Z" fill="#A6D8FF" stroke="{outline}" stroke-width="3.1"/>`, legR: `<path d="M203 316 L232 316 L234 356 L204 356 Z" fill="#FFE38A" stroke="{outline}" stroke-width="3.1"/>` },

  /* Group C: Long Pants (bot_31 - bot_45) */
  { id: 'bot_31', gender: 'male', name: { th: 'สแล็กดำเรียบหรู', en: 'Smart Black Slacks' }, ...pants('#3B3347', beltBand('#8E5A3E')) },
  { id: 'bot_32', gender: 'nonbinary', name: { th: 'ยีนส์ซีดทรงขาม้า', en: 'Light Flare Jeans' }, ...pants('#9CC8FF', beltBand('#6DA4E8'), '', '', 4) },
  { id: 'bot_33', gender: 'male', name: { th: 'คาร์โก้ขายาวเขียว', en: 'Olive Cargo Pants' }, ...pants('#90BF9E', beltBand('#4A6E54'), `<rect x="169" y="346" width="12" height="18" rx="2" fill="#74A382" stroke="{outline}" stroke-width="1.8"/>`, `<rect x="219" y="346" width="12" height="18" rx="2" fill="#74A382" stroke="{outline}" stroke-width="1.8"/>`) },
  { id: 'bot_34', gender: 'nonbinary', name: { th: 'กางเกงวอร์มเทาจั๊มขา', en: 'Gray Jogger Pants' }, ...pants('#C9C4D4', `<path d="M196 314 L196 328 M204 314 L204 328" stroke="#FFFFFF" stroke-width="2.4"/>`, `<rect x="169" y="396" width="26" height="8" rx="3" fill="#9E97AD" stroke="{outline}" stroke-width="1.8"/>`, `<rect x="205" y="396" width="26" height="8" rx="3" fill="#9E97AD" stroke="{outline}" stroke-width="1.8"/>`) },
  { id: 'bot_35', gender: 'male', name: { th: 'ยีนส์เข้มขาดเข่า', en: 'Ripped Dark Jeans' }, ...pants('#48689E', beltBand('#324870'), `<rect x="174" y="358" width="16" height="5" rx="2" fill="{skin}" stroke="{outline}" stroke-width="1.4"/>`, `<rect x="210" y="358" width="16" height="5" rx="2" fill="{skin}" stroke="{outline}" stroke-width="1.4"/>`) },
  { id: 'bot_36', gender: 'female', name: { th: 'กางเกงขาบานครีม', en: 'Wide Cream Culottes' }, ...pants('#FFF2DC', beltBand('#E0B98C'), '', '', 5) },
  { id: 'bot_37', gender: 'nonbinary', name: { th: 'กางเกงนอนลายดาว', en: 'Starry Pajama Pants' }, ...pants('#B8D4FF', `<path d="M166 312 L234 312" stroke="#FFFFFF" stroke-width="4"/>`, `<circle cx="182" cy="348" r="3" fill="#FFE38A"/><circle cx="182" cy="378" r="3" fill="#FFE38A"/>`, `<circle cx="218" cy="358" r="3" fill="#FFE38A"/><circle cx="218" cy="388" r="3" fill="#FFE38A"/>`) },
  { id: 'bot_38', gender: 'male', name: { th: 'กางเกงลายพรางพาสเทล', en: 'Pastel Camo Pants' }, ...pants('#B5E0C9', beltBand('#4A6E54'), `<ellipse cx="180" cy="348" rx="8" ry="5" fill="#82B89B"/><ellipse cx="186" cy="378" rx="7" ry="4" fill="#DDF5E8"/>`, `<ellipse cx="220" cy="356" rx="8" ry="5" fill="#82B89B"/><ellipse cx="214" cy="386" rx="7" ry="4" fill="#DDF5E8"/>`) },
  { id: 'bot_39', gender: 'female', name: { th: 'กางเกงขายาวสีพีช', en: 'Peach Tailored Pants' }, ...pants('#FFC9B5', beltBand('#FFFFFF'), `<path d="M183 320 L183 396" stroke="#E8A28B" stroke-width="1.8"/>`, `<path d="M217 320 L217 396" stroke="#E8A28B" stroke-width="1.8"/>`) },
  { id: 'bot_40', gender: 'nonbinary', name: { th: 'ยีนส์ทูโทนพาสเทล', en: 'Two-Tone Denim' }, hip: `<path d="M166 309 L200 309 L200 338 L166 334 Z" fill="#6DA4E8" stroke="{outline}" stroke-width="3.2"/><path d="M200 309 L234 309 L234 334 L200 338 Z" fill="#B5D8FF" stroke="{outline}" stroke-width="3.2"/>`, legL: `<path d="M170 314 L196 314 L194 404 Q182 408 170 404 Z" fill="#6DA4E8" stroke="{outline}" stroke-width="3.2"/>`, legR: `<path d="M204 314 L230 314 L230 404 Q218 408 206 404 Z" fill="#B5D8FF" stroke="{outline}" stroke-width="3.2"/>` },
  { id: 'bot_41', gender: 'male', name: { th: 'กางเกงวอร์มมิ้นต์ขาว', en: 'Mint Track Joggers' }, ...pants('#7CE0C3', `<path d="M166 312 L234 312" stroke="#FFFFFF" stroke-width="4"/>`, `<path d="M174 318 L174 398" stroke="#FFFFFF" stroke-width="3.5"/>`, `<path d="M226 318 L226 398" stroke="#FFFFFF" stroke-width="3.5"/>`) },
  { id: 'bot_42', gender: 'female', name: { th: 'กางเกงยีนส์ลายหัวใจ', en: 'Heart Patch Jeans' }, ...pants('#82B6ED', beltBand('#FF8FC4'), `<path d="M182 362 C176 358 176 352 179.5 352 C181 352 182 354 182 354 C182 354 183 352 184.5 352 C188 352 188 358 182 362 Z" fill="#FF7EB6"/>`, `<path d="M218 362 C212 358 212 352 215.5 352 C217 352 218 354 218 354 C218 354 219 352 220.5 352 C224 352 224 358 218 362 Z" fill="#FF7EB6"/>`) },
  { id: 'bot_43', gender: 'male', name: { th: 'กางเกงนักบินอวกาศ', en: 'Astro Suit Pants' }, ...pants('#F2F5FC', beltBand('#5AA4EA'), `<path d="M170 388 L195 388" stroke="#FF8C66" stroke-width="5"/>`, `<path d="M205 388 L230 388" stroke="#FF8C66" stroke-width="5"/>`) },
  { id: 'bot_44', gender: 'nonbinary', name: { th: 'กางเกงสตรีทลายตาราง', en: 'Checker Street Pants' }, ...pants('#FFFFFF', beltBand('#4A3759'), `<rect x="171" y="330" width="12" height="12" fill="#4A3759"/><rect x="183" y="342" width="12" height="12" fill="#4A3759"/><rect x="171" y="354" width="12" height="12" fill="#4A3759"/><rect x="183" y="366" width="12" height="12" fill="#4A3759"/>`, `<rect x="205" y="330" width="12" height="12" fill="#4A3759"/><rect x="217" y="342" width="12" height="12" fill="#4A3759"/><rect x="205" y="354" width="12" height="12" fill="#4A3759"/><rect x="217" y="366" width="12" height="12" fill="#4A3759"/>`) },
  { id: 'bot_45', gender: 'female', name: { th: 'กางเกงขาม้าลาเวนเดอร์', en: 'Lavender Flare Pants' }, ...pants('#C7B2FF', beltBand('#FFE38A'), `<path d="M167 398 L197 398" stroke="#FFFFFF" stroke-width="4"/>`, `<path d="M203 398 L233 398" stroke="#FFFFFF" stroke-width="4"/>`, 4) }
];

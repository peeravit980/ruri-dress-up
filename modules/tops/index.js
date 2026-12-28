/* RuRi Dress Up — Tops Module (Phase 2: 50 Unique Styles) (build# ver 1.01) */
export const MODULE_VERSION = '1.01';

const SLV = {
  long: (col, trim = '') => ({
    sleeveL: `<path d="M170 245 Q148 272 142 308 Q154 316 168 308 Q174 282 180 258 Z" fill="${col}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>${trim ? `<path d="M143 302 Q155 310 168 301" fill="none" stroke="${trim}" stroke-width="4.5"/>` : ''}`,
    sleeveR: `<path d="M230 245 Q252 272 258 308 Q246 316 232 308 Q226 282 220 258 Z" fill="${col}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>${trim ? `<path d="M257 302 Q245 310 232 301" fill="none" stroke="${trim}" stroke-width="4.5"/>` : ''}`
  }),
  short: (col, trim = '') => ({
    sleeveL: `<path d="M170 244 Q152 256 148 276 Q160 283 172 275 Q176 264 179 254 Z" fill="${col}" stroke="{outline}" stroke-width="3.1" stroke-linejoin="round"/>${trim ? `<path d="M149 272 Q160 278 172 271" fill="none" stroke="${trim}" stroke-width="3.8"/>` : ''}`,
    sleeveR: `<path d="M230 244 Q248 256 252 276 Q240 283 228 275 Q224 264 221 254 Z" fill="${col}" stroke="{outline}" stroke-width="3.1" stroke-linejoin="round"/>${trim ? `<path d="M251 272 Q240 278 228 271" fill="none" stroke="${trim}" stroke-width="3.8"/>` : ''}`
  }),
  puff: (col, trim = '') => ({
    sleeveL: `<ellipse cx="160" cy="260" rx="16" ry="18" fill="${col}" stroke="{outline}" stroke-width="3.1" transform="rotate(14 160 260)"/>${trim ? `<circle cx="152" cy="272" r="3" fill="${trim}"/>` : ''}`,
    sleeveR: `<ellipse cx="240" cy="260" rx="16" ry="18" fill="${col}" stroke="{outline}" stroke-width="3.1" transform="rotate(-14 240 260)"/>${trim ? `<circle cx="248" cy="272" r="3" fill="${trim}"/>` : ''}`
  }),
  wide: (col, trim = '') => ({
    sleeveL: `<path d="M170 245 Q138 266 130 308 L166 312 Q174 282 180 256 Z" fill="${col}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>${trim ? `<path d="M132 300 L165 304" stroke="${trim}" stroke-width="5"/>` : ''}`,
    sleeveR: `<path d="M230 245 Q262 266 270 308 L234 312 Q226 282 220 256 Z" fill="${col}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>${trim ? `<path d="M268 300 L235 304" stroke="${trim}" stroke-width="5"/>` : ''}`
  }),
  none: () => ({ sleeveL: '', sleeveR: '' })
};

const BODY = {
  std: (col) => `<path d="M168 242 Q200 233 232 242 L236 318 Q200 326 164 318 Z" fill="${col}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>`,
  crop: (col) => `<path d="M169 242 Q200 234 231 242 L232 292 Q200 298 168 292 Z" fill="${col}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>`,
  tank: (col) => `<path d="M176 242 L185 242 Q200 254 215 242 L224 242 L230 314 Q200 322 170 314 Z" fill="${col}" stroke="{outline}" stroke-width="3.1" stroke-linejoin="round"/>`,
  dressTop: (col) => `<path d="M168 242 Q200 234 232 242 L238 320 Q200 328 162 320 Z" fill="${col}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>`,
  hoodie: (col) => `<path d="M166 242 Q200 230 234 242 L240 320 Q200 330 160 320 Z" fill="${col}" stroke="{outline}" stroke-width="3.3" stroke-linejoin="round"/>`
};

function makeTop(id, gender, th, en, bodyType, col, slvType, slvCol, detail = '', slvTrim = '') {
  return {
    id,
    gender,
    name: { th, en },
    torso: `${BODY[bodyType](col)}${detail}`,
    ...SLV[slvType](slvCol, slvTrim)
  };
}

export const ITEMS = [
  /* Phase 1 Preserved IDs (top_01 - top_05) */
  {
    id: 'top_01',
    gender: 'nonbinary',
    name: { th: 'ฮู้ดดี้แมวพาสเทล', en: 'Pastel Cat Hoodie' },
    torso: `
      <path d="M168 242 Q200 232 232 242 L238 320 Q200 330 162 320 Z"
            fill="#FFB7D5" stroke="{outline}" stroke-width="3.3" stroke-linejoin="round"/>
      <path d="M180 282 L220 282 L224 306 Q200 314 176 306 Z"
            fill="#FFD6E8" stroke="{outline}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M186 244 Q200 264 214 244" fill="none" stroke="{outline}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M193 252 L193 272 M207 252 L207 272" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="200" cy="296" r="5" fill="#FFFFFF" stroke="{outline}" stroke-width="1.8"/>
    `,
    sleeveL: `<path d="M170 245 Q148 272 142 308 Q154 316 168 308 Q174 282 180 258 Z" fill="#FFB7D5" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>`,
    sleeveR: `<path d="M230 245 Q252 272 258 308 Q246 316 232 308 Q226 282 220 258 Z" fill="#FFB7D5" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>`
  },
  {
    id: 'top_02',
    gender: 'female',
    name: { th: 'เสื้อกะลาสีโบว์แดง', en: 'Sailor Ribbon Top' },
    torso: `
      <path d="M170 242 Q200 235 230 242 L233 314 Q200 322 167 314 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M170 242 L200 278 L230 242 L222 238 L200 262 L178 238 Z" fill="#7CC7FF" stroke="{outline}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M192 264 L208 264 L205 280 L200 274 L195 280 Z" fill="#FF6B9E" stroke="{outline}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="200" cy="264" r="5" fill="#FF6B9E" stroke="{outline}" stroke-width="2.2"/>
    `,
    sleeveL: `<path d="M171 244 Q152 258 148 282 Q160 288 172 280 Q176 266 180 254 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="3.1" stroke-linejoin="round"/><path d="M149 276 Q160 282 172 275" fill="none" stroke="#7CC7FF" stroke-width="4"/>`,
    sleeveR: `<path d="M229 244 Q248 258 252 282 Q240 288 228 280 Q224 266 220 254 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="3.1" stroke-linejoin="round"/><path d="M251 276 Q240 282 228 275" fill="none" stroke="#7CC7FF" stroke-width="4"/>`
  },
  {
    id: 'top_03',
    gender: 'male',
    name: { th: 'แจ็กเก็ตสตรีทมิ้นต์', en: 'Mint Street Jacket' },
    torso: `
      <path d="M168 242 Q200 234 232 242 L236 318 Q200 326 164 318 Z" fill="#7CE0C3" stroke="{outline}" stroke-width="3.3" stroke-linejoin="round"/>
      <path d="M190 242 L210 242 L210 318 L190 318 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.5"/>
      <path d="M195 270 L205 270 M195 282 L205 282" stroke="#4A3759" stroke-width="2.6" stroke-linecap="round"/>
    `,
    sleeveL: `<path d="M170 244 Q146 274 142 310 Q154 318 168 309 Q175 284 180 256 Z" fill="#7CE0C3" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M143 302 Q155 310 168 301" fill="none" stroke="#FFFFFF" stroke-width="5"/>`,
    sleeveR: `<path d="M230 244 Q254 274 258 310 Q246 318 232 309 Q225 284 220 256 Z" fill="#7CE0C3" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M257 302 Q245 310 232 301" fill="none" stroke="#FFFFFF" stroke-width="5"/>`
  },
  {
    id: 'top_04',
    gender: 'nonbinary',
    name: { th: 'เสื้อยืดดาวเหลือง', en: 'Star Graphic Tee' },
    torso: `
      <path d="M169 242 Q200 235 231 242 L233 316 Q200 324 167 316 Z" fill="#FFF3B0" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M200 258 L205 270 L218 271 L208 279 L211 292 L200 285 L189 292 L192 279 L182 271 L195 270 Z" fill="#FF9E64" stroke="{outline}" stroke-width="2.3" stroke-linejoin="round"/>
    `,
    sleeveL: `<path d="M170 244 Q152 256 148 276 Q160 283 172 275 Q176 264 179 254 Z" fill="#FFF3B0" stroke="{outline}" stroke-width="3.1" stroke-linejoin="round"/>`,
    sleeveR: `<path d="M230 244 Q248 256 252 276 Q240 283 228 275 Q224 264 221 254 Z" fill="#FFF3B0" stroke="{outline}" stroke-width="3.1" stroke-linejoin="round"/>`
  },
  {
    id: 'top_05',
    gender: 'female',
    name: { th: 'สเวตเตอร์ลาเวนเดอร์', en: 'Lavender Cozy Knit' },
    torso: `
      <path d="M168 244 Q200 232 232 244 L236 314 Q200 323 164 314 Z" fill="#C7B2FF" stroke="{outline}" stroke-width="3.3" stroke-linejoin="round"/>
      <path d="M176 244 Q200 258 224 244" fill="none" stroke="#E5DCFF" stroke-width="6" stroke-linecap="round"/>
      <path d="M166 306 Q200 315 234 306" fill="none" stroke="#E5DCFF" stroke-width="6"/>
    `,
    sleeveL: `<path d="M170 245 Q148 274 144 308 Q156 316 168 308 Q174 282 180 256 Z" fill="#C7B2FF" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>`,
    sleeveR: `<path d="M230 245 Q252 274 256 308 Q244 316 232 308 Q226 282 220 256 Z" fill="#C7B2FF" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>`
  },

  /* Phase 2 Additions (top_06 - top_50) */
  makeTop('top_06', 'nonbinary', 'เสื้อยืดลายหัวใจขาว', 'White Heart Tee', 'std', '#FFFFFF', 'short', '#FFFFFF', `<path d="M200 288 C186 276 186 262 195 262 C198 262 200 266 200 266 C200 266 202 262 205 262 C214 262 214 276 200 288 Z" fill="#FF7EB6" stroke="{outline}" stroke-width="2"/>`),
  makeTop('top_07', 'male', 'เสื้อยืดลายทางกะลาสี', 'Navy Stripe Tee', 'std', '#FFFFFF', 'short', '#4E6299', `<path d="M168 260 L232 260 M167 274 L233 274 M166 288 L234 288 M165 302 L235 302" stroke="#4E6299" stroke-width="6"/>`),
  makeTop('top_08', 'female', 'เสื้อครอปชมพูโบว์หน้า', 'Pink Ribbon Crop', 'crop', '#FFC2DE', 'puff', '#FFC2DE', `<circle cx="200" cy="258" r="5" fill="#FF6B9E" stroke="{outline}" stroke-width="2"/><polygon points="200,258 186,250 186,266" fill="#FF6B9E" stroke="{outline}" stroke-width="1.8"/><polygon points="200,258 214,250 214,266" fill="#FF6B9E" stroke="{outline}" stroke-width="1.8"/>`),
  makeTop('top_09', 'male', 'เบลเซอร์โรงเรียนกรมท่า', 'School Blazer Navy', 'std', '#4A5D94', 'long', '#4A5D94', `<polygon points="188,242 212,242 200,280" fill="#FFFFFF" stroke="{outline}" stroke-width="2"/><polygon points="197,246 203,246 205,274 200,282 195,274" fill="#FF6B8A" stroke="{outline}" stroke-width="1.6"/>`, '#FFE38A'),
  makeTop('top_10', 'female', 'เบลเซอร์ครีมเนกไทโบว์', 'Cream Academy Jacket', 'std', '#FFF3DF', 'long', '#FFF3DF', `<polygon points="188,242 212,242 200,276" fill="#FFFFFF" stroke="{outline}" stroke-width="2"/><path d="M192 252 L208 252 L200 268 Z" fill="#C7B2FF" stroke="{outline}" stroke-width="1.6"/><circle cx="200" cy="292" r="3" fill="#4A3759"/><circle cx="200" cy="306" r="3" fill="#4A3759"/>`, '#D9A875'),
  makeTop('top_11', 'nonbinary', 'ฮู้ดดี้กบเขียวน่ารัก', 'Froggy Green Hoodie', 'hoodie', '#98E3A6', 'long', '#98E3A6', `<rect x="178" y="282" width="44" height="24" rx="10" fill="#C7F5CE" stroke="{outline}" stroke-width="2.2"/><circle cx="192" cy="260" r="3.2" fill="{outline}"/><circle cx="208" cy="260" r="3.2" fill="{outline}"/>`, '#6CC97E'),
  makeTop('top_12', 'male', 'ฮู้ดดี้ดำสายสตรีท', 'Midnight Street Hoodie', 'hoodie', '#453B59', 'long', '#453B59', `<path d="M188 262 L212 262 L206 286 L194 286 Z" fill="#7CE0C3" stroke="{outline}" stroke-width="2"/><path d="M192 246 L192 268 M208 246 L208 268" stroke="#FFE38A" stroke-width="2.6"/>`, '#7CE0C3'),
  makeTop('top_13', 'female', 'เสื้อเปิดไหล่ฟ้าพาสเทล', 'Sky Off-Shoulder', 'crop', '#A8E0FF', 'puff', '#FFFFFF', `<path d="M168 250 Q200 262 232 250" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>`),
  makeTop('top_14', 'nonbinary', 'เสื้อเชิ้ตขาวผูกเนกไท', 'Crisp White Shirt', 'std', '#FFFFFF', 'long', '#FFFFFF', `<path d="M184 242 L200 258 L216 242" fill="none" stroke="{outline}" stroke-width="2.6"/><circle cx="200" cy="272" r="2.6" fill="#4A3759"/><circle cx="200" cy="288" r="2.6" fill="#4A3759"/><circle cx="200" cy="304" r="2.6" fill="#4A3759"/>`, '#E2E0F0'),
  makeTop('top_15', 'male', 'แจ็กเก็ตยีนส์เท่', 'Classic Denim Jacket', 'std', '#6DA4E8', 'long', '#6DA4E8', `<rect x="190" y="242" width="20" height="76" fill="#FFFFFF" stroke="{outline}" stroke-width="2.2"/><rect x="172" y="266" width="14" height="12" rx="2" fill="#5184C7" stroke="{outline}" stroke-width="1.8"/><rect x="214" y="266" width="14" height="12" rx="2" fill="#5184C7" stroke="{outline}" stroke-width="1.8"/>`, '#5184C7'),
  makeTop('top_16', 'female', 'คาร์ดิแกนไหมพรมพีช', 'Peach Knit Cardigan', 'std', '#FFC9B5', 'long', '#FFC9B5', `<path d="M192 242 L208 242 L208 318 L192 318 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2"/><circle cx="186" cy="274" r="3" fill="#FFFFFF" stroke="{outline}" stroke-width="1.5"/><circle cx="186" cy="292" r="3" fill="#FFFFFF" stroke="{outline}" stroke-width="1.5"/>`, '#FFE5DB'),
  makeTop('top_17', 'nonbinary', 'เสื้อกั๊กนักเรียนมิ้นต์', 'Mint Sweater Vest', 'std', '#7CE0C3', 'long', '#FFFFFF', `<path d="M184 242 L200 270 L216 242 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.2"/><path d="M167 306 L233 306" stroke="#FFFFFF" stroke-width="4"/>`),
  makeTop('top_18', 'female', 'ชุดกิโมโนซากุระ', 'Sakura Kimono Top', 'dressTop', '#FFD1E6', 'wide', '#FFD1E6', `<path d="M174 242 L220 296 M226 242 L198 274" stroke="#FF7EB6" stroke-width="5"/><rect x="164" y="294" width="72" height="16" rx="4" fill="#FF7EB6" stroke="{outline}" stroke-width="2.4"/>`, '#FFFFFF'),
  makeTop('top_19', 'male', 'เสื้อฮาโอริคลื่นฟ้า', 'Wave Haori Jacket', 'std', '#4A6FB5', 'wide', '#4A6FB5', `<path d="M188 242 L212 242 L212 318 L188 318 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.4"/><path d="M194 276 L206 276" stroke="#FF6B8A" stroke-width="3.4"/>`, '#A6D8FF'),
  makeTop('top_20', 'nonbinary', 'เสื้อกล้ามสปอร์ตสายฟ้า', 'Bolt Sport Tank', 'tank', '#FFE38A', 'none', '#FFFFFF', `<polygon points="204,256 190,280 201,280 194,302 214,274 202,274" fill="#FF8C66" stroke="{outline}" stroke-width="2"/>`),
  makeTop('top_21', 'female', 'เสื้อลูกไม้เจ้าหญิงครีม', 'Lace Princess Blouse', 'std', '#FFF7EB', 'puff', '#FFF7EB', `<path d="M176 244 Q200 264 224 244" fill="#FFE3F0" stroke="{outline}" stroke-width="2.2"/><circle cx="200" cy="264" r="4.5" fill="#FF86BE" stroke="{outline}" stroke-width="1.6"/>`, '#FFD1E6'),
  makeTop('top_22', 'male', 'แจ็กเก็ตเบสบอลแดงขาว', 'Varsity Jacket Red', 'std', '#FF7B8E', 'long', '#FFFFFF', `<rect x="197" y="242" width="6" height="76" fill="#FFFFFF"/><circle cx="182" cy="266" r="7" fill="#FFE38A" stroke="{outline}" stroke-width="1.8"/>`, '#FF7B8E'),
  makeTop('top_23', 'nonbinary', 'สเวตเตอร์ลายเมฆฟ้า', 'Cloud Cozy Sweater', 'std', '#A6D8FF', 'long', '#A6D8FF', `<path d="M182 284 Q182 272 192 272 Q198 262 208 270 Q218 270 218 282 Q218 290 208 290 L188 290 Q182 290 182 284 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.2"/>`, '#FFFFFF'),
  makeTop('top_24', 'female', 'เสื้อครอปกะลาสีม่วง', 'Violet Sailor Crop', 'crop', '#D4C2FF', 'short', '#FFFFFF', `<path d="M170 242 L200 272 L230 242 L222 238 L200 258 L178 238 Z" fill="#9A7CE8" stroke="{outline}" stroke-width="2.4"/><circle cx="200" cy="266" r="4.5" fill="#FFE38A" stroke="{outline}" stroke-width="1.8"/>`, '#9A7CE8'),
  makeTop('top_25', 'male', 'เสื้อฮู้ดสปอร์ตส้ม', 'Sunny Orange Hoodie', 'hoodie', '#FFB585', 'long', '#FFB585', `<path d="M184 266 L216 266 L216 294 L184 294 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2"/><text x="200" y="286" font-size="16" font-weight="800" text-anchor="middle" fill="#FF7F50">07</text>`, '#FFFFFF'),
  makeTop('top_26', 'nonbinary', 'เสื้อยืดมัดย้อมพาสเทล', 'Tie-Dye Pastel Tee', 'std', '#C7F5EC', 'short', '#FFD6EB', `<path d="M168 276 Q200 264 232 276 L234 298 Q200 286 166 298 Z" fill="#D4C2FF" opacity="0.85"/><path d="M169 252 Q200 242 231 252 L232 268 Q200 258 168 268 Z" fill="#FFE89E" opacity="0.85"/>`),
  makeTop('top_27', 'female', 'เสื้อสายเดี่ยวระบาย', 'Ruffle Cami Top', 'tank', '#FFE0EC', 'none', '#FFFFFF', `<path d="M172 256 Q186 268 200 256 Q214 268 228 256" fill="none" stroke="#FF8FC4" stroke-width="6" stroke-linecap="round"/>`),
  makeTop('top_28', 'male', 'เสื้อเชิ้ตลายสก๊อตแดง', 'Red Plaid Shirt', 'std', '#FF99A8', 'long', '#FF99A8', `<path d="M184 242 L184 318 M216 242 L216 318 M168 268 L232 268 M166 296 L234 296" stroke="#C73E56" stroke-width="4" opacity="0.65"/>`, '#FFFFFF'),
  makeTop('top_29', 'nonbinary', 'สเวตเตอร์หมีพูห์ครีม', 'Cream Bear Knit', 'std', '#FFF0D6', 'long', '#FFF0D6', `<circle cx="188" cy="266" r="5" fill="#C68E5E"/><circle cx="212" cy="266" r="5" fill="#C68E5E"/><circle cx="200" cy="278" r="14" fill="#D9A875" stroke="{outline}" stroke-width="2.2"/><circle cx="200" cy="281" r="3" fill="{outline}"/>`),
  makeTop('top_30', 'female', 'ชุดไอดอลชมพูวิบวับ', 'Idol Sparkle Top', 'crop', '#FF8BC2', 'puff', '#FFFFFF', `<polygon points="200,254 206,266 218,268 208,276 211,288 200,281 189,288 192,276 182,268 194,266" fill="#FFE38A" stroke="{outline}" stroke-width="1.8"/>`, '#FFE38A'),
  makeTop('top_31', 'male', 'เสื้อโค้ทนักสืบน้ำตาล', 'Detective Trench', 'std', '#D6B083', 'long', '#D6B083', `<path d="M174 242 L200 280 L226 242" fill="none" stroke="#8E5A3E" stroke-width="4"/><rect x="164" y="294" width="72" height="10" rx="3" fill="#A87048" stroke="{outline}" stroke-width="2"/>`),
  makeTop('top_32', 'nonbinary', 'เสื้อยืดหน้าแมวยิ้ม', 'Smile Kitty Tee', 'std', '#E5DCFF', 'short', '#FFFFFF', `<polygon points="184,264 190,252 196,264" fill="#FFFFFF" stroke="{outline}" stroke-width="2"/><polygon points="204,264 210,252 216,264" fill="#FFFFFF" stroke="{outline}" stroke-width="2"/><circle cx="200" cy="278" r="17" fill="#FFFFFF" stroke="{outline}" stroke-width="2.2"/><circle cx="194" cy="276" r="2.2" fill="{outline}"/><circle cx="206" cy="276" r="2.2" fill="{outline}"/>`),
  makeTop('top_33', 'female', 'เสื้อไหมพรมคอเต่าขาว', 'White Turtleneck', 'std', '#FFFFFF', 'long', '#FFFFFF', `<rect x="184" y="228" width="32" height="18" rx="6" fill="#FFFFFF" stroke="{outline}" stroke-width="2.8"/><path d="M188 246 L188 314 M200 246 L200 314 M212 246 L212 314" stroke="#E8E0F0" stroke-width="2"/>`),
  makeTop('top_34', 'male', 'เสื้อโปโลสปอร์ตฟ้า', 'Sky Polo Shirt', 'std', '#8FD3FF', 'short', '#8FD3FF', `<path d="M184 242 L200 258 L216 242" fill="#FFFFFF" stroke="{outline}" stroke-width="2.2"/><path d="M200 258 L200 278" stroke="{outline}" stroke-width="2.4"/>`, '#FFFFFF'),
  makeTop('top_35', 'nonbinary', 'แจ็กเก็ตกันลมเหลือง', 'Yellow Windbreaker', 'std', '#FFE38A', 'long', '#FFE38A', `<path d="M167 272 L233 272" stroke="#FFFFFF" stroke-width="10"/><path d="M200 242 L200 318" stroke="{outline}" stroke-width="2.2"/>`, '#4A3759'),
  makeTop('top_36', 'female', 'เสื้อแขนตุ๊กตาสตรอว์ฯ', 'Berry Puff Top', 'crop', '#FFFFFF', 'puff', '#FF8CA8', `<circle cx="194" cy="268" r="5" fill="#FF6B8A"/><circle cx="206" cy="268" r="5" fill="#FF6B8A"/><path d="M194 263 L200 254 L206 263" fill="none" stroke="#6CC97E" stroke-width="2.5"/>`),
  makeTop('top_37', 'male', 'เสื้อเกราะแฟนตาซีเงิน', 'Silver Knight Tunic', 'std', '#CFD8E8', 'short', '#9AA8C2', `<path d="M168 242 L232 242 L226 286 L200 302 L174 286 Z" fill="#E8EEF7" stroke="{outline}" stroke-width="2.5"/><path d="M200 254 L200 288 M184 268 L216 268" stroke="#FFE38A" stroke-width="4.5"/>`),
  makeTop('top_38', 'female', 'เสื้อแม่มดม่วงเข้ม', 'Starry Witch Top', 'dressTop', '#6E50A6', 'wide', '#6E50A6', `<path d="M174 242 L200 268 L226 242" fill="#FFE38A" stroke="{outline}" stroke-width="2"/><circle cx="200" cy="288" r="6" fill="#FFE38A"/>`, '#FFE38A'),
  makeTop('top_39', 'nonbinary', 'เอี๊ยมผ้ากันเปื้อนคาเฟ่', 'Cafe Apron Top', 'std', '#FFFFFF', 'short', '#FFFFFF', `<path d="M176 262 L224 262 L228 318 L172 318 Z" fill="#9E6E4E" stroke="{outline}" stroke-width="2.5"/><path d="M180 242 L180 262 M220 242 L220 262" stroke="#9E6E4E" stroke-width="5"/>`),
  makeTop('top_40', 'male', 'เสื้อกล้ามบาสเก็ตบอล', 'Hoops Jersey #23', 'tank', '#FF7B8E', 'none', '#FFFFFF', `<text x="200" y="290" font-size="24" font-weight="900" text-anchor="middle" fill="#FFFFFF" stroke="{outline}" stroke-width="1">23</text>`),
  makeTop('top_41', 'female', 'เสื้อปาดไหล่ลายจุด', 'Polka Dot Off-Top', 'crop', '#FFE89E', 'short', '#FFE89E', `<circle cx="182" cy="260" r="4" fill="#FFFFFF"/><circle cx="204" cy="268" r="4" fill="#FFFFFF"/><circle cx="220" cy="256" r="4" fill="#FFFFFF"/><circle cx="186" cy="282" r="4" fill="#FFFFFF"/>`),
  makeTop('top_42', 'nonbinary', 'เสื้อยืดสไมล์มินิมอล', 'Happy Smiley Tee', 'std', '#C7F5DC', 'short', '#C7F5DC', `<circle cx="200" cy="276" r="16" fill="#FFE38A" stroke="{outline}" stroke-width="2.4"/><circle cx="194" cy="272" r="2.2" fill="{outline}"/><circle cx="206" cy="272" r="2.2" fill="{outline}"/><path d="M192 281 Q200 288 208 281" fill="none" stroke="{outline}" stroke-width="2.2" stroke-linecap="round"/>`),
  makeTop('top_43', 'male', 'เสื้อแจ็กเก็ตหนังเท่', 'Cool Rebel Jacket', 'std', '#3F364C', 'long', '#3F364C', `<path d="M192 242 L208 242 L208 318 L192 318 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2"/><path d="M180 242 L192 268 M220 242 L208 268" stroke="#9D93B0" stroke-width="3.2"/>`, '#9D93B0'),
  makeTop('top_44', 'female', 'เสื้อเชิ้ตผูกเอวเดนิม', 'Tie-Waist Denim', 'crop', '#9AC9FF', 'short', '#9AC9FF', `<polygon points="184,292 200,282 216,292 212,304 200,294 188,304" fill="#6DA4E8" stroke="{outline}" stroke-width="2"/>`),
  makeTop('top_45', 'nonbinary', 'เสื้อฮู้ดพาสเทลทูโทน', 'Two-Tone Hoodie', 'hoodie', '#FFB7D5', 'long', '#A6D8FF', `<path d="M200 236 L234 242 L240 320 L200 325 Z" fill="#A6D8FF" stroke="{outline}" stroke-width="2.4"/><path d="M188 246 L212 246" stroke="#FFFFFF" stroke-width="4"/>`, '#FFFFFF'),
  makeTop('top_46', 'female', 'เสื้อคลุมผ้าคลุมไหล่', 'Cute Fairy Capelet', 'std', '#FFE0F2', 'none', '#FFFFFF', `<path d="M150 242 Q200 226 250 242 L262 288 Q200 302 138 288 Z" fill="#FF9ED6" stroke="{outline}" stroke-width="3"/><circle cx="200" cy="256" r="6" fill="#FFE38A" stroke="{outline}" stroke-width="2"/>`),
  makeTop('top_47', 'male', 'เสื้อชุดนอนลายดาว', 'Starry Pajama Top', 'std', '#B8D4FF', 'long', '#B8D4FF', `<path d="M200 242 L200 318" stroke="#FFFFFF" stroke-width="3"/><circle cx="182" cy="264" r="3.5" fill="#FFE38A"/><circle cx="218" cy="284" r="3.5" fill="#FFE38A"/><circle cx="182" cy="298" r="3.5" fill="#FFE38A"/>`, '#FFFFFF'),
  makeTop('top_48', 'nonbinary', 'เสื้อสเวตเตอร์สายรุ้ง', 'Rainbow Knit Top', 'std', '#FFFFFF', 'long', '#FFFFFF', `<path d="M167 254 L233 254" stroke="#FF97C6" stroke-width="8"/><path d="M166 266 L234 266" stroke="#FFE38A" stroke-width="8"/><path d="M165 278 L235 278" stroke="#8FE3C4" stroke-width="8"/><path d="M164 290 L236 290" stroke="#9DD8FF" stroke-width="8"/>`),
  makeTop('top_49', 'female', 'เสื้อเจ้าหญิงคอโบว์', 'Chiffon Bow Blouse', 'std', '#E9DBFF', 'puff', '#E9DBFF', `<path d="M174 242 Q200 256 226 242" fill="none" stroke="#FFFFFF" stroke-width="6"/><path d="M198 252 L188 274 M202 252 L212 274" stroke="#FF7EB6" stroke-width="4" stroke-linecap="round"/><circle cx="200" cy="252" r="5" fill="#FF7EB6"/>`),
  makeTop('top_50', 'male', 'เสื้อนักบินอวกาศขาว', 'Astro Cadet Top', 'std', '#F2F5FC', 'long', '#F2F5FC', `<rect x="180" y="258" width="40" height="24" rx="5" fill="#FFFFFF" stroke="{outline}" stroke-width="2.2"/><circle cx="192" cy="270" r="4" fill="#FF6B8A"/><circle cx="208" cy="270" r="4" fill="#7CE0C3"/><path d="M164 300 L236 300" stroke="#5AA4EA" stroke-width="7"/>`, '#FF8C66')
];

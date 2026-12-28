/* RuRi Dress Up — Shoes Module (Round C: 25 Hand-Drawn Black Ink Styles) (build# ver 1.02) */
export const MODULE_VERSION = '1.02';

function buildSneaker(main, sole, accent, lace = '#FFFFFF') {
  return {
    left: `<path d="M168 411 L195 411 L195 426 Q178 432 161 426 Q159 416 168 411 Z" fill="${main}" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/><path d="M161 423 L195 423 L195 429 Q178 433 161 429 Z" fill="${sole}" stroke="{outline}" stroke-width="2.2"/><path d="M161 426 L195 426 L195 429 Q178 433 161 429 Z" fill="rgba(27,23,32,0.12)"/><path d="M163 421 Q167 416 173 416" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/><path d="M163 424.5 L193 424.5" fill="none" stroke="{outline}" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.55"/><path d="M174 414 L182 414 M172 418 L180 418" stroke="${lace}" stroke-width="2.4" stroke-linecap="round"/><circle cx="188" cy="419" r="3" fill="${accent}"/>`,
    right: `<path d="M205 411 L232 411 Q241 416 239 426 Q222 432 205 426 Z" fill="${main}" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/><path d="M205 423 L239 423 L239 429 Q222 433 205 429 Z" fill="${sole}" stroke="{outline}" stroke-width="2.2"/><path d="M205 426 L239 426 L239 429 Q222 433 205 429 Z" fill="rgba(27,23,32,0.12)"/><path d="M237 421 Q233 416 227 416" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/><path d="M207 424.5 L237 424.5" fill="none" stroke="{outline}" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.55"/><path d="M218 414 L226 414 M220 418 L228 418" stroke="${lace}" stroke-width="2.4" stroke-linecap="round"/><circle cx="212" cy="419" r="3" fill="${accent}"/>`
  };
}

function buildBoot(main, sole, topY, detailL = '', detailR = '') {
  return {
    left: `<path d="M168 ${topY} L195 ${topY} L196 427 Q178 432 160 427 Q160 413 168 409 Z" fill="${main}" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/><path d="M160 424 L196 424 L196 431 Q178 435 160 431 Z" fill="${sole}" stroke="{outline}" stroke-width="2"/><path d="M160 427 L196 427 L196 431 Q178 435 160 431 Z" fill="rgba(27,23,32,0.12)"/><path d="M163 421 Q167 414 174 414" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.42"/><path d="M162 425 L194 425" fill="none" stroke="{outline}" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.55"/>${detailL}`,
    right: `<path d="M205 ${topY} L232 ${topY} L232 409 Q240 413 240 427 Q222 432 204 427 Z" fill="${main}" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/><path d="M204 424 L240 424 L240 431 Q222 435 204 431 Z" fill="${sole}" stroke="{outline}" stroke-width="2"/><path d="M204 427 L240 427 L240 431 Q222 435 204 431 Z" fill="rgba(27,23,32,0.12)"/><path d="M237 421 Q233 414 226 414" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.42"/><path d="M206 425 L238 425" fill="none" stroke="{outline}" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.55"/>${detailR}`
  };
}

function buildFlat(main, strap, ornamentL = '', ornamentR = '') {
  return {
    left: `<path d="M167 415 L194 415 L195 428 Q177 433 161 426 Q161 419 167 415 Z" fill="${main}" stroke="{outline}" stroke-width="2.9" stroke-linejoin="round"/><path d="M161 424 L195 424 L195 428 Q177 433 161 426 Z" fill="rgba(27,23,32,0.12)"/><path d="M164 422 Q168 418 174 418" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.45"/><path d="M163 425.5 L192 425.5" fill="none" stroke="{outline}" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.5"/><path d="M170 417 L191 417" stroke="${strap}" stroke-width="3.2" stroke-linecap="round"/>${ornamentL}`,
    right: `<path d="M206 415 L233 415 Q239 419 239 426 Q223 433 205 428 Z" fill="${main}" stroke="{outline}" stroke-width="2.9" stroke-linejoin="round"/><path d="M205 424 L239 424 L239 426 Q223 433 205 428 Z" fill="rgba(27,23,32,0.12)"/><path d="M236 422 Q232 418 226 418" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.45"/><path d="M208 425.5 L237 425.5" fill="none" stroke="{outline}" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.5"/><path d="M209 417 L230 417" stroke="${strap}" stroke-width="3.2" stroke-linecap="round"/>${ornamentR}`
  };
}

export const ITEMS = [
  /* Phase 1 Preserved IDs (shoe_01 - shoe_04) — Round C Hand-Drawn Black Ink */
  {
    id: 'shoe_01',
    gender: 'nonbinary',
    name: { th: 'ผ้าใบพาสเทลพื้นขาว', en: 'Pastel Sneakers' },
    left: `
      <path d="M168 412 L195 412 L195 426 Q178 432 162 426 Q160 417 168 412 Z" fill="#FF97C6" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M164 421 Q168 416 174 416" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/>
      <path d="M162 423 L195 423 L195 429 Q178 433 162 429 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.3"/>
      <path d="M162 426 L195 426 L195 429 Q178 433 162 429 Z" fill="rgba(27,23,32,0.12)"/>
      <path d="M164 424.5 L193 424.5" fill="none" stroke="{outline}" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.55"/>
    `,
    right: `
      <path d="M205 412 L232 412 Q240 417 238 426 Q222 432 205 426 Z" fill="#FF97C6" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M236 421 Q232 416 226 416" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/>
      <path d="M205 423 L238 423 L238 429 Q222 433 205 429 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.3"/>
      <path d="M205 426 L238 426 L238 429 Q222 433 205 429 Z" fill="rgba(27,23,32,0.12)"/>
      <path d="M207 424.5 L236 424.5" fill="none" stroke="{outline}" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.55"/>
    `
  },
  {
    id: 'shoe_02',
    gender: 'female',
    name: { th: 'แมรี่เจนโบว์น่ารัก', en: 'Ribbon Mary Janes' },
    left: `
      <path d="M168 413 L194 413 L195 428 Q176 433 162 426 Q161 418 168 413 Z" fill="#5D4157" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M162 424 L195 424 L195 428 Q176 433 162 426 Z" fill="rgba(27,23,32,0.16)"/>
      <path d="M165 421 Q169 417 175 417" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.42"/>
      <path d="M170 416 L192 416" stroke="#FFE38A" stroke-width="3.2" stroke-linecap="round"/>
    `,
    right: `
      <path d="M206 413 L232 413 Q239 418 238 426 Q224 433 205 428 Z" fill="#5D4157" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M205 424 L238 424 Q237 426 238 426 Q224 433 205 428 Z" fill="rgba(27,23,32,0.16)"/>
      <path d="M235 421 Q231 417 225 417" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.42"/>
      <path d="M208 416 L230 416" stroke="#FFE38A" stroke-width="3.2" stroke-linecap="round"/>
    `
  },
  {
    id: 'shoe_03',
    gender: 'male',
    name: { th: 'บูทสั้นสตรีทฟ้า', en: 'Sky Short Boots' },
    left: `
      <path d="M168 398 L195 398 L196 427 Q178 432 161 427 Q161 414 168 410 Z" fill="#6BB6FF" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M164 419 Q168 413 175 413" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/>
      <path d="M161 424 L196 424 L196 430 Q178 434 161 430 Z" fill="{outline}"/>
      <path d="M164 422.5 L193 422.5" fill="none" stroke="{outline}" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.55"/>
    `,
    right: `
      <path d="M205 398 L232 398 L232 410 Q239 414 239 427 Q222 432 204 427 Z" fill="#6BB6FF" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M236 419 Q232 413 225 413" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/>
      <path d="M204 424 L239 424 L239 430 Q222 434 204 430 Z" fill="{outline}"/>
      <path d="M207 422.5 L236 422.5" fill="none" stroke="{outline}" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.55"/>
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
      <path d="M159 423 L196 423 L196 427 Q178 434 159 427 Z" fill="rgba(27,23,32,0.12)"/>
      <path d="M166 418 Q172 413 179 414" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
    `,
    right: `
      <circle cx="216" cy="409" r="6" fill="#D2A679" stroke="{outline}" stroke-width="2.4"/>
      <circle cx="232" cy="410" r="6" fill="#D2A679" stroke="{outline}" stroke-width="2.4"/>
      <path d="M204 414 Q220 407 237 414 L241 427 Q222 434 204 427 Z" fill="#E3BC93" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M204 423 L241 423 L241 427 Q222 434 204 427 Z" fill="rgba(27,23,32,0.12)"/>
      <path d="M234 418 Q228 413 221 414" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
    `
  },

  /* Phase 2 Additions (shoe_05 - shoe_25) */
  { id: 'shoe_05', gender: 'nonbinary', name: { th: 'เท้าเปล่า', en: 'Barefoot' }, left: '', right: '' },
  { id: 'shoe_06', gender: 'male', name: { th: 'ผ้าใบสปอร์ตขาวมิ้นต์', en: 'Mint Sport Kicks' }, ...buildSneaker('#FFFFFF', '#7EE2C6', '#3FB896', '#7EE2C6') },
  { id: 'shoe_07', gender: 'nonbinary', name: { th: 'ผ้าใบดาวเหลือง', en: 'Star Runner Yellow' }, ...buildSneaker('#FFE38A', '#FFFFFF', '#FF9E64', '#FFFFFF') },
  { id: 'shoe_08', gender: 'male', name: { th: 'ผ้าใบหุ้มข้อดำแดง', en: 'High-Top Retro' }, ...buildBoot('#3E344C', '#FFFFFF', 392, `<circle cx="174" cy="406" r="4" fill="#FF7B9E"/>`, `<circle cx="226" cy="406" r="4" fill="#FF7B9E"/>`) },
  { id: 'shoe_09', gender: 'female', name: { th: 'รองเท้าบัลเลต์ชมพู', en: 'Ballet Ribbon Flats' }, ...buildFlat('#FFC2DE', '#FF6BA6', `<path d="M174 412 L190 402 M190 412 L174 402" stroke="#FF6BA6" stroke-width="2.6"/>`, `<path d="M210 412 L226 402 M226 412 L210 402" stroke="#FF6BA6" stroke-width="2.6"/>`) },
  { id: 'shoe_10', gender: 'female', name: { th: 'โลฟเฟอร์นักเรียนน้ำตาล', en: 'School Loafers' }, ...buildFlat('#8E5A3E', '#5E3824', `<rect x="176" y="415" width="9" height="5" rx="2" fill="#FFE38A" stroke="{outline}" stroke-width="1.6"/>`, `<rect x="215" y="415" width="9" height="5" rx="2" fill="#FFE38A" stroke="{outline}" stroke-width="1.6"/>`) },
  { id: 'shoe_11', gender: 'male', name: { th: 'บูทคอมแบทเท่', en: 'Combat Boots' }, ...buildBoot('#4B4358', '#2C2636', 388, `<path d="M174 396 L188 396 M174 403 L188 403 M174 410 L188 410" stroke="#A699B8" stroke-width="2.2"/>`, `<path d="M212 396 L226 396 M212 403 L226 403 M212 410 L226 410" stroke="#A699B8" stroke-width="2.2"/>`) },
  { id: 'shoe_12', gender: 'female', name: { th: 'บูทกันฝนกบเขียว', en: 'Mint Rain Boots' }, ...buildBoot('#8CE5C4', '#5CC49D', 380, `<circle cx="176" cy="390" r="2.5" fill="#4A3759"/><circle cx="184" cy="390" r="2.5" fill="#4A3759"/>`, `<circle cx="216" cy="390" r="2.5" fill="#4A3759"/><circle cx="224" cy="390" r="2.5" fill="#4A3759"/>`) },
  { id: 'shoe_13', gender: 'female', name: { th: 'รองเท้าส้นตึกม่วง', en: 'Lavender Platforms' }, ...buildFlat('#C7B2FF', '#FFE38A', `<path d="M161 424 L195 424 L195 433 L161 433 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.4"/>`, `<path d="M205 424 L239 424 L239 433 L205 433 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.4"/>`) },
  {
    id: 'shoe_14',
    gender: 'nonbinary',
    name: { th: 'โรลเลอร์สเก็ตพาสเทล', en: 'Pastel Roller Skates' },
    left: `<path d="M168 396 L195 396 L195 420 Q178 424 162 419 Z" fill="#FF97C6" stroke="{outline}" stroke-width="2.8" stroke-linejoin="round"/><path d="M163 415 Q178 419 194 415 L195 420 Q178 424 162 419 Z" fill="rgba(27,23,32,0.12)"/><path d="M166 411 Q170 405 177 405" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.45"/><circle cx="168" cy="427" r="5" fill="#9EE6FF" stroke="{outline}" stroke-width="2"/><circle cx="188" cy="427" r="5" fill="#FFE38A" stroke="{outline}" stroke-width="2"/>`,
    right: `<path d="M205 396 L232 396 L238 419 Q222 424 205 420 Z" fill="#FF97C6" stroke="{outline}" stroke-width="2.8" stroke-linejoin="round"/><path d="M206 415 Q222 419 237 415 L238 419 Q222 424 205 420 Z" fill="rgba(27,23,32,0.12)"/><path d="M234 411 Q230 405 223 405" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.45"/><circle cx="212" cy="427" r="5" fill="#FFE38A" stroke="{outline}" stroke-width="2"/><circle cx="232" cy="427" r="5" fill="#9EE6FF" stroke="{outline}" stroke-width="2"/>`
  },
  {
    id: 'shoe_15',
    gender: 'female',
    name: { th: 'สลิปเปอร์กระต่ายขาว', en: 'Bunny Slippers' },
    left: `<ellipse cx="168" cy="404" rx="4.5" ry="10" fill="#FFFFFF" stroke="{outline}" stroke-width="2.2" transform="rotate(-12 168 404)"/><ellipse cx="182" cy="403" rx="4.5" ry="10" fill="#FFFFFF" stroke="{outline}" stroke-width="2.2" transform="rotate(8 182 403)"/><path d="M162 414 Q179 408 196 414 L196 427 Q178 434 159 427 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.9" stroke-linejoin="round"/><path d="M159 423 L196 423 L196 427 Q178 434 159 427 Z" fill="rgba(27,23,32,0.10)"/><circle cx="170" cy="420" r="2" fill="#FF9ED6"/>`,
    right: `<ellipse cx="218" cy="403" rx="4.5" ry="10" fill="#FFFFFF" stroke="{outline}" stroke-width="2.2" transform="rotate(-8 218 403)"/><ellipse cx="232" cy="404" rx="4.5" ry="10" fill="#FFFFFF" stroke="{outline}" stroke-width="2.2" transform="rotate(12 232 404)"/><path d="M204 414 Q221 408 238 414 L241 427 Q222 434 204 427 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.9" stroke-linejoin="round"/><path d="M204 423 L241 423 L241 427 Q222 434 204 427 Z" fill="rgba(27,23,32,0.10)"/><circle cx="230" cy="420" r="2" fill="#FF9ED6"/>`
  },
  {
    id: 'shoe_16',
    gender: 'nonbinary',
    name: { th: 'รองเท้าแตะซัมเมอร์', en: 'Summer Sandals' },
    left: `<rect x="160" y="423" width="35" height="7" rx="3.5" fill="#FFE0B5" stroke="{outline}" stroke-width="2.4"/><path d="M161 427 L194 427" fill="none" stroke="rgba(27,23,32,0.14)" stroke-width="2.6"/><path d="M165 424 Q178 411 191 424" fill="none" stroke="#6AC8FF" stroke-width="4.5" stroke-linecap="round"/><path d="M167 422 Q178 414 189 422" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.5"/>`,
    right: `<rect x="205" y="423" width="35" height="7" rx="3.5" fill="#FFE0B5" stroke="{outline}" stroke-width="2.4"/><path d="M206 427 L239 427" fill="none" stroke="rgba(27,23,32,0.14)" stroke-width="2.6"/><path d="M209 424 Q222 411 235 424" fill="none" stroke="#6AC8FF" stroke-width="4.5" stroke-linecap="round"/><path d="M211 422 Q222 414 233 422" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.5"/>`
  },
  { id: 'shoe_17', gender: 'female', name: { th: 'บูทยาวไอดอลขาว', en: 'Idol White Knee Boots' }, ...buildBoot('#FFFFFF', '#E6E0F2', 368, `<path d="M170 374 L194 374" stroke="#FFE38A" stroke-width="4"/>`, `<path d="M206 374 L230 374" stroke="#FFE38A" stroke-width="4"/>`) },
  { id: 'shoe_18', gender: 'male', name: { th: 'ผ้าใบสตรีทลาเวนเดอร์', en: 'Street Violet Sneakers' }, ...buildSneaker('#A799FF', '#4A3759', '#FFE38A', '#E8E0FF') },
  { id: 'shoe_19', gender: 'nonbinary', name: { th: 'รองเท้าหัวโตการ์ตูน', en: 'Chunky Clogs' }, ...buildFlat('#B4F0DC', '#7AD1B4', `<circle cx="172" cy="420" r="2.2" fill="#FFFFFF"/><circle cx="180" cy="421" r="2.2" fill="#FFFFFF"/>`, `<circle cx="220" cy="421" r="2.2" fill="#FFFFFF"/><circle cx="228" cy="420" r="2.2" fill="#FFFFFF"/>`) },
  { id: 'shoe_20', gender: 'female', name: { th: 'ส้นแก้วเจ้าหญิงฟ้า', en: 'Crystal Glass Heels' }, ...buildFlat('#CBEFFF', '#FFFFFF', `<path d="M172 414 L176 410 L180 414 L176 418 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="1.5"/>`, `<path d="M220 414 L224 410 L228 414 L224 418 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="1.5"/>`) },
  { id: 'shoe_21', gender: 'male', name: { th: 'รองเท้าเกี๊ยะญี่ปุ่น', en: 'Classic Geta' }, left: `<rect x="160" y="421" width="36" height="6" rx="2" fill="#D9A875" stroke="{outline}" stroke-width="2.4"/><path d="M162 423.5 L194 423.5" fill="none" stroke="#FFFFFF" stroke-width="1.3" opacity="0.45"/><rect x="166" y="427" width="6" height="5" fill="#B5804D" stroke="{outline}" stroke-width="1.8"/><rect x="184" y="427" width="6" height="5" fill="#B5804D" stroke="{outline}" stroke-width="1.8"/><path d="M168 421 Q178 412 188 421" fill="none" stroke="#FF6B7B" stroke-width="3.6" stroke-linecap="round"/>`, right: `<rect x="204" y="421" width="36" height="6" rx="2" fill="#D9A875" stroke="{outline}" stroke-width="2.4"/><path d="M206 423.5 L238 423.5" fill="none" stroke="#FFFFFF" stroke-width="1.3" opacity="0.45"/><rect x="210" y="427" width="6" height="5" fill="#B5804D" stroke="{outline}" stroke-width="1.8"/><rect x="228" y="427" width="6" height="5" fill="#B5804D" stroke="{outline}" stroke-width="1.8"/><path d="M212 421 Q222 412 232 421" fill="none" stroke="#FF6B7B" stroke-width="3.6" stroke-linecap="round"/>` },
  { id: 'shoe_22', gender: 'nonbinary', name: { th: 'รองเท้าแตะกบจิ๋ว', en: 'Froggy Slides' }, ...buildFlat('#98E39A', '#73C977', `<circle cx="169" cy="412" r="4.5" fill="#98E39A" stroke="{outline}" stroke-width="2"/><circle cx="169" cy="412" r="1.8" fill="#4A3759"/><circle cx="182" cy="412" r="4.5" fill="#98E39A" stroke="{outline}" stroke-width="2"/><circle cx="182" cy="412" r="1.8" fill="#4A3759"/>`, `<circle cx="218" cy="412" r="4.5" fill="#98E39A" stroke="{outline}" stroke-width="2"/><circle cx="218" cy="412" r="1.8" fill="#4A3759"/><circle cx="231" cy="412" r="4.5" fill="#98E39A" stroke="{outline}" stroke-width="2"/><circle cx="231" cy="412" r="1.8" fill="#4A3759"/>`) },
  { id: 'shoe_23', gender: 'male', name: { th: 'บูทนักผจญภัยน้ำตาล', en: 'Explorer Boots' }, ...buildBoot('#A87048', '#5E3824', 392, `<path d="M168 400 L195 400" stroke="#E8C79B" stroke-width="5"/>`, `<path d="M205 400 L232 400" stroke="#E8C79B" stroke-width="5"/>`) },
  { id: 'shoe_24', gender: 'female', name: { th: 'แมรี่เจนเชอร์รี่แดง', en: 'Cherry Mary Janes' }, ...buildFlat('#FF6B8A', '#FFFFFF', `<circle cx="174" cy="416" r="3" fill="#FF3E6C" stroke="{outline}" stroke-width="1.5"/>`, `<circle cx="226" cy="416" r="3" fill="#FF3E6C" stroke="{outline}" stroke-width="1.5"/>`) },
  { id: 'shoe_25', gender: 'nonbinary', name: { th: 'บูทหิมะขอบขนฟู', en: 'Snow Fur Boots' }, ...buildBoot('#A6D8FF', '#FFFFFF', 382, `<rect x="165" y="378" width="33" height="10" rx="5" fill="#FFFFFF" stroke="{outline}" stroke-width="2.4"/>`, `<rect x="202" y="378" width="33" height="10" rx="5" fill="#FFFFFF" stroke="{outline}" stroke-width="2.4"/>`) }
];

/* RuRi Dress Up — Hair Module (Phase 2: 50 Unique Styles) (build# ver 1.01) */
export const MODULE_VERSION = '1.01';

/* Modular Back Silhouettes */
const BACK = {
  short: `<path d="M126 154 C122 94 278 94 274 154 L264 202 Q200 214 136 202 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>`,
  bob: `<path d="M116 155 C112 96 288 96 284 155 L290 242 Q256 260 200 256 Q144 260 110 242 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.6" stroke-linejoin="round"/>`,
  shoulder: `<path d="M118 156 C112 94 288 94 282 156 L296 264 Q252 282 200 278 Q148 282 104 264 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.6" stroke-linejoin="round"/>`,
  longStraight: `<path d="M116 156 C110 92 290 92 284 156 L300 326 Q254 342 200 338 Q146 342 100 326 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.6" stroke-linejoin="round"/>`,
  longWavy: `<path d="M116 156 C110 92 290 92 284 156 Q306 208 292 246 Q312 292 286 336 Q244 348 200 340 Q156 348 114 336 Q88 292 108 246 Q94 208 116 156 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.6" stroke-linejoin="round"/>`,
  ponytailHi: `<path d="M236 106 Q318 102 316 196 Q314 252 284 262 Q276 218 266 178 Z" fill="{hair}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/><path d="M126 156 C122 96 278 96 274 156 L266 208 Q200 218 134 208 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  ponytailSide: `<path d="M124 148 Q74 176 80 264 Q82 308 110 314 Q122 266 128 214 Z" fill="{hair}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/><path d="M126 156 C122 96 278 96 274 156 L268 216 Q200 226 132 216 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  twinLow: `<path d="M122 182 Q88 210 90 296 Q108 308 124 292 Q132 246 128 204 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4"/><path d="M278 182 Q312 210 310 296 Q292 308 276 292 Q268 246 272 204 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4"/><path d="M126 156 C122 96 278 96 274 156 L268 216 Q200 226 132 216 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  twinHigh: `<path d="M118 148 Q70 158 72 252 Q76 300 108 296 Q130 286 128 214 Z" fill="{hair}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/><path d="M282 148 Q330 158 328 252 Q324 300 292 296 Q270 286 272 214 Z" fill="{hair}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/><path d="M124 150 C122 92 278 92 276 150 L270 218 Q200 226 130 218 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  twinDrills: `<path d="M114 148 Q72 178 96 206 Q68 238 96 266 Q72 294 102 316 Q132 288 124 214 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M286 148 Q328 178 304 206 Q332 238 304 266 Q328 294 298 316 Q268 288 276 214 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M124 152 C120 94 280 94 276 152 L270 220 Q200 228 130 220 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  singleBun: `<circle cx="200" cy="76" r="32" fill="{hair}" stroke="{outline}" stroke-width="3.5"/><circle cx="192" cy="66" r="10" fill="{hairHighlight}" opacity="0.45"/><path d="M126 156 C126 98 274 98 274 156 L268 210 Q200 218 132 210 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  lowBun: `<circle cx="200" cy="240" r="28" fill="{hair}" stroke="{outline}" stroke-width="3.4"/><path d="M124 156 C122 96 278 96 276 156 L270 224 Q200 236 130 224 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  twinBraid: `<path d="M118 190 Q98 218 112 238 Q98 264 114 284 Q102 308 118 326 Q134 306 126 282 Q138 258 126 234 Q136 210 124 190 Z" fill="{hair}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M282 190 Q302 218 288 238 Q302 264 286 284 Q298 308 282 326 Q266 306 274 282 Q262 258 274 234 Q264 210 276 190 Z" fill="{hair}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M124 154 C122 94 278 94 276 154 L270 218 Q200 228 130 218 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  sideBraid: `<path d="M276 176 Q304 208 286 234 Q306 264 286 292 Q302 318 280 342 Q262 318 274 290 Q258 262 272 232 Q260 202 272 176 Z" fill="{hair}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M122 156 C118 94 282 94 278 156 L274 232 Q200 242 126 232 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  wolf: `<path d="M120 154 C114 90 286 90 280 154 L298 228 L272 238 L286 276 L248 264 L200 278 L152 264 L114 276 L128 238 L102 228 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/>`,
  mullet: `<path d="M122 154 C116 94 284 94 278 154 L286 286 L256 274 L240 296 L200 284 L160 296 L144 274 L114 286 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/>`,
  afro: `<path d="M108 178 C84 146 94 94 136 86 C158 58 242 58 264 86 C306 94 316 146 292 178 C306 218 278 246 244 238 C222 252 178 252 156 238 C122 246 94 218 108 178 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.6" stroke-linejoin="round"/>`,
  hime: `<path d="M114 156 C110 92 290 92 286 156 L296 318 Q200 326 104 318 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.6" stroke-linejoin="round"/>`
};

/* Modular Front Bangs Silhouettes */
const FRONT = {
  blunt: `<path d="M122 176 C114 96 286 96 278 176 L272 224 Q260 218 258 178 L254 156 Q200 162 146 156 L142 178 Q140 218 128 224 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>`,
  wispy: `<path d="M124 176 C116 94 284 94 276 176 L270 214 L256 172 Q242 150 226 148 Q216 168 206 146 Q198 168 186 146 Q174 166 162 150 Q148 164 142 178 L128 214 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>`,
  sidePart: `<path d="M122 176 C116 94 284 94 278 176 L270 212 Q248 166 208 144 Q186 172 154 168 L138 208 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>`,
  curtain: `<path d="M120 182 C116 94 284 94 280 182 L268 222 Q248 168 200 128 Q152 168 132 222 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>`,
  spiky: `<path d="M122 172 L112 140 L134 128 Q146 88 200 84 Q254 88 266 128 L288 140 L278 172 L262 158 L252 186 L236 148 L218 164 L204 136 L190 166 L176 138 L158 160 L144 186 L134 156 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>`,
  curlyTop: `<path d="M118 168 Q106 130 132 114 Q146 82 182 88 Q200 72 218 88 Q254 82 268 114 Q294 130 282 168 Q258 146 236 154 Q218 138 200 156 Q182 138 164 154 Q142 146 118 168 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>`,
  slickBack: `<path d="M126 172 C122 92 278 92 274 172 Q262 136 226 130 Q200 120 174 130 Q138 136 126 172 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M158 122 Q200 100 242 122 M170 110 Q200 94 230 110" fill="none" stroke="{hairShadow}" stroke-width="2.4" stroke-linecap="round"/>`,
  asymLong: `<path d="M122 178 C114 96 286 96 278 178 L272 232 Q256 174 232 148 Q210 152 192 178 Q166 190 144 166 L128 214 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>`,
  himeBang: `<path d="M120 178 C114 94 286 94 280 178 L278 242 L254 242 L254 156 Q200 162 146 156 L146 242 L122 242 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>`,
  messy: `<path d="M118 174 L110 152 L130 132 Q142 90 198 86 Q256 88 270 130 L290 150 L282 174 L268 158 L260 194 L242 152 L226 174 L214 146 L196 176 L180 148 L164 176 L146 150 L136 192 L126 158 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>`
};

/* Optional Cute Hair Accessories */
const ACC = {
  none: '',
  shine: `<path d="M150 118 Q200 102 250 118" fill="none" stroke="{hairHighlight}" stroke-width="6.5" stroke-linecap="round" opacity="0.65"/>`,
  ahoge: `<path d="M150 118 Q200 102 250 118" fill="none" stroke="{hairHighlight}" stroke-width="6" stroke-linecap="round" opacity="0.6"/><path d="M200 94 Q212 68 228 82" fill="none" stroke="{outline}" stroke-width="3.4" stroke-linecap="round"/>`,
  bowPink: `<path d="M150 118 Q200 102 250 118" fill="none" stroke="{hairHighlight}" stroke-width="6" stroke-linecap="round" opacity="0.6"/><polygon points="200,98 178,84 182,108" fill="#FF86BE" stroke="{outline}" stroke-width="2.4"/><polygon points="200,98 222,84 218,108" fill="#FF86BE" stroke="{outline}" stroke-width="2.4"/><circle cx="200" cy="98" r="6" fill="#FFE38A" stroke="{outline}" stroke-width="2"/>`,
  clipStar: `<path d="M150 118 Q200 102 250 118" fill="none" stroke="{hairHighlight}" stroke-width="6" stroke-linecap="round" opacity="0.6"/><path d="M152 140 L156 148 L165 149 L158 154 L160 163 L152 158 L144 163 L146 154 L139 149 L148 148 Z" fill="#FFE38A" stroke="{outline}" stroke-width="2"/>`,
  clipHeart: `<path d="M150 118 Q200 102 250 118" fill="none" stroke="{hairHighlight}" stroke-width="6" stroke-linecap="round" opacity="0.6"/><path d="M248 154 C240 148 240 140 245 140 C247 140 248 143 248 143 C248 143 249 140 251 140 C256 140 256 148 248 154 Z" fill="#FF7EB6" stroke="{outline}" stroke-width="2"/>`,
  clipsDuo: `<path d="M150 118 Q200 102 250 118" fill="none" stroke="{hairHighlight}" stroke-width="6" stroke-linecap="round" opacity="0.6"/><rect x="144" y="144" width="16" height="5" rx="2.5" fill="#9EE6FF" stroke="{outline}" stroke-width="1.6" transform="rotate(-14 152 146)"/><rect x="146" y="152" width="16" height="5" rx="2.5" fill="#FF9ED6" stroke="{outline}" stroke-width="1.6" transform="rotate(-14 154 154)"/>`,
  catEars: `<polygon points="134,116 140,70 174,98" fill="{hair}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><polygon points="142,108 145,84 164,100" fill="#FFB7D5"/><polygon points="266,116 260,70 226,98" fill="{hair}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><polygon points="258,108 255,84 236,100" fill="#FFB7D5"/>`,
  bunnyEars: `<ellipse cx="154" cy="70" rx="14" ry="38" fill="{hair}" stroke="{outline}" stroke-width="3.2" transform="rotate(-12 154 70)"/><ellipse cx="154" cy="72" rx="7" ry="26" fill="#FFD1E6" transform="rotate(-12 154 72)"/><ellipse cx="246" cy="70" rx="14" ry="38" fill="{hair}" stroke="{outline}" stroke-width="3.2" transform="rotate(12 246 70)"/><ellipse cx="246" cy="72" rx="7" ry="26" fill="#FFD1E6" transform="rotate(12 246 72)"/>`,
  horns: `<path d="M148 106 Q134 72 154 64 Q156 84 168 100 Z" fill="#FFE38A" stroke="{outline}" stroke-width="2.8"/><path d="M252 106 Q266 72 246 64 Q244 84 232 100 Z" fill="#FFE38A" stroke="{outline}" stroke-width="2.8"/>`,
  headband: `<path d="M126 146 Q200 78 274 146" fill="none" stroke="#FF86BE" stroke-width="10" stroke-linecap="round"/><path d="M126 146 Q200 78 274 146" fill="none" stroke="{outline}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="10 8"/>`,
  crown: `<polygon points="168,104 176,74 190,94 200,66 210,94 224,74 232,104" fill="#FFE38A" stroke="{outline}" stroke-width="2.8" stroke-linejoin="round"/>`,
  ribbonTie: `<circle cx="118" cy="150" r="8" fill="#FF9ED6" stroke="{outline}" stroke-width="2.4"/><circle cx="282" cy="150" r="8" fill="#FF9ED6" stroke="{outline}" stroke-width="2.4"/>`,
  flowerPin: `<circle cx="248" cy="134" r="6" fill="#FFFFFF" stroke="{outline}" stroke-width="1.8"/><circle cx="258" cy="138" r="6" fill="#FFFFFF" stroke="{outline}" stroke-width="1.8"/><circle cx="254" cy="148" r="6" fill="#FFFFFF" stroke="{outline}" stroke-width="1.8"/><circle cx="244" cy="144" r="6" fill="#FFFFFF" stroke="{outline}" stroke-width="1.8"/><circle cx="251" cy="141" r="5" fill="#FFE38A" stroke="{outline}" stroke-width="1.6"/>`,
  bandana: `<path d="M124 146 Q200 106 276 146 L272 162 Q200 124 128 162 Z" fill="#7CE0C3" stroke="{outline}" stroke-width="2.6"/>`,
  halo: `<ellipse cx="200" cy="68" rx="44" ry="11" fill="none" stroke="#FFE38A" stroke-width="5"/><ellipse cx="200" cy="68" rx="44" ry="11" fill="none" stroke="{outline}" stroke-width="1.6"/>`,
  leafSprout: `<path d="M200 94 Q200 72 218 68 Q212 86 200 90 Q188 86 182 68 Q200 72 200 94 Z" fill="#7EE29A" stroke="{outline}" stroke-width="2.4"/>`
};

function makeHair(id, gender, th, en, backKey, frontKey, accKey = 'shine') {
  return {
    id,
    gender,
    name: { th, en },
    back: BACK[backKey],
    front: `${FRONT[frontKey]}${ACC[accKey]}`
  };
}

export const ITEMS = [
  /* Phase 1 Preserved IDs (hair_01 - hair_05) */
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
  },

  /* Group 1: Short / Bob (hair_06 - hair_13) */
  makeHair('hair_06', 'male', 'สั้นแสกข้างสุภาพ', 'Neat Side Part', 'short', 'sidePart', 'shine'),
  makeHair('hair_07', 'female', 'บ๊อบหน้าม้าตรง', 'Blunt Bang Bob', 'bob', 'blunt', 'clipsDuo'),
  makeHair('hair_08', 'nonbinary', 'สั้นหยิกฟูน่ารัก', 'Fluffy Curly Short', 'short', 'curlyTop', 'ahoge'),
  makeHair('hair_09', 'male', 'สั้นยุ่งสไตล์อนิเมะ', 'Messy Anime Short', 'short', 'messy', 'shine'),
  makeHair('hair_10', 'male', 'เสยเปิดหน้าผากเท่', 'Slick Back Cool', 'short', 'slickBack', 'shine'),
  makeHair('hair_11', 'nonbinary', 'บ๊อบแสกกลางเกาหลี', 'Curtain Bang Bob', 'bob', 'curtain', 'shine'),
  makeHair('hair_12', 'female', 'บ๊อบคาดผมชมพู', 'Headband Sweet Bob', 'bob', 'wispy', 'headband'),
  makeHair('hair_13', 'nonbinary', 'ผมฟูแอโฟรสดใส', 'Sunny Afro Puff', 'afro', 'curlyTop', 'clipStar'),

  /* Group 2: Shoulder / Layered (hair_14 - hair_21) */
  makeHair('hair_14', 'female', 'ประบ่ากิ๊บดาว', 'Shoulder Star Clip', 'shoulder', 'wispy', 'clipStar'),
  makeHair('hair_15', 'nonbinary', 'มัลเล็ตสตรีทสุดคูล', 'Street Mullet', 'mullet', 'spiky', 'bandana'),
  makeHair('hair_16', 'male', 'วูล์ฟคัตหน้าม้าปัด', 'Layered Wolf Side', 'wolf', 'sidePart', 'ahoge'),
  makeHair('hair_17', 'female', 'ประบ่าโบว์หวาน', 'Ribbon Shoulder', 'shoulder', 'blunt', 'bowPink'),
  makeHair('hair_18', 'nonbinary', 'ประบ่าปัดข้างอสมมาตร', 'Asym Shoulder Cut', 'shoulder', 'asymLong', 'clipsDuo'),
  makeHair('hair_19', 'male', 'มัลเล็ตยุ่งสายร็อก', 'Rockstar Mullet', 'mullet', 'messy', 'shine'),
  makeHair('hair_20', 'female', 'ประบ่าดอกไม้ข้าง', 'Floral Shoulder', 'shoulder', 'curtain', 'flowerPin'),
  makeHair('hair_21', 'nonbinary', 'ประบ่าหน่อไม้จิ๋ว', 'Sprout Bob Layer', 'shoulder', 'wispy', 'leafSprout'),

  /* Group 3: Long Straight / Wavy (hair_22 - hair_31) */
  makeHair('hair_22', 'female', 'ยาวตรงหน้าม้าเต่อ', 'Long Straight Blunt', 'longStraight', 'blunt', 'shine'),
  makeHair('hair_23', 'female', 'ยาวลอนคลื่นหวาน', 'Wavy Princess Long', 'longWavy', 'curtain', 'bowPink'),
  makeHair('hair_24', 'female', 'ฮิเมะคัตเจ้าหญิง', 'Classic Hime Cut', 'hime', 'himeBang', 'flowerPin'),
  makeHair('hair_25', 'nonbinary', 'ยาวตรงแสกข้างเท่', 'Sleek Side Long', 'longStraight', 'sidePart', 'shine'),
  makeHair('hair_26', 'female', 'ยาวลอนกิ๊บหัวใจ', 'Heart Wave Long', 'longWavy', 'wispy', 'clipHeart'),
  makeHair('hair_27', 'male', 'ยาวตรงมัดผ้าคาด', 'Samurai Bandana Long', 'longStraight', 'slickBack', 'bandana'),
  makeHair('hair_28', 'female', 'ยาวลอนมงกุฎทอง', 'Crowned Long Wave', 'longWavy', 'blunt', 'crown'),
  makeHair('hair_29', 'nonbinary', 'ยาวตรงกิ๊บคู่พาสเทล', 'Pastel Clip Long', 'longStraight', 'asymLong', 'clipsDuo'),
  makeHair('hair_30', 'female', 'ฮิเมะคาดผมไอดอล', 'Idol Hime Band', 'hime', 'himeBang', 'headband'),
  makeHair('hair_31', 'male', 'ยาวลอนพริ้วเจ้าชาย', 'Prince Wavy Long', 'longWavy', 'curtain', 'shine'),

  /* Group 4: Ponytail / Twintails / Buns (hair_32 - hair_40) */
  makeHair('hair_32', 'female', 'หางม้าสูงสปอร์ต', 'High Sport Pony', 'ponytailHi', 'wispy', 'shine'),
  makeHair('hair_33', 'nonbinary', 'หางม้าสูงสายร็อก', 'Spiky High Pony', 'ponytailHi', 'spiky', 'bandana'),
  makeHair('hair_34', 'female', 'หางม้าข้างอ่อนหวาน', 'Sweet Side Pony', 'ponytailSide', 'sidePart', 'clipHeart'),
  makeHair('hair_35', 'female', 'แกละต่ำหน้าม้าตรง', 'Low Twin Tails', 'twinLow', 'blunt', 'ribbonTie'),
  makeHair('hair_36', 'female', 'ทวินเทลยาวโบว์ชมพู', 'Long Twin Ribbon', 'twinHigh', 'wispy', 'bowPink'),
  makeHair('hair_37', 'female', 'สว่านคู่คุณหนู', 'Noble Twin Drills', 'twinDrills', 'curtain', 'crown'),
  makeHair('hair_38', 'nonbinary', 'ดังโงะสูงกิ๊บดาว', 'High Top Bun', 'singleBun', 'wispy', 'clipStar'),
  makeHair('hair_39', 'female', 'มวยต่ำกุลสตรี', 'Elegant Low Bun', 'lowBun', 'sidePart', 'flowerPin'),
  makeHair('hair_40', 'male', 'มวยสูงซามูไรเท่', 'Samurai Topknot', 'singleBun', 'slickBack', 'ahoge'),

  /* Group 5: Braids (hair_41 - hair_45) */
  makeHair('hair_41', 'female', 'เปียคู่หน้าม้าตรง', 'Cute Twin Braids', 'twinBraid', 'blunt', 'ribbonTie'),
  makeHair('hair_42', 'nonbinary', 'เปียคู่คาดผมสดใส', 'Headband Braids', 'twinBraid', 'curtain', 'headband'),
  makeHair('hair_43', 'female', 'เปียข้างดอกไม้', 'Floral Side Braid', 'sideBraid', 'sidePart', 'flowerPin'),
  makeHair('hair_44', 'male', 'เปียข้างปัดเท่', 'Cool Side Braid', 'sideBraid', 'asymLong', 'ahoge'),
  makeHair('hair_45', 'female', 'เปียคู่โบว์หัวใจ', 'Heart Twin Braids', 'twinBraid', 'wispy', 'clipHeart'),

  /* Group 6: Fantasy / Animal Ears / Special (hair_46 - hair_50) */
  makeHair('hair_46', 'nonbinary', 'บ๊อบหูแมวเหมียว', 'Neko Bob Ears', 'bob', 'wispy', 'catEars'),
  makeHair('hair_47', 'female', 'ทวินเทลหูกระต่าย', 'Bunny Twin Tails', 'twinHigh', 'blunt', 'bunnyEars'),
  makeHair('hair_48', 'male', 'วูล์ฟคัตเขาปีศาจจิ๋ว', 'Imp Horn Wolf', 'wolf', 'messy', 'horns'),
  makeHair('hair_49', 'female', 'ยาวลอนวงแหวนนางฟ้า', 'Angel Halo Wave', 'longWavy', 'wispy', 'halo'),
  makeHair('hair_50', 'nonbinary', 'สั้นหูแมวแสนซน', 'Mischief Cat Short', 'short', 'spiky', 'catEars')
];

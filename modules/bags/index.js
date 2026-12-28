/* RuRi Dress Up — Bags Module (Round C: 20 Hand-Drawn Black Ink Styles) (build# ver 1.02) */
export const MODULE_VERSION = '1.02';

export const ITEMS = [
  /* Phase 1 Preserved IDs (bag_01 - bag_04) */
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
      <path d="M233 320 Q244 330 255 320 Q244 334 233 320 Z" fill="rgba(27,23,32,0.12)"/>
      <path d="M235 310 Q237 306 241 306" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.52"/>
    `
  },
  {
    id: 'bag_03',
    gender: 'male',
    name: { th: 'เป้สะพายหลังสปอร์ต', en: 'Sport Mini Backpack' },
    back: `
      <rect x="148" y="246" width="104" height="80" rx="22" fill="#89C9FF" stroke="{outline}" stroke-width="3.4"/>
      <rect x="150" y="308" width="100" height="16" rx="10" fill="rgba(27,23,32,0.11)"/>
      <path d="M162 253 Q198 249 234 253" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.48"/>
      <rect x="164" y="276" width="72" height="32" rx="10" fill="#B5E0FF" stroke="{outline}" stroke-width="2.4"/>
      <path d="M169 282 L231 282" fill="none" stroke="{outline}" stroke-width="1.25" stroke-dasharray="4 3" opacity="0.45"/>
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
      <rect x="236" y="324" width="34" height="9" rx="5" fill="rgba(27,23,32,0.10)"/>
      <path d="M240 299 L266 299" fill="none" stroke="{outline}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42"/>
      <circle cx="247" cy="312" r="2.2" fill="{outline}"/>
      <circle cx="259" cy="312" r="2.2" fill="{outline}"/>
      <path d="M250 318 Q253 321 256 318" fill="none" stroke="{outline}" stroke-width="2" stroke-linecap="round"/>
    `
  },

  /* Phase 2 Additions (bag_05 - bag_20) — Round C Hand-Drawn Black Ink */
  {
    id: 'bag_05',
    gender: 'female',
    name: { th: 'เป้กระต่ายหูยาว', en: 'Bunny Plush Pack' },
    back: `
      <ellipse cx="176" cy="236" rx="10" ry="26" fill="#FFFFFF" stroke="{outline}" stroke-width="3" transform="rotate(-12 176 236)"/>
      <ellipse cx="224" cy="236" rx="10" ry="26" fill="#FFFFFF" stroke="{outline}" stroke-width="3" transform="rotate(12 224 236)"/>
      <rect x="152" y="248" width="96" height="78" rx="28" fill="#FFFFFF" stroke="{outline}" stroke-width="3.4"/>
      <rect x="155" y="308" width="90" height="16" rx="12" fill="rgba(27,23,32,0.09)"/>
      <circle cx="186" cy="284" r="3" fill="{outline}"/><circle cx="214" cy="284" r="3" fill="{outline}"/>
      <circle cx="200" cy="292" r="4" fill="#FF9ED6"/>
    `,
    front: `<path d="M175 242 Q170 278 168 304 M225 242 Q230 278 232 304" fill="none" stroke="#FF9ED6" stroke-width="5" stroke-linecap="round"/>`
  },
  {
    id: 'bag_06',
    gender: 'nonbinary',
    name: { th: 'กระเป๋าสะพายดาวทอง', en: 'Star Crossbody' },
    back: '',
    front: `
      <path d="M222 242 L156 308" fill="none" stroke="{outline}" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M156 292 L162 305 L176 306 L165 315 L168 329 L156 321 L144 329 L147 315 L136 306 L150 305 Z" fill="#FFE38A" stroke="{outline}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M148 309 L155 300" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" opacity="0.55"/>
    `
  },
  {
    id: 'bag_07',
    gender: 'nonbinary',
    name: { th: 'กระเป๋ารันโดะเซะรุแดง', en: 'Red Randoseru' },
    back: `
      <rect x="148" y="242" width="104" height="86" rx="18" fill="#FF6B8A" stroke="{outline}" stroke-width="3.4"/>
      <rect x="150" y="310" width="100" height="16" rx="10" fill="rgba(27,23,32,0.12)"/>
      <rect x="158" y="254" width="84" height="44" rx="10" fill="#FF89A3" stroke="{outline}" stroke-width="2.4"/>
      <path d="M164 260 L236 260" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.48"/>
      <path d="M163 292 L237 292" fill="none" stroke="{outline}" stroke-width="1.25" stroke-dasharray="4 3" opacity="0.45"/>
    `,
    front: `<path d="M175 242 Q170 280 168 306 M225 242 Q230 280 232 306" fill="none" stroke="#E04F70" stroke-width="6" stroke-linecap="round"/>`
  },
  {
    id: 'bag_08',
    gender: 'female',
    name: { th: 'อิตะแบ็กหน้าต่างใส', en: 'Window Ita Bag' },
    back: '',
    front: `
      <path d="M176 242 L238 302" fill="none" stroke="{outline}" stroke-width="3.6" stroke-linecap="round"/>
      <rect x="224" y="294" width="48" height="38" rx="10" fill="#C7B2FF" stroke="{outline}" stroke-width="3"/>
      <rect x="226" y="322" width="44" height="9" rx="4" fill="rgba(27,23,32,0.11)"/>
      <rect x="232" y="302" width="32" height="22" rx="6" fill="#E9F7FF" stroke="{outline}" stroke-width="2"/>
      <path d="M236 306 L246 306" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
      <circle cx="242" cy="313" r="4.5" fill="#FF97C6"/><circle cx="254" cy="313" r="4.5" fill="#FFE38A"/>
    `
  },
  {
    id: 'bag_09',
    gender: 'nonbinary',
    name: { th: 'กระเป๋าหมีบราวน์', en: 'Bear Shoulder Bag' },
    back: '',
    front: `
      <path d="M222 242 L162 304" fill="none" stroke="#8E5A3E" stroke-width="4" stroke-linecap="round"/>
      <circle cx="144" cy="300" r="8" fill="#C68E5E" stroke="{outline}" stroke-width="2.5"/>
      <circle cx="172" cy="300" r="8" fill="#C68E5E" stroke="{outline}" stroke-width="2.5"/>
      <circle cx="158" cy="314" r="19" fill="#D9A875" stroke="{outline}" stroke-width="3"/>
      <path d="M144 323 Q158 333 172 323 Q158 336 144 323 Z" fill="rgba(27,23,32,0.11)"/>
      <ellipse cx="158" cy="319" rx="8" ry="6" fill="#FFF0DB"/>
      <circle cx="158" cy="317" r="2.6" fill="{outline}"/>
    `
  },
  {
    id: 'bag_10',
    gender: 'female',
    name: { th: 'กระเป๋าสตรอว์เบอร์รี', en: 'Strawberry Pouch' },
    back: '',
    front: `
      <path d="M178 242 L238 300" fill="none" stroke="{outline}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M248 334 C228 326 226 300 248 298 C270 300 268 326 248 334 Z" fill="#FF6B8A" stroke="{outline}" stroke-width="3"/>
      <path d="M236 322 Q248 331 260 322 Q248 335 236 322 Z" fill="rgba(27,23,32,0.12)"/>
      <path d="M236 300 L248 292 L260 300 L248 306 Z" fill="#7CE0A0" stroke="{outline}" stroke-width="2"/>
      <circle cx="242" cy="312" r="1.8" fill="#FFE88A"/><circle cx="254" cy="312" r="1.8" fill="#FFE88A"/><circle cx="248" cy="322" r="1.8" fill="#FFE88A"/>
    `
  },
  {
    id: 'bag_11',
    gender: 'male',
    name: { th: 'เมสเซนเจอร์สตรีทดำ', en: 'Street Messenger' },
    back: '',
    front: `
      <path d="M172 242 L244 302" fill="none" stroke="{outline}" stroke-width="7" stroke-linecap="round"/>
      <rect x="220" y="294" width="52" height="38" rx="8" fill="#4E4663" stroke="{outline}" stroke-width="3"/>
      <rect x="222" y="322" width="48" height="9" rx="4" fill="rgba(27,23,32,0.16)"/>
      <path d="M220 296 L246 318 L272 296" fill="#6D6387" stroke="{outline}" stroke-width="2.4"/>
      <path d="M226 300 L246 316 L266 300" fill="none" stroke="{outline}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.45"/>
      <rect x="241" y="314" width="10" height="7" rx="2" fill="#FFE38A" stroke="{outline}" stroke-width="1.4"/>
    `
  },
  {
    id: 'bag_12',
    gender: 'nonbinary',
    name: { th: 'กระเป๋าเมฆนุ่มฟู', en: 'Fluffy Cloud Bag' },
    back: '',
    front: `
      <path d="M224 242 L156 304" fill="none" stroke="#8ad3ff" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M138 320 Q136 306 149 306 Q155 294 168 302 Q180 302 180 318 Q180 326 168 326 L146 326 Q138 326 138 320 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M140 319 Q158 325 178 319 Q178 326 168 326 L146 326 Q140 326 140 319 Z" fill="rgba(27,23,32,0.09)"/>
    `
  },
  {
    id: 'bag_13',
    gender: 'female',
    name: { th: 'เป้ปีกนางฟ้าขาว', en: 'Angel Wing Pack' },
    back: `
      <path d="M168 272 Q112 224 102 276 Q104 304 148 310 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M232 272 Q288 224 298 276 Q296 304 252 310 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M126 276 Q116 286 122 298 M274 276 Q284 286 278 298" fill="none" stroke="{outline}" stroke-width="1.45" stroke-linecap="round" opacity="0.45"/>
      <rect x="166" y="256" width="68" height="62" rx="20" fill="#FFE6F2" stroke="{outline}" stroke-width="3"/>
      <rect x="169" y="302" width="62" height="14" rx="8" fill="rgba(27,23,32,0.10)"/>
    `,
    front: `<path d="M178 242 Q174 276 172 300 M222 242 Q226 276 228 300" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>`
  },
  {
    id: 'bag_14',
    gender: 'male',
    name: { th: 'เป้จอยเกมเรโทร', en: 'Retro Game Pack' },
    back: `
      <rect x="148" y="246" width="104" height="76" rx="20" fill="#5D6491" stroke="{outline}" stroke-width="3.4"/>
      <rect x="150" y="304" width="100" height="16" rx="10" fill="rgba(27,23,32,0.14)"/>
      <path d="M162 253 L236 253" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
      <rect x="164" y="264" width="10" height="26" rx="2" fill="#FFFFFF"/>
      <rect x="156" y="272" width="26" height="10" rx="2" fill="#FFFFFF"/>
      <circle cx="222" cy="272" r="5" fill="#FF7B9E"/><circle cx="234" cy="284" r="5" fill="#7CE0C3"/>
    `,
    front: `<path d="M175 242 Q170 278 168 304 M225 242 Q230 278 232 304" fill="none" stroke="#424870" stroke-width="5.5" stroke-linecap="round"/>`
  },
  {
    id: 'bag_15',
    gender: 'female',
    name: { th: 'กระเป๋าจันทร์เสี้ยว', en: 'Crescent Moon Bag' },
    back: '',
    front: `
      <path d="M178 242 L242 296" fill="none" stroke="#B79CFF" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M244 294 A22 22 0 1 0 264 328 A15 15 0 1 1 244 294 Z" fill="#FFE38A" stroke="{outline}" stroke-width="2.9" stroke-linejoin="round"/>
      <path d="M232 306 Q229 314 233 322" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.58"/>
    `
  },
  {
    id: 'bag_16',
    gender: 'nonbinary',
    name: { th: 'กล้องถ่ายรูปวินเทจ', en: 'Vintage Camera' },
    back: '',
    front: `
      <path d="M180 242 L180 282 M220 242 L220 282" stroke="{outline}" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="176" y="278" width="48" height="34" rx="8" fill="#FFF3D6" stroke="{outline}" stroke-width="2.9"/>
      <rect x="178" y="302" width="44" height="9" rx="4" fill="rgba(27,23,32,0.10)"/>
      <rect x="184" y="272" width="14" height="7" rx="2" fill="#FF97C6" stroke="{outline}" stroke-width="2"/>
      <circle cx="200" cy="295" r="10" fill="#89C9FF" stroke="{outline}" stroke-width="2.5"/>
      <circle cx="197" cy="292" r="3" fill="#FFFFFF"/>
    `
  },
  {
    id: 'bag_17',
    gender: 'nonbinary',
    name: { th: 'กระเป๋าชานมไข่มุก', en: 'Boba Cup Bag' },
    back: '',
    front: `
      <path d="M178 242 L240 296" fill="none" stroke="{outline}" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="242" y="280" width="5" height="18" fill="#FF7EB6" stroke="{outline}" stroke-width="1.6"/>
      <path d="M232 296 L258 296 L254 334 L236 334 Z" fill="#F7D5B0" stroke="{outline}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M236 302 L238 326" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" opacity="0.5"/>
      <circle cx="240" cy="328" r="3" fill="{outline}"/><circle cx="246" cy="328" r="3" fill="{outline}"/><circle cx="250" cy="322" r="3" fill="{outline}"/>
    `
  },
  {
    id: 'bag_18',
    gender: 'female',
    name: { th: 'เป้ปีกผีเสื้อชมพู', en: 'Butterfly Wing Pack' },
    back: `
      <path d="M196 278 Q128 214 118 268 Q116 294 156 296 Q128 318 148 340 Q180 342 196 300 Z" fill="#FFA6D4" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M204 278 Q272 214 282 268 Q284 294 244 296 Q272 318 252 340 Q220 342 204 300 Z" fill="#C7B2FF" stroke="{outline}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M142 262 Q156 274 176 286 M258 262 Q244 274 224 286" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
    `,
    front: `<path d="M178 242 Q174 278 172 302 M222 242 Q226 278 228 302" fill="none" stroke="#FFE38A" stroke-width="4.2" stroke-linecap="round"/>`
  },
  {
    id: 'bag_19',
    gender: 'male',
    name: { th: 'กระเป๋าโน้ตดนตรี', en: 'Music Beat Pouch' },
    back: '',
    front: `
      <path d="M222 242 L158 300" fill="none" stroke="{outline}" stroke-width="3.6" stroke-linecap="round"/>
      <rect x="136" y="294" width="44" height="36" rx="10" fill="#7CE0C3" stroke="{outline}" stroke-width="2.9"/>
      <rect x="138" y="320" width="40" height="8" rx="4" fill="rgba(27,23,32,0.11)"/>
      <path d="M153 319 A4 3.5 0 1 1 153 312 L156 312 L156 301 L166 299 L166 305 L159 306.5 L159 316 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="1.4"/>
    `
  },
  {
    id: 'bag_20',
    gender: 'nonbinary',
    name: { th: 'โท้ทหูแมวลาเวนเดอร์', en: 'Lavender Cat Tote' },
    back: '',
    front: `
      <path d="M240 294 Q252 270 264 294" fill="none" stroke="{outline}" stroke-width="3.2" stroke-linecap="round"/>
      <polygon points="236,298 242,284 248,298" fill="#C7B2FF" stroke="{outline}" stroke-width="2.2"/>
      <polygon points="256,298 262,284 268,298" fill="#C7B2FF" stroke="{outline}" stroke-width="2.2"/>
      <rect x="232" y="296" width="40" height="38" rx="10" fill="#C7B2FF" stroke="{outline}" stroke-width="3"/>
      <rect x="234" y="324" width="36" height="9" rx="4" fill="rgba(27,23,32,0.11)"/>
      <path d="M238 302 L266 302" fill="none" stroke="{outline}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42"/>
      <path d="M244 316 Q252 324 260 316" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
    `
  }
];

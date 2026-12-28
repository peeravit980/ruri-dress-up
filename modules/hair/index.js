/* RuRi Dress Up — Hair Module (Round B: 50 Hand-Drawn Black Ink Tapered Hairstyles) (build# ver 1.02) */
export const MODULE_VERSION = '1.02';

/* Hand-Drawn Anime Ribbon/Diamond Crown Highlight */
const CROWN_SHINE = `<path d="M148 119 Q162 110 176 117 Q172 123 160 123 Z M184 113 Q200 106 216 113 Q208 119 192 119 Z M224 117 Q238 110 252 119 Q240 123 228 123 Z" fill="{hairHighlight}" opacity="0.72"/><circle cx="179" cy="117" r="2.2" fill="#FFFFFF" opacity="0.75"/><circle cx="221" cy="117" r="2.2" fill="#FFFFFF" opacity="0.75"/>`;

/* Modular Hand-Drawn Back Silhouettes (Outer Thick Ink + Fine Strand Detail) */
const BACK = {
  short: `<path d="M124 154 C120 92 280 92 276 154 L264 204 Q200 216 136 204 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M144 176 L142 201 M256 176 L258 201" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>`,
  bob: `<path d="M114 155 C110 94 290 94 286 155 L292 242 Q256 262 200 256 Q144 262 108 242 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.6" stroke-linejoin="round"/><path d="M128 188 Q126 226 136 248 M272 188 Q274 226 264 248 M158 232 L156 254 M242 232 L244 254" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>`,
  shoulder: `<path d="M116 156 C110 92 290 92 284 156 L298 264 Q252 284 200 278 Q148 284 102 264 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.6" stroke-linejoin="round"/><path d="M126 196 Q120 236 116 264 M274 196 Q280 236 284 264 M156 242 L152 274 M244 242 L248 274" fill="none" stroke="{outline}" stroke-width="1.55" stroke-linecap="round" opacity="0.5"/>`,
  longStraight: `<path d="M114 156 C108 90 292 90 286 156 L302 326 Q254 344 200 338 Q146 344 98 326 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.6" stroke-linejoin="round"/><path d="M124 202 L116 326 M152 234 L148 334 M248 234 L252 334 M276 202 L284 326" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.48"/>`,
  longWavy: `<path d="M114 156 C108 90 292 90 286 156 Q308 208 292 246 Q314 292 286 338 Q244 350 200 340 Q156 350 114 338 Q86 292 108 246 Q92 208 114 156 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.6" stroke-linejoin="round"/><path d="M120 206 Q132 240 114 276 Q130 308 122 336 M280 206 Q268 240 286 276 Q270 308 278 336 M160 250 Q172 292 158 338 M240 250 Q228 292 242 338" fill="none" stroke="{outline}" stroke-width="1.55" stroke-linecap="round" opacity="0.5"/>`,
  ponytailHi: `<path d="M236 106 Q320 100 318 196 Q316 254 284 264 Q276 218 266 178 Z" fill="{hair}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/><path d="M276 132 Q304 166 296 244 M286 164 Q306 200 290 254" fill="none" stroke="{outline}" stroke-width="1.55" stroke-linecap="round" opacity="0.52"/><path d="M126 156 C122 94 278 94 274 156 L266 208 Q200 218 134 208 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  ponytailSide: `<path d="M124 148 Q72 176 78 264 Q80 310 110 316 Q122 266 128 214 Z" fill="{hair}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/><path d="M106 184 Q88 228 98 304 M114 214 Q102 254 108 308" fill="none" stroke="{outline}" stroke-width="1.55" stroke-linecap="round" opacity="0.52"/><path d="M126 156 C122 94 278 94 274 156 L268 216 Q200 226 132 216 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  twinLow: `<path d="M122 182 Q86 210 88 298 Q108 310 124 292 Q132 246 128 204 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4"/><path d="M106 212 Q98 254 104 296" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/><path d="M278 182 Q314 210 312 298 Q292 310 276 292 Q268 246 272 204 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4"/><path d="M294 212 Q302 254 296 296" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/><path d="M126 156 C122 94 278 94 274 156 L268 216 Q200 226 132 216 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  twinHigh: `<path d="M118 148 Q68 158 70 252 Q74 302 108 298 Q130 286 128 214 Z" fill="{hair}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/><path d="M98 176 Q82 222 92 288 M110 202 Q100 246 106 292" fill="none" stroke="{outline}" stroke-width="1.55" stroke-linecap="round" opacity="0.52"/><path d="M282 148 Q332 158 330 252 Q326 302 292 298 Q270 286 272 214 Z" fill="{hair}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/><path d="M302 176 Q318 222 308 288 M290 202 Q300 246 294 292" fill="none" stroke="{outline}" stroke-width="1.55" stroke-linecap="round" opacity="0.52"/><path d="M124 150 C122 92 278 92 276 150 L270 218 Q200 226 130 218 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  twinDrills: `<path d="M114 148 Q70 178 96 206 Q66 238 96 266 Q70 294 102 318 Q132 288 124 214 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M84 196 Q104 202 118 194 M80 254 Q102 260 118 250" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round" opacity="0.55"/><path d="M286 148 Q330 178 304 206 Q334 238 304 266 Q330 294 298 318 Q268 288 276 214 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M316 196 Q296 202 282 194 M320 254 Q298 260 282 250" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round" opacity="0.55"/><path d="M124 152 C120 94 280 94 276 152 L270 220 Q200 228 130 220 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  singleBun: `<circle cx="200" cy="76" r="32" fill="{hair}" stroke="{outline}" stroke-width="3.5"/><path d="M180 68 Q200 54 220 68 M184 82 Q200 72 216 82" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.48"/><ellipse cx="192" cy="64" rx="10" ry="6" fill="{hairHighlight}" opacity="0.55" transform="rotate(-18 192 64)"/><path d="M126 156 C126 98 274 98 274 156 L268 210 Q200 218 132 210 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  lowBun: `<circle cx="200" cy="242" r="28" fill="{hair}" stroke="{outline}" stroke-width="3.4"/><path d="M184 238 Q200 228 216 238" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.48"/><path d="M124 156 C122 96 278 96 276 156 L270 224 Q200 236 130 224 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  twinBraid: `<path d="M118 190 Q96 218 112 238 Q96 264 114 284 Q100 308 118 328 Q134 306 126 282 Q138 258 126 234 Q136 210 124 190 Z" fill="{hair}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M106 216 L126 230 M106 254 L126 268 M108 290 L124 302" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round" opacity="0.65"/><path d="M282 190 Q304 218 288 238 Q304 264 286 284 Q300 308 282 328 Q266 306 274 282 Q262 258 274 234 Q264 210 276 190 Z" fill="{hair}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M294 216 L274 230 M294 254 L274 268 M292 290 L276 302" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round" opacity="0.65"/><path d="M124 154 C122 94 278 94 276 154 L270 218 Q200 228 130 218 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  sideBraid: `<path d="M276 176 Q306 208 286 234 Q308 264 286 292 Q304 318 280 344 Q262 318 274 290 Q258 262 272 232 Q260 202 272 176 Z" fill="{hair}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M272 208 L292 222 M270 248 L292 262 M270 288 L290 302" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round" opacity="0.65"/><path d="M122 156 C118 94 282 94 278 156 L274 232 Q200 242 126 232 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>`,
  wolf: `<path d="M120 154 C114 90 286 90 280 154 L300 228 L272 238 L286 278 L248 264 L200 280 L152 264 L114 278 L128 238 L100 228 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/><path d="M128 214 L116 266 M272 214 L284 266 M160 242 L154 266 M240 242 L246 266" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.52"/>`,
  mullet: `<path d="M122 154 C116 94 284 94 278 154 L288 288 L256 274 L240 298 L200 284 L160 298 L144 274 L112 288 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/><path d="M136 226 L124 278 M264 226 L276 278 M172 246 L166 286 M228 246 L234 286" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.52"/>`,
  afro: `<path d="M108 178 C84 146 94 94 136 86 C158 58 242 58 264 86 C306 94 316 146 292 178 C306 218 278 246 244 238 C222 252 178 252 156 238 C122 246 94 218 108 178 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.6" stroke-linejoin="round"/><path d="M124 114 Q138 100 152 110 M248 110 Q262 100 276 114 M114 166 Q104 182 118 192 M286 166 Q296 182 282 192" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round" opacity="0.48"/>`,
  hime: `<path d="M114 156 C110 92 290 92 286 156 L296 320 Q200 328 104 320 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.6" stroke-linejoin="round"/><path d="M130 220 L124 318 M160 240 L158 322 M240 240 L242 322 M270 220 L276 318" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.48"/>`
};

/* Modular Hand-Drawn Front Bangs (Tapered Cheek-Hugging Side Locks + Fine Strand Ink) */
const FRONT = {
  blunt: `<path d="M122 178 C114 94 286 94 278 178 L272 226 Q259 220 257 180 L254 156 Q200 163 146 156 L143 180 Q141 220 128 226 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M168 128 L166 157 M194 126 L194 159 M222 128 L224 157 M136 168 Q134 198 132 220 M264 168 Q266 198 268 220" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.54"/>`,
  wispy: `<path d="M123 178 C115 92 285 92 277 178 L270 218 L256 174 Q242 150 226 148 Q216 170 206 146 Q198 170 186 146 Q174 168 162 150 Q148 166 142 180 L128 218 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M178 126 Q182 142 186 150 M200 124 Q202 140 205 148 M224 126 Q220 142 216 152 M136 166 Q134 192 132 210 M264 166 Q266 192 268 210" fill="none" stroke="{outline}" stroke-width="1.45" stroke-linecap="round" opacity="0.52"/>`,
  sidePart: `<path d="M122 178 C116 92 284 92 278 178 L270 216 Q248 166 208 144 Q186 174 154 168 L138 212 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M214 114 Q192 140 172 162 M224 124 Q244 150 258 178 M142 168 Q138 188 139 204" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.52"/>`,
  curtain: `<path d="M120 182 C116 92 284 92 280 182 L268 224 Q248 168 200 128 Q152 168 132 224 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M200 100 L200 128 M182 126 Q154 154 136 208 M218 126 Q246 154 264 208" fill="none" stroke="{outline}" stroke-width="1.55" stroke-linecap="round" opacity="0.54"/>`,
  spiky: `<path d="M122 172 L111 140 L134 128 Q146 86 200 82 Q254 86 266 128 L289 140 L278 172 L262 158 L252 188 L236 148 L218 166 L204 136 L190 168 L176 138 L158 162 L144 188 L134 156 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M162 118 L156 152 M194 114 L190 156 M236 118 L242 152" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.52"/>`,
  curlyTop: `<path d="M118 168 Q106 130 132 114 Q146 82 182 88 Q200 72 218 88 Q254 82 268 114 Q294 130 282 168 Q258 146 236 154 Q218 138 200 156 Q182 138 164 154 Q142 146 118 168 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M148 118 Q162 132 178 122 M218 122 Q234 132 248 118" fill="none" stroke="{outline}" stroke-width="1.55" stroke-linecap="round" opacity="0.5"/>`,
  slickBack: `<path d="M126 172 C122 90 278 90 274 172 Q262 136 226 130 Q200 120 174 130 Q138 136 126 172 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M156 124 Q200 98 244 124 M170 110 Q200 92 230 110 M144 136 Q168 118 190 120 M256 136 Q232 118 210 120" fill="none" stroke="{outline}" stroke-width="1.55" stroke-linecap="round" opacity="0.5"/>`,
  asymLong: `<path d="M122 178 C114 94 286 94 278 178 L272 234 Q256 174 232 148 Q210 152 192 178 Q166 192 144 166 L128 216 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M214 122 Q196 146 184 174 M246 132 Q258 166 266 220 M144 156 L136 202" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.52"/>`,
  himeBang: `<path d="M120 178 C114 92 286 92 280 178 L278 244 L254 244 L254 156 Q200 163 146 156 L146 244 L122 244 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M174 128 L174 158 M200 126 L200 159 M226 128 L226 158 M134 172 L134 242 M266 172 L266 242" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.54"/>`,
  messy: `<path d="M118 174 L109 152 L130 132 Q142 88 198 84 Q256 86 270 130 L291 150 L282 174 L268 158 L260 196 L242 152 L226 176 L214 146 L196 178 L180 148 L164 178 L146 150 L136 194 L126 158 Z" fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/><path d="M158 122 L154 156 M192 116 L194 162 M234 120 L238 156" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.52"/>`
};

/* Hand-Drawn Hair Accessories & Anime Highlights */
const ACC = {
  none: '',
  shine: CROWN_SHINE,
  ahoge: `${CROWN_SHINE}<path d="M200 94 Q212 66 230 81 Q218 82 206 94 Z" fill="{hair}" stroke="{outline}" stroke-width="2.6" stroke-linejoin="round"/>`,
  bowPink: `${CROWN_SHINE}<path d="M200 98 L176 82 Q173 96 181 109 Z M200 98 L224 82 Q227 96 219 109 Z" fill="#FF86BE" stroke="{outline}" stroke-width="2.5" stroke-linejoin="round"/><path d="M192 96 L182 92 M208 96 L218 92" stroke="{outline}" stroke-width="1.4" stroke-linecap="round"/><circle cx="200" cy="98" r="6.2" fill="#FFE38A" stroke="{outline}" stroke-width="2.2"/>`,
  clipStar: `${CROWN_SHINE}<path d="M152 139 L156 147.5 L165 148.5 L158 154 L160 163 L152 158 L144 163 L146 154 L139 148.5 L148 147.5 Z" fill="#FFE38A" stroke="{outline}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="150" cy="149" r="1.8" fill="#FFFFFF"/>`,
  clipHeart: `${CROWN_SHINE}<path d="M248 155 C239.5 148.5 239.5 140 245 140 C247 140 248 143 248 143 C248 143 249 140 251 140 C256.5 140 256.5 148.5 248 155 Z" fill="#FF7EB6" stroke="{outline}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="244.5" cy="144" r="1.6" fill="#FFFFFF"/>`,
  clipsDuo: `${CROWN_SHINE}<rect x="143" y="143" width="17" height="5.5" rx="2.8" fill="#9EE6FF" stroke="{outline}" stroke-width="1.8" transform="rotate(-14 152 146)"/><rect x="145" y="152" width="17" height="5.5" rx="2.8" fill="#FF9ED6" stroke="{outline}" stroke-width="1.8" transform="rotate(-14 154 154)"/>`,
  catEars: `${CROWN_SHINE}<path d="M132 117 Q136 86 142 68 Q160 80 175 98 Z" fill="{hair}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M141 108 Q144 92 147 82 Q156 90 164 100 Z" fill="#FFB7D5" stroke="{outline}" stroke-width="1.4"/><path d="M268 117 Q264 86 258 68 Q240 80 225 98 Z" fill="{hair}" stroke="{outline}" stroke-width="3.2" stroke-linejoin="round"/><path d="M259 108 Q256 92 253 82 Q244 90 236 100 Z" fill="#FFB7D5" stroke="{outline}" stroke-width="1.4"/>`,
  bunnyEars: `${CROWN_SHINE}<ellipse cx="154" cy="70" rx="14" ry="38" fill="{hair}" stroke="{outline}" stroke-width="3.2" transform="rotate(-12 154 70)"/><ellipse cx="154" cy="72" rx="6.8" ry="25" fill="#FFD1E6" stroke="{outline}" stroke-width="1.4" transform="rotate(-12 154 72)"/><ellipse cx="246" cy="70" rx="14" ry="38" fill="{hair}" stroke="{outline}" stroke-width="3.2" transform="rotate(12 246 70)"/><ellipse cx="246" cy="72" rx="6.8" ry="25" fill="#FFD1E6" stroke="{outline}" stroke-width="1.4" transform="rotate(12 246 72)"/>`,
  horns: `${CROWN_SHINE}<path d="M148 106 Q133 72 154 63 Q156 84 168 100 Z" fill="#FFE38A" stroke="{outline}" stroke-width="2.8" stroke-linejoin="round"/><path d="M146 88 Q151 86 156 89 M144 78 Q149 76 153 79" fill="none" stroke="{outline}" stroke-width="1.4" stroke-linecap="round"/><path d="M252 106 Q267 72 246 63 Q244 84 232 100 Z" fill="#FFE38A" stroke="{outline}" stroke-width="2.8" stroke-linejoin="round"/><path d="M254 88 Q249 86 244 89 M256 78 Q251 76 247 79" fill="none" stroke="{outline}" stroke-width="1.4" stroke-linecap="round"/>`,
  headband: `${CROWN_SHINE}<path d="M126 146 Q200 78 274 146" fill="none" stroke="{outline}" stroke-width="13" stroke-linecap="round"/><path d="M126 146 Q200 78 274 146" fill="none" stroke="#FF86BE" stroke-width="8.5" stroke-linecap="round"/><path d="M142 134 Q200 88 258 134" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="7 7"/>`,
  crown: `${CROWN_SHINE}<polygon points="168,104 176,74 190,94 200,66 210,94 224,74 232,104" fill="#FFE38A" stroke="{outline}" stroke-width="2.8" stroke-linejoin="round"/><circle cx="200" cy="92" r="4" fill="#FF7EB6" stroke="{outline}" stroke-width="1.4"/><circle cx="183" cy="96" r="2.8" fill="#9EE6FF" stroke="{outline}" stroke-width="1.2"/><circle cx="217" cy="96" r="2.8" fill="#9EE6FF" stroke="{outline}" stroke-width="1.2"/>`,
  ribbonTie: `${CROWN_SHINE}<circle cx="118" cy="150" r="8.2" fill="#FF9ED6" stroke="{outline}" stroke-width="2.4"/><path d="M114 156 L108 168 M120 156 L118 168" stroke="#FF9ED6" stroke-width="3.2" stroke-linecap="round"/><circle cx="282" cy="150" r="8.2" fill="#FF9ED6" stroke="{outline}" stroke-width="2.4"/><path d="M286 156 L292 168 M280 156 L282 168" stroke="#FF9ED6" stroke-width="3.2" stroke-linecap="round"/>`,
  flowerPin: `${CROWN_SHINE}<circle cx="248" cy="134" r="6" fill="#FFFFFF" stroke="{outline}" stroke-width="1.9"/><circle cx="258" cy="138" r="6" fill="#FFFFFF" stroke="{outline}" stroke-width="1.9"/><circle cx="254" cy="148" r="6" fill="#FFFFFF" stroke="{outline}" stroke-width="1.9"/><circle cx="244" cy="144" r="6" fill="#FFFFFF" stroke="{outline}" stroke-width="1.9"/><circle cx="251" cy="141" r="5.2" fill="#FFE38A" stroke="{outline}" stroke-width="1.7"/>`,
  bandana: `${CROWN_SHINE}<path d="M124 146 Q200 106 276 146 L272 162 Q200 124 128 162 Z" fill="#7CE0C3" stroke="{outline}" stroke-width="2.7" stroke-linejoin="round"/><path d="M142 146 Q200 118 258 146" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-dasharray="6 5"/>`,
  halo: `${CROWN_SHINE}<ellipse cx="200" cy="68" rx="44" ry="11" fill="none" stroke="{outline}" stroke-width="7.8"/><ellipse cx="200" cy="68" rx="44" ry="11" fill="none" stroke="#FFE38A" stroke-width="4.5"/>`,
  leafSprout: `${CROWN_SHINE}<path d="M200 94 Q200 72 220 67 Q213 87 200 90 Q187 87 180 67 Q200 72 200 94 Z" fill="#7EE29A" stroke="{outline}" stroke-width="2.5" stroke-linejoin="round"/><path d="M200 90 L212 74 M200 90 L188 74" fill="none" stroke="{outline}" stroke-width="1.3" stroke-linecap="round"/>`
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
  /* Phase 1 Preserved IDs (hair_01 - hair_05) — Upgraded to Hand-Drawn Strand Linework */
  {
    id: 'hair_01',
    gender: 'female',
    name: { th: 'บ๊อบพาสเทลปอยนุ่ม', en: 'Soft Pastel Bob' },
    back: BACK.bob,
    front: `
      <path d="M122 178 C114 94 286 94 278 178 L272 226 Q260 220 258 182 Q242 152 224 146 Q212 164 200 144 Q188 164 176 146 Q158 152 142 182 Q140 220 128 226 Z"
            fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M172 126 Q175 142 176 148 M200 122 L200 144 M228 126 Q225 142 224 148 M136 170 Q134 198 132 218 M264 170 Q266 198 268 218"
            fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.54"/>
      ${ACC.ahoge}
    `
  },
  {
    id: 'hair_02',
    gender: 'male',
    name: { th: 'สั้นชี้เท่ไอดอล', en: 'Idol Spiky Short' },
    back: BACK.short,
    front: `${FRONT.spiky}${CROWN_SHINE}`
  },
  {
    id: 'hair_03',
    gender: 'female',
    name: { th: 'ทวินเทลโบว์คู่', en: 'Ribbon Twin Tails' },
    back: `
      <path d="M118 148 Q72 158 74 234 Q76 276 108 272 Q130 264 128 214 Z" fill="{hair}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M98 174 Q84 218 94 264" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.52"/>
      <path d="M282 148 Q328 158 326 234 Q324 276 292 272 Q270 264 272 214 Z" fill="{hair}" stroke="{outline}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M302 174 Q316 218 306 264" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.52"/>
      <path d="M124 150 C122 92 278 92 276 150 L270 218 Q200 226 130 218 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>
    `,
    front: `
      <path d="M126 172 C118 90 282 90 274 172 Q258 146 238 148 Q222 134 206 154 Q196 132 182 152 Q162 140 144 156 Z"
            fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M174 126 L178 150 M200 122 L202 148 M226 126 L222 148" fill="none" stroke="{outline}" stroke-width="1.45" stroke-linecap="round" opacity="0.52"/>
      <circle cx="116" cy="146" r="10.2" fill="#FFE38A" stroke="{outline}" stroke-width="2.6"/>
      <circle cx="116" cy="146" r="4" fill="#FFFFFF" opacity="0.7"/>
      <circle cx="284" cy="146" r="10.2" fill="#FFE38A" stroke="{outline}" stroke-width="2.6"/>
      <circle cx="284" cy="146" r="4" fill="#FFFFFF" opacity="0.7"/>
      ${CROWN_SHINE}
    `
  },
  {
    id: 'hair_04',
    gender: 'nonbinary',
    name: { th: 'วูล์ฟคัตประบ่า', en: 'Trendy Wolf Cut' },
    back: BACK.wolf,
    front: `
      <path d="M122 178 C114 92 286 92 278 178 L272 218 L256 176 L246 146 Q226 166 214 142 Q200 168 184 140 Q166 166 152 146 L142 180 L128 218 Z"
            fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M168 124 L164 156 M200 120 L198 160 M232 124 L236 156" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.54"/>
      ${CROWN_SHINE}
    `
  },
  {
    id: 'hair_05',
    gender: 'nonbinary',
    name: { th: 'ดังโงะคู่หูหมี', en: 'Twin Space Buns' },
    back: `
      <circle cx="132" cy="100" r="28" fill="{hair}" stroke="{outline}" stroke-width="3.5"/>
      <path d="M116 96 Q132 82 148 96" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.48"/>
      <circle cx="268" cy="100" r="28" fill="{hair}" stroke="{outline}" stroke-width="3.5"/>
      <path d="M252 96 Q268 82 284 96" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.48"/>
      <ellipse cx="126" cy="90" rx="8" ry="5" fill="{hairHighlight}" opacity="0.55" transform="rotate(-20 126 90)"/>
      <ellipse cx="262" cy="90" rx="8" ry="5" fill="{hairHighlight}" opacity="0.55" transform="rotate(-20 262 90)"/>
      <path d="M126 156 C126 98 274 98 274 156 L268 214 Q200 224 132 214 Z" fill="{hairShadow}" stroke="{outline}" stroke-width="3.4"/>
    `,
    front: `
      <path d="M126 174 C120 94 280 94 274 174 Q256 146 234 152 Q218 134 200 158 Q182 134 166 152 Q144 146 126 174 Z"
            fill="{hair}" stroke="{outline}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M174 126 L176 148 M200 122 L200 152 M226 126 L224 148" fill="none" stroke="{outline}" stroke-width="1.45" stroke-linecap="round" opacity="0.52"/>
      ${CROWN_SHINE}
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

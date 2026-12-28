/* RuRi Dress Up — Eyes Module (Round B: 36 Hand-Drawn Black Ink Calligraphic Eyes) (build# ver 1.02) */
export const MODULE_VERSION = '1.02';

function buildPair(leftContent, rightContent, base = 'round', lash = 'std') {
  /* Hand-drawn open-side sclera + soft upper-lid shadow + fine lower-lid rim */
  const shapes = {
    round: {
      l: `<ellipse cx="171" cy="179" rx="14.2" ry="16.4" fill="#FFFFFF"/><path d="M157 176 Q171 163 185 176 Q171 171 157 176 Z" fill="#DDE0F0" opacity="0.65"/><path d="M159 190 Q171 196.2 183 190.5" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round"/>`,
      r: `<ellipse cx="229" cy="179" rx="14.2" ry="16.4" fill="#FFFFFF"/><path d="M215 176 Q229 163 243 176 Q229 171 215 176 Z" fill="#DDE0F0" opacity="0.65"/><path d="M217 190.5 Q229 196.2 241 190" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round"/>`
    },
    wide: {
      l: `<ellipse cx="171" cy="180" rx="15.2" ry="15" fill="#FFFFFF"/><path d="M156 177 Q171 165 186 177 Q171 172 156 177 Z" fill="#DDE0F0" opacity="0.65"/><path d="M158 190.5 Q171 196 184 191" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round"/>`,
      r: `<ellipse cx="229" cy="180" rx="15.2" ry="15" fill="#FFFFFF"/><path d="M214 177 Q229 165 244 177 Q229 172 214 177 Z" fill="#DDE0F0" opacity="0.65"/><path d="M216 191 Q229 196 242 190.5" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round"/>`
    },
    sharp: {
      l: `<path d="M155 176 Q171 167 186 176 Q185 189 171 191 Q157 189 155 176 Z" fill="#FFFFFF"/><path d="M156 176 Q171 168 186 176 Q171 174 156 176 Z" fill="#DDE0F0" opacity="0.7"/><path d="M158 188 Q171 192.5 184 188.5" fill="none" stroke="{outline}" stroke-width="1.75" stroke-linecap="round"/>`,
      r: `<path d="M214 176 Q229 167 245 176 Q243 189 229 191 Q215 189 214 176 Z" fill="#FFFFFF"/><path d="M214 176 Q229 168 244 176 Q229 174 214 176 Z" fill="#DDE0F0" opacity="0.7"/><path d="M216 188.5 Q229 192.5 242 188" fill="none" stroke="{outline}" stroke-width="1.75" stroke-linecap="round"/>`
    },
    droopy: {
      l: `<path d="M156 180 Q171 165 186 174 Q187 191 171 194 Q155 191 156 180 Z" fill="#FFFFFF"/><path d="M157 179 Q171 167 185 175 Q171 173 157 179 Z" fill="#DDE0F0" opacity="0.65"/><path d="M158 190.5 Q171 195.8 183 191" fill="none" stroke="{outline}" stroke-width="1.65" stroke-linecap="round"/>`,
      r: `<path d="M214 174 Q229 165 244 180 Q245 191 229 194 Q213 191 214 174 Z" fill="#FFFFFF"/><path d="M215 175 Q229 167 243 179 Q229 173 215 175 Z" fill="#DDE0F0" opacity="0.65"/><path d="M217 191 Q229 195.8 242 190.5" fill="none" stroke="{outline}" stroke-width="1.65" stroke-linecap="round"/>`
    },
    cat: {
      l: `<path d="M154 170 Q172 165 186 176 Q186 190 170 192 Q155 187 154 170 Z" fill="#FFFFFF"/><path d="M155 171 Q172 167 185 176 Q171 174 155 171 Z" fill="#DDE0F0" opacity="0.68"/><path d="M158 188.5 Q170 193.5 183 189.5" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round"/>`,
      r: `<path d="M214 176 Q228 165 246 170 Q245 187 230 192 Q214 190 214 176 Z" fill="#FFFFFF"/><path d="M215 176 Q228 167 245 171 Q229 174 215 176 Z" fill="#DDE0F0" opacity="0.68"/><path d="M217 189.5 Q230 193.5 242 188.5" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round"/>`
    },
    sleepy: {
      l: `<path d="M156 178 L186 178 Q186 192 171 193 Q156 192 156 178 Z" fill="#FFFFFF"/><path d="M157 179 L185 179 L184 183 L158 183 Z" fill="#DDE0F0" opacity="0.72"/><path d="M159 190 Q171 194.5 183 190" fill="none" stroke="{outline}" stroke-width="1.65" stroke-linecap="round"/>`,
      r: `<path d="M214 178 L244 178 Q244 192 229 193 Q214 192 214 178 Z" fill="#FFFFFF"/><path d="M215 179 L243 179 L242 183 L216 183 Z" fill="#DDE0F0" opacity="0.72"/><path d="M217 190 Q229 194.5 241 190" fill="none" stroke="{outline}" stroke-width="1.65" stroke-linecap="round"/>`
    },
    tall: {
      l: `<ellipse cx="171" cy="178" rx="12.8" ry="18" fill="#FFFFFF"/><path d="M158.5 175 Q171 161 183.5 175 Q171 170 158.5 175 Z" fill="#DDE0F0" opacity="0.65"/><path d="M160 191.5 Q171 197.5 182 192" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round"/>`,
      r: `<ellipse cx="229" cy="178" rx="12.8" ry="18" fill="#FFFFFF"/><path d="M216.5 175 Q229 161 241.5 175 Q229 170 216.5 175 Z" fill="#DDE0F0" opacity="0.65"/><path d="M218 192 Q229 197.5 240 191.5" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round"/>`
    },
    none: { l: '', r: '' }
  };

  /* Calligraphic Tapered Brush Upper Lashes + Fine Eyelid Creases */
  const lashes = {
    std: {
      l: `<path d="M153.5 173.5 Q169 156 187.5 172 Q186 174 184 173 Q170 163 156.5 176.5 Q154.5 175.5 153.5 173.5 Z" fill="{outline}"/><path d="M161 161.5 Q171 156 181 160.5" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.68"/>`,
      r: `<path d="M246.5 173.5 Q231 156 212.5 172 Q214 174 216 173 Q230 163 243.5 176.5 Q245.5 175.5 246.5 173.5 Z" fill="{outline}"/><path d="M219 160.5 Q229 156 239 161.5" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.68"/>`
    },
    fluffy: {
      l: `<path d="M150 167 Q155 167 158 164 Q170 156.5 188 172.5 Q186.5 174.5 184 173.5 Q170 163.5 156.5 176.5 L153.5 174.5 Q154.5 171 150 167 Z" fill="{outline}"/><path d="M157 165 L151.5 160.5 M163 162 L159.5 157" fill="none" stroke="{outline}" stroke-width="2" stroke-linecap="round"/><path d="M161 159.5 Q172 154.5 182 159.5" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.7"/>`,
      r: `<path d="M250 167 Q245 167 242 164 Q230 156.5 212 172.5 Q213.5 174.5 216 173.5 Q230 163.5 243.5 176.5 L246.5 174.5 Q245.5 171 250 167 Z" fill="{outline}"/><path d="M243 165 L248.5 160.5 M237 162 L240.5 157" fill="none" stroke="{outline}" stroke-width="2" stroke-linecap="round"/><path d="M218 159.5 Q228 154.5 239 159.5" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.7"/>`
    },
    sharp: {
      l: `<path d="M151 171.5 L187.5 174 Q187 176.5 184.5 176.5 L155 176.5 Q152 174.5 151 171.5 Z" fill="{outline}"/><path d="M158 165.5 Q171 163 183 166" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.65"/>`,
      r: `<path d="M249 171.5 L212.5 174 Q213 176.5 215.5 176.5 L245 176.5 Q248 174.5 249 171.5 Z" fill="{outline}"/><path d="M217 166 Q229 163 242 165.5" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.65"/>`
    },
    wing: {
      l: `<path d="M149 164.5 Q155 167 159 165.5 Q172 158 187.5 173 Q186 175 183.5 174 Q171 165 156 174.5 L153.5 172.5 Q153 168.5 149 164.5 Z" fill="{outline}"/><path d="M161 161 Q172 156.5 182 161.5" fill="none" stroke="{outline}" stroke-width="1.3" stroke-linecap="round" opacity="0.68"/>`,
      r: `<path d="M251 164.5 Q245 167 241 165.5 Q228 158 212.5 173 Q214 175 216.5 174 Q229 165 244 174.5 L246.5 172.5 Q247 168.5 251 164.5 Z" fill="{outline}"/><path d="M218 161.5 Q228 156.5 239 161" fill="none" stroke="{outline}" stroke-width="1.3" stroke-linecap="round" opacity="0.68"/>`
    },
    droop: {
      l: `<path d="M152 178.5 Q167 158.5 188 171.5 Q186.5 174 184 173.5 Q169 165 155.5 181.5 Q153 180.5 152 178.5 Z" fill="{outline}"/><path d="M159 164 Q171 157.5 183 162.5" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.68"/>`,
      r: `<path d="M248 178.5 Q233 158.5 212 171.5 Q213.5 174 216 173.5 Q231 165 244.5 181.5 Q247 180.5 248 178.5 Z" fill="{outline}"/><path d="M217 162.5 Q229 157.5 241 164" fill="none" stroke="{outline}" stroke-width="1.35" stroke-linecap="round" opacity="0.68"/>`
    },
    heavy: {
      l: `<path d="M152.5 175.5 L188 175.5 L187 180 L154 180 Z" fill="{outline}"/><path d="M156 171 Q171 167.5 186 171" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.72"/>`,
      r: `<path d="M247.5 175.5 L212 175.5 L213 180 L246 180 Z" fill="{outline}"/><path d="M214 171 Q229 167.5 244 171" fill="none" stroke="{outline}" stroke-width="1.5" stroke-linecap="round" opacity="0.72"/>`
    },
    lower: {
      l: `<path d="M153.5 173.5 Q169 156 187.5 172 Q186 174 184 173 Q170 163 156.5 176.5 Z" fill="{outline}"/><path d="M158 192.5 L154.5 197 M164 195 L162.5 199" fill="none" stroke="{outline}" stroke-width="1.8" stroke-linecap="round"/>`,
      r: `<path d="M246.5 173.5 Q231 156 212.5 172 Q214 174 216 173 Q230 163 243.5 176.5 Z" fill="{outline}"/><path d="M242 192.5 L245.5 197 M236 195 L237.5 199" fill="none" stroke="{outline}" stroke-width="1.8" stroke-linecap="round"/>`
    },
    doubleLid: {
      l: `<path d="M153 174 Q170 156.5 187.5 173 Q186 175 183.5 174 Q170 163.5 156 177 Z" fill="{outline}"/><path d="M159 161 Q171 154 183 160.5" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round" opacity="0.8"/>`,
      r: `<path d="M247 174 Q230 156.5 212.5 173 Q214 175 216.5 174 Q230 163.5 244 177 Z" fill="{outline}"/><path d="M217 160.5 Q229 154 241 161" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round" opacity="0.8"/>`
    },
    none: { l: '', r: '' }
  };

  return `${shapes[base].l}${leftContent}${lashes[lash].l}${shapes[base].r}${rightContent}${lashes[lash].r}`;
}

export const ITEMS = [
  /* Phase 1 Preserved IDs (eye_01 - eye_05) — Upgraded to Calligraphic 3-Layer Glossy Hand-Drawn Style */
  {
    id: 'eye_01',
    gender: 'nonbinary',
    name: { th: 'กลมโตประกายดาว', en: 'Starry Round' },
    svg: buildPair(
      `<ellipse cx="172" cy="180.5" rx="10.2" ry="12.6" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M162 178 A10 11 0 0 1 182 178 Q172 183 162 178 Z" fill="{eyeDeep}" opacity="0.65"/><ellipse cx="172" cy="186" rx="7.6" ry="5.5" fill="{eyeLight}" opacity="0.82"/><circle cx="172" cy="180" r="4.6" fill="{eyeDeep}"/><ellipse cx="166.5" cy="172.5" rx="3.9" ry="3.2" fill="#FFFFFF" transform="rotate(-18 166.5 172.5)"/><path d="M178 183.5 L179.6 186.2 L182.5 187.2 L179.6 188.2 L178 191 L176.4 188.2 L173.5 187.2 L176.4 186.2 Z" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180.5" rx="10.2" ry="12.6" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M218 178 A10 11 0 0 1 238 178 Q228 183 218 178 Z" fill="{eyeDeep}" opacity="0.65"/><ellipse cx="228" cy="186" rx="7.6" ry="5.5" fill="{eyeLight}" opacity="0.82"/><circle cx="228" cy="180" r="4.6" fill="{eyeDeep}"/><ellipse cx="222.5" cy="172.5" rx="3.9" ry="3.2" fill="#FFFFFF" transform="rotate(-18 222.5 172.5)"/><path d="M234 183.5 L235.6 186.2 L238.5 187.2 L235.6 188.2 L234 191 L232.4 188.2 L229.5 187.2 L232.4 186.2 Z" fill="#FFFFFF"/>`,
      'round', 'std'
    )
  },
  {
    id: 'eye_02',
    gender: 'female',
    name: { th: 'ตาหวานขนตาฟู', en: 'Sweet Lash' },
    svg: buildPair(
      `<ellipse cx="172" cy="181.5" rx="10.6" ry="11.6" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M161.5 179 A10.5 10 0 0 1 182.5 179 Q172 184 161.5 179 Z" fill="{eyeDeep}" opacity="0.6"/><ellipse cx="172" cy="187" rx="7.6" ry="4.8" fill="{eyeLight}" opacity="0.88"/><ellipse cx="172" cy="180.5" rx="4.4" ry="5.2" fill="{eyeDeep}"/><circle cx="166.5" cy="174.5" r="3.8" fill="#FFFFFF"/><circle cx="177.5" cy="186.5" r="2.1" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="181.5" rx="10.6" ry="11.6" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M217.5 179 A10.5 10 0 0 1 238.5 179 Q228 184 217.5 179 Z" fill="{eyeDeep}" opacity="0.6"/><ellipse cx="228" cy="187" rx="7.6" ry="4.8" fill="{eyeLight}" opacity="0.88"/><ellipse cx="228" cy="180.5" rx="4.4" ry="5.2" fill="{eyeDeep}"/><circle cx="222.5" cy="174.5" r="3.8" fill="#FFFFFF"/><circle cx="233.5" cy="186.5" r="2.1" fill="#FFFFFF"/>`,
      'wide', 'fluffy'
    )
  },
  {
    id: 'eye_03',
    gender: 'male',
    name: { th: 'ตาคมเท่', en: 'Cool Sharp' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="9.2" ry="10.2" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M163 178 A9 9 0 0 1 181 178 Q172 182 163 178 Z" fill="{eyeDeep}" opacity="0.68"/><rect x="167.5" y="177" width="9" height="7.5" rx="3.8" fill="{eyeDeep}"/><circle cx="167" cy="174.5" r="2.9" fill="#FFFFFF"/><circle cx="176.5" cy="185" r="1.5" fill="{eyeLight}"/>`,
      `<ellipse cx="228" cy="180" rx="9.2" ry="10.2" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M219 178 A9 9 0 0 1 237 178 Q228 182 219 178 Z" fill="{eyeDeep}" opacity="0.68"/><rect x="223.5" y="177" width="9" height="7.5" rx="3.8" fill="{eyeDeep}"/><circle cx="223" cy="174.5" r="2.9" fill="#FFFFFF"/><circle cx="232.5" cy="185" r="1.5" fill="{eyeLight}"/>`,
      'sharp', 'sharp'
    )
  },
  {
    id: 'eye_04',
    gender: 'female',
    name: { th: 'ตาหัวใจวิ้งค์', en: 'Heart Sparkle' },
    svg: buildPair(
      `<ellipse cx="172" cy="180.5" rx="10.2" ry="12" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="172" cy="186" rx="7.5" ry="4.8" fill="{eyeLight}" opacity="0.8"/><path d="M172 185 C166.5 180.5 166 174.5 170 174.5 C171.5 174.5 172 176.5 172 176.5 C172 176.5 172.5 174.5 174 174.5 C178 174.5 177.5 180.5 172 185 Z" fill="#FFFFFF"/><circle cx="166.8" cy="172.5" r="2.6" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180.5" rx="10.2" ry="12" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="228" cy="186" rx="7.5" ry="4.8" fill="{eyeLight}" opacity="0.8"/><path d="M228 185 C222.5 180.5 222 174.5 226 174.5 C227.5 174.5 228 176.5 228 176.5 C228 176.5 228.5 174.5 230 174.5 C234 174.5 233.5 180.5 228 185 Z" fill="#FFFFFF"/><circle cx="222.8" cy="172.5" r="2.6" fill="#FFFFFF"/>`,
      'round', 'fluffy'
    )
  },
  {
    id: 'eye_05',
    gender: 'nonbinary',
    name: { th: 'ตาแมวขี้เล่น', en: 'Playful Cat' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="9.8" ry="11.2" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="172" cy="186" rx="6.5" ry="3.8" fill="{eyeLight}" opacity="0.75"/><ellipse cx="172" cy="180" rx="3" ry="8.8" fill="{eyeDeep}"/><circle cx="167" cy="173.5" r="3.2" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180" rx="9.8" ry="11.2" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="228" cy="186" rx="6.5" ry="3.8" fill="{eyeLight}" opacity="0.75"/><ellipse cx="228" cy="180" rx="3" ry="8.8" fill="{eyeDeep}"/><circle cx="223" cy="173.5" r="3.2" fill="#FFFFFF"/>`,
      'cat', 'wing'
    )
  },

  /* Phase 2 Preserved IDs (eye_06 - eye_36) — Upgraded to Calligraphic Hand-Drawn Style */
  {
    id: 'eye_06',
    gender: 'female',
    name: { th: 'ตาตกขี้อ้อน', en: 'Puppy Droopy' },
    svg: buildPair(
      `<ellipse cx="172" cy="182.5" rx="10.8" ry="11" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="172" cy="187" rx="8" ry="5" fill="{eyeLight}" opacity="0.82"/><circle cx="172" cy="181.5" r="4.8" fill="{eyeDeep}"/><circle cx="166" cy="175.5" r="4.1" fill="#FFFFFF"/><circle cx="177.5" cy="186.5" r="2" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="182.5" rx="10.8" ry="11" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="228" cy="187" rx="8" ry="5" fill="{eyeLight}" opacity="0.82"/><circle cx="228" cy="181.5" r="4.8" fill="{eyeDeep}"/><circle cx="222" cy="175.5" r="4.1" fill="#FFFFFF"/><circle cx="233.5" cy="186.5" r="2" fill="#FFFFFF"/>`,
      'droopy', 'droop'
    )
  },
  {
    id: 'eye_07',
    gender: 'nonbinary',
    name: { th: 'ตาง่วงงุนน่ารัก', en: 'Sleepy Chill' },
    svg: buildPair(
      `<ellipse cx="172" cy="183.5" rx="9.8" ry="7.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.4"/><ellipse cx="172" cy="187" rx="6.8" ry="3.2" fill="{eyeLight}" opacity="0.72"/><circle cx="172" cy="183.5" r="4" fill="{eyeDeep}"/><circle cx="167.5" cy="181" r="2.5" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="183.5" rx="9.8" ry="7.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.4"/><ellipse cx="228" cy="187" rx="6.8" ry="3.2" fill="{eyeLight}" opacity="0.72"/><circle cx="228" cy="183.5" r="4" fill="{eyeDeep}"/><circle cx="223.5" cy="181" r="2.5" fill="#FFFFFF"/>`,
      'sleepy', 'heavy'
    )
  },
  {
    id: 'eye_08',
    gender: 'nonbinary',
    name: { th: 'ตายิ้มหยีมีความสุข', en: 'Happy Arc Smile' },
    svg: `<path d="M154.5 184.5 Q171 163 187.5 184 Q185.5 186.5 183 184.5 Q171 170 158.5 185.5 Z" fill="{outline}"/><path d="M212.5 184 Q229 163 245.5 184.5 L241.5 185.5 Q229 170 217 184.5 Q214.5 186.5 212.5 184 Z" fill="{outline}"/><path d="M161 166 Q171 161 181 165.5 M219 165.5 Q229 161 239 166" fill="none" stroke="{outline}" stroke-width="1.4" stroke-linecap="round" opacity="0.55"/><circle cx="156" cy="174" r="2.5" fill="#FFE38A"/><circle cx="244" cy="174" r="2.5" fill="#FFE38A"/>`
  },
  {
    id: 'eye_09',
    gender: 'female',
    name: { th: 'วิ้งค์ซ้ายสุดคิวท์', en: 'Left Wink' },
    svg: `<path d="M153.5 178.5 Q170 166.5 187 181 Q185.5 183.5 182.5 182 Q170 173 157 182.5 Z" fill="{outline}"/><path d="M156 183.5 L151.5 187 M159 174 L154 170" fill="none" stroke="{outline}" stroke-width="2" stroke-linecap="round"/><ellipse cx="229" cy="179" rx="14.2" ry="16" fill="#FFFFFF"/><path d="M215 176 Q229 163 243 176 Q229 171 215 176 Z" fill="#DDE0F0" opacity="0.65"/><ellipse cx="228" cy="180.5" rx="10.2" ry="12.2" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="228" cy="186" rx="7.2" ry="5" fill="{eyeLight}" opacity="0.8"/><circle cx="228" cy="179.5" r="4.6" fill="{eyeDeep}"/><circle cx="222.5" cy="172.5" r="3.8" fill="#FFFFFF"/><path d="M246.5 173.5 Q231 156 212.5 172 Q214 174 216 173 Q230 163 243.5 176.5 Z" fill="{outline}"/><path d="M217 190.5 Q229 196 241 190" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round"/>`
  },
  {
    id: 'eye_10',
    gender: 'male',
    name: { th: 'วิ้งค์ขวาเจ้าเสน่ห์', en: 'Right Wink' },
    svg: `<ellipse cx="171" cy="179" rx="14" ry="15" fill="#FFFFFF"/><path d="M157 176 Q171 166 185 176 Q171 172 157 176 Z" fill="#DDE0F0" opacity="0.68"/><ellipse cx="172" cy="180" rx="9.4" ry="11" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><circle cx="172" cy="179" r="4.4" fill="{eyeDeep}"/><circle cx="167" cy="173" r="3.4" fill="#FFFFFF"/><path d="M152 171.5 L187.5 174 Q187 176.5 184 176.5 L155 176 Z" fill="{outline}"/><path d="M159 190 Q171 194.5 183 190" fill="none" stroke="{outline}" stroke-width="1.7" stroke-linecap="round"/><path d="M213 181 Q230 166.5 246.5 178.5 L243 182.5 Q230 173 217.5 182 Q214.5 183.5 213 181 Z" fill="{outline}"/><path d="M244 183.5 L248.5 187" fill="none" stroke="{outline}" stroke-width="2" stroke-linecap="round"/>`
  },
  {
    id: 'eye_11',
    gender: 'female',
    name: { th: 'ตาประกายเพชร', en: 'Diamond Gleam' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="10.2" ry="12.2" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><polygon points="172,171.5 178.5,180 172,188.5 165.5,180" fill="{eyeLight}"/><polygon points="172,175 175.2,180 172,185 168.8,180" fill="{eyeDeep}"/><circle cx="166.5" cy="172.5" r="3.2" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180" rx="10.2" ry="12.2" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><polygon points="228,171.5 234.5,180 228,188.5 221.5,180" fill="{eyeLight}"/><polygon points="228,175 231.2,180 228,185 224.8,180" fill="{eyeDeep}"/><circle cx="222.5" cy="172.5" r="3.2" fill="#FFFFFF"/>`,
      'round', 'fluffy'
    )
  },
  {
    id: 'eye_12',
    gender: 'nonbinary',
    name: { th: 'ตากาแล็กซีวิบวับ', en: 'Galaxy Twinkle' },
    svg: buildPair(
      `<ellipse cx="172" cy="180.5" rx="11" ry="13.2" fill="{eyeDeep}" stroke="{outline}" stroke-width="1.2"/><ellipse cx="172" cy="183" rx="8.8" ry="9.4" fill="{eye}"/><circle cx="166.8" cy="173.5" r="3.5" fill="#FFFFFF"/><circle cx="177.5" cy="176.5" r="1.9" fill="#FFE88A"/><circle cx="167.5" cy="186" r="2.1" fill="#9EE6FF"/><circle cx="176" cy="187" r="1.5" fill="#FF9ED6"/>`,
      `<ellipse cx="228" cy="180.5" rx="11" ry="13.2" fill="{eyeDeep}" stroke="{outline}" stroke-width="1.2"/><ellipse cx="228" cy="183" rx="8.8" ry="9.4" fill="{eye}"/><circle cx="222.8" cy="173.5" r="3.5" fill="#FFFFFF"/><circle cx="233.5" cy="176.5" r="1.9" fill="#FFE88A"/><circle cx="223.5" cy="186" r="2.1" fill="#9EE6FF"/><circle cx="232" cy="187" r="1.5" fill="#FF9ED6"/>`,
      'round', 'doubleLid'
    )
  },
  {
    id: 'eye_13',
    gender: 'female',
    name: { th: 'ตาเสี้ยวพระจันทร์', en: 'Crescent Moon' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="10.4" ry="12.2" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><circle cx="172" cy="179.5" r="4.8" fill="{eyeDeep}"/><path d="M166.5 183.5 Q172 191 177.5 183.5 Q172 186.8 166.5 183.5 Z" fill="#FFE88A"/><circle cx="167.5" cy="172.5" r="3.2" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180" rx="10.4" ry="12.2" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><circle cx="228" cy="179.5" r="4.8" fill="{eyeDeep}"/><path d="M222.5 183.5 Q228 191 233.5 183.5 Q228 186.8 222.5 183.5 Z" fill="#FFE88A"/><circle cx="223.5" cy="172.5" r="3.2" fill="#FFFFFF"/>`,
      'tall', 'lower'
    )
  },
  {
    id: 'eye_14',
    gender: 'male',
    name: { th: 'ตาสองสีแฟนตาซี', en: 'Heterochromia' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="9.5" ry="10.8" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="172" cy="185" rx="6.5" ry="3.6" fill="{eyeLight}" opacity="0.72"/><circle cx="172" cy="179.5" r="4.5" fill="{eyeDeep}"/><circle cx="167" cy="174" r="3" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180" rx="9.5" ry="10.8" fill="#FFB347" stroke="#9C4D14" stroke-width="1.5"/><ellipse cx="228" cy="185" rx="6.5" ry="3.6" fill="#FFE599" opacity="0.78"/><circle cx="228" cy="179.5" r="4.5" fill="#9C4D14"/><circle cx="223" cy="174" r="3" fill="#FFFFFF"/>`,
      'sharp', 'sharp'
    )
  },
  {
    id: 'eye_15',
    gender: 'nonbinary',
    name: { th: 'ตาซากุระผลิบาน', en: 'Sakura Blossom' },
    svg: buildPair(
      `<ellipse cx="172" cy="180.5" rx="10.5" ry="12.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><circle cx="172" cy="180.5" r="4.2" fill="#FFD1E6"/><circle cx="172" cy="175.5" r="2.2" fill="#FFFFFF"/><circle cx="176" cy="180.5" r="2.2" fill="#FFFFFF"/><circle cx="168" cy="180.5" r="2.2" fill="#FFFFFF"/><circle cx="172" cy="185.5" r="2.2" fill="#FFFFFF"/><circle cx="172" cy="180.5" r="2" fill="{eyeDeep}"/>`,
      `<ellipse cx="228" cy="180.5" rx="10.5" ry="12.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><circle cx="228" cy="180.5" r="4.2" fill="#FFD1E6"/><circle cx="228" cy="175.5" r="2.2" fill="#FFFFFF"/><circle cx="232" cy="180.5" r="2.2" fill="#FFFFFF"/><circle cx="224" cy="180.5" r="2.2" fill="#FFFFFF"/><circle cx="228" cy="185.5" r="2.2" fill="#FFFFFF"/><circle cx="228" cy="180.5" r="2" fill="{eyeDeep}"/>`,
      'wide', 'std'
    )
  },
  {
    id: 'eye_16',
    gender: 'nonbinary',
    name: { th: 'ตาจุดมินิมอล', en: 'Cute Dot Chibi' },
    svg: `<ellipse cx="172" cy="180" rx="8.2" ry="9" fill="{outline}"/><circle cx="169" cy="176.5" r="3" fill="#FFFFFF"/><circle cx="175" cy="183.5" r="1.4" fill="#FFFFFF"/><ellipse cx="228" cy="180" rx="8.2" ry="9" fill="{outline}"/><circle cx="225" cy="176.5" r="3" fill="#FFFFFF"/><circle cx="231" cy="183.5" r="1.4" fill="#FFFFFF"/>`
  },
  {
    id: 'eye_17',
    gender: 'male',
    name: { th: 'ตามุ่งมั่นโชเน็ง', en: 'Determined Hero' },
    svg: buildPair(
      `<ellipse cx="172" cy="180.5" rx="9" ry="10.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><circle cx="172" cy="179.5" r="5" fill="{eyeDeep}"/><rect x="165" y="172" width="5" height="4" rx="2" fill="#FFFFFF"/><circle cx="176" cy="185.5" r="1.6" fill="{eyeLight}"/>`,
      `<ellipse cx="228" cy="180.5" rx="9" ry="10.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><circle cx="228" cy="179.5" r="5" fill="{eyeDeep}"/><rect x="222" y="172" width="5" height="4" rx="2" fill="#FFFFFF"/><circle cx="232" cy="185.5" r="1.6" fill="{eyeLight}"/>`,
      'sharp', 'wing'
    )
  },
  {
    id: 'eye_18',
    gender: 'female',
    name: { th: 'ตาคลอหยดน้ำ', en: 'Teary Sparkle' },
    svg: buildPair(
      `<ellipse cx="172" cy="181.5" rx="10.5" ry="11.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="172" cy="187.5" rx="8" ry="4" fill="#CBEFFF" opacity="0.92"/><circle cx="172" cy="180.5" r="4.5" fill="{eyeDeep}"/><circle cx="166" cy="175.5" r="4" fill="#FFFFFF"/><circle cx="178" cy="188.5" r="2.5" fill="#9EE6FF"/>`,
      `<ellipse cx="228" cy="181.5" rx="10.5" ry="11.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="228" cy="187.5" rx="8" ry="4" fill="#CBEFFF" opacity="0.92"/><circle cx="228" cy="180.5" r="4.5" fill="{eyeDeep}"/><circle cx="222" cy="175.5" r="4" fill="#FFFFFF"/><circle cx="234" cy="188.5" r="2.5" fill="#9EE6FF"/>`,
      'droopy', 'lower'
    )
  },
  {
    id: 'eye_19',
    gender: 'nonbinary',
    name: { th: 'ตาก้นหอยมึนงง', en: 'Dizzy Swirl' },
    svg: buildPair(
      `<path d="M172 180 m-8.2 0 a8.2 8.2 0 1 0 16.4 0 a6 6 0 1 0 -12 0 a3.8 3.8 0 1 0 7.6 0 a1.8 1.8 0 1 0 -3.6 0" fill="none" stroke="{outline}" stroke-width="2.3" stroke-linecap="round"/>`,
      `<path d="M228 180 m-8.2 0 a8.2 8.2 0 1 0 16.4 0 a6 6 0 1 0 -12 0 a3.8 3.8 0 1 0 7.6 0 a1.8 1.8 0 1 0 -3.6 0" fill="none" stroke="{outline}" stroke-width="2.3" stroke-linecap="round"/>`,
      'wide', 'std'
    )
  },
  {
    id: 'eye_20',
    gender: 'male',
    name: { th: 'ตาจิ้งจอกเรียวคม', en: 'Sly Fox Slit' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="9" ry="10.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M172 170 L175 180 L172 190 L169 180 Z" fill="{eyeDeep}"/><circle cx="168" cy="174" r="2.6" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180" rx="9" ry="10.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M228 170 L231 180 L228 190 L225 180 Z" fill="{eyeDeep}"/><circle cx="224" cy="174" r="2.6" fill="#FFFFFF"/>`,
      'cat', 'wing'
    )
  },
  {
    id: 'eye_21',
    gender: 'female',
    name: { th: 'ตาบิ๊กอายการ์ตูน', en: 'Big Anime Glow' },
    svg: buildPair(
      `<ellipse cx="171" cy="180" rx="10.6" ry="13.8" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="171" cy="185.5" rx="8.5" ry="6.2" fill="{eyeLight}"/><circle cx="171" cy="179" r="5.4" fill="{eyeDeep}"/><circle cx="165" cy="171" r="4.6" fill="#FFFFFF"/><circle cx="177" cy="187" r="2.6" fill="#FFFFFF"/><circle cx="164" cy="183" r="1.4" fill="#FFFFFF"/>`,
      `<ellipse cx="229" cy="180" rx="10.6" ry="13.8" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="229" cy="185.5" rx="8.5" ry="6.2" fill="{eyeLight}"/><circle cx="229" cy="179" r="5.4" fill="{eyeDeep}"/><circle cx="223" cy="171" r="4.6" fill="#FFFFFF"/><circle cx="235" cy="187" r="2.6" fill="#FFFFFF"/><circle cx="222" cy="183" r="1.4" fill="#FFFFFF"/>`,
      'tall', 'fluffy'
    )
  },
  {
    id: 'eye_22',
    gender: 'nonbinary',
    name: { th: 'ตากากบาทสายเกม', en: 'Gamer Cross' },
    svg: `<path d="M160 170 L183 190 M183 170 L160 190" stroke="{outline}" stroke-width="4.4" stroke-linecap="round"/><path d="M217 170 L240 190 M240 170 L217 190" stroke="{outline}" stroke-width="4.4" stroke-linecap="round"/><circle cx="171.5" cy="180" r="3.4" fill="{eye}" stroke="{outline}" stroke-width="1.3"/><circle cx="228.5" cy="180" r="3.4" fill="{eye}" stroke="{outline}" stroke-width="1.3"/>`
  },
  {
    id: 'eye_23',
    gender: 'male',
    name: { th: 'ตามองบนขี้บ่น', en: 'Side Glance' },
    svg: buildPair(
      `<ellipse cx="178" cy="180" rx="8.2" ry="10.2" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.4"/><circle cx="179" cy="180" r="4.2" fill="{eyeDeep}"/><circle cx="175" cy="174.5" r="2.8" fill="#FFFFFF"/>`,
      `<ellipse cx="235" cy="180" rx="8.2" ry="10.2" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.4"/><circle cx="236" cy="180" r="4.2" fill="{eyeDeep}"/><circle cx="232" cy="174.5" r="2.8" fill="#FFFFFF"/>`,
      'sleepy', 'sharp'
    )
  },
  {
    id: 'eye_24',
    gender: 'female',
    name: { th: 'ตาผีเสื้อพาสเทล', en: 'Butterfly Dream' },
    svg: buildPair(
      `<ellipse cx="172" cy="180.5" rx="11" ry="12" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M172 180.5 Q164 174.5 166 182.5 Q169 186.5 172 181.5 Q175 186.5 178 182.5 Q180 174.5 172 180.5 Z" fill="{eyeLight}"/><circle cx="172" cy="179.5" r="3.4" fill="{eyeDeep}"/><circle cx="167" cy="173" r="2.8" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180.5" rx="11" ry="12" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M228 180.5 Q220 174.5 222 182.5 Q225 186.5 228 181.5 Q231 186.5 234 182.5 Q236 174.5 228 180.5 Z" fill="{eyeLight}"/><circle cx="228" cy="179.5" r="3.4" fill="{eyeDeep}"/><circle cx="223" cy="173" r="2.8" fill="#FFFFFF"/>`,
      'wide', 'doubleLid'
    )
  },
  {
    id: 'eye_25',
    gender: 'nonbinary',
    name: { th: 'ตาสีรุ้งอาร์เคด', en: 'Rainbow Prism' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="10.5" ry="12" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M163 183 A9 9 0 0 0 181 183" fill="none" stroke="#FFE38A" stroke-width="3"/><path d="M165 186 A7 7 0 0 0 179 186" fill="none" stroke="#FF9ED6" stroke-width="2.5"/><circle cx="172" cy="179" r="4.4" fill="{eyeDeep}"/><circle cx="167" cy="173" r="3.4" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180" rx="10.5" ry="12" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M219 183 A9 9 0 0 0 237 183" fill="none" stroke="#FFE38A" stroke-width="3"/><path d="M221 186 A7 7 0 0 0 235 186" fill="none" stroke="#FF9ED6" stroke-width="2.5"/><circle cx="228" cy="179" r="4.4" fill="{eyeDeep}"/><circle cx="223" cy="173" r="3.4" fill="#FFFFFF"/>`,
      'round', 'std'
    )
  },
  {
    id: 'eye_26',
    gender: 'male',
    name: { th: 'ตาแวมไพร์ดุดัน', en: 'Vampire Ring' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="10" ry="10.8" fill="{eyeDeep}" stroke="{outline}" stroke-width="1.2"/><circle cx="172" cy="180" r="6.8" fill="none" stroke="{eye}" stroke-width="2.4"/><circle cx="172" cy="180" r="2.2" fill="#FFFFFF"/><circle cx="166" cy="174" r="2.4" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180" rx="10" ry="10.8" fill="{eyeDeep}" stroke="{outline}" stroke-width="1.2"/><circle cx="228" cy="180" r="6.8" fill="none" stroke="{eye}" stroke-width="2.4"/><circle cx="228" cy="180" r="2.2" fill="#FFFFFF"/><circle cx="222" cy="174" r="2.4" fill="#FFFFFF"/>`,
      'sharp', 'heavy'
    )
  },
  {
    id: 'eye_27',
    gender: 'female',
    name: { th: 'ตาประกายดาวแฝด', en: 'Twin Stars' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="10.2" ry="12.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M172 171 L174 176 L179 176 L175 179 L176 184 L172 181 L168 184 L169 179 L165 176 L170 176 Z" fill="#FFE88A"/><circle cx="176" cy="187" r="2.1" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180" rx="10.2" ry="12.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M228 171 L230 176 L235 176 L231 179 L232 184 L228 181 L224 184 L225 179 L221 176 L226 176 Z" fill="#FFE88A"/><circle cx="232" cy="187" r="2.1" fill="#FFFFFF"/>`,
      'round', 'fluffy'
    )
  },
  {
    id: 'eye_28',
    gender: 'nonbinary',
    name: { th: 'ตาหลับพริ้มฝันหวาน', en: 'Peaceful Closed' },
    svg: `<path d="M154.5 178 Q171 192.5 187.5 178 Q186 176 183.5 177.5 Q171 186.5 158 177.5 Z" fill="{outline}"/><path d="M160 185.5 L155.5 189.5 M171 187.5 L171 192" fill="none" stroke="{outline}" stroke-width="2" stroke-linecap="round"/><path d="M212.5 178 Q229 192.5 245.5 178 L242 177.5 Q229 186.5 216.5 177.5 Q214 176 212.5 178 Z" fill="{outline}"/><path d="M240 185.5 L244.5 189.5 M229 187.5 L229 192" fill="none" stroke="{outline}" stroke-width="2" stroke-linecap="round"/>`
  },
  {
    id: 'eye_29',
    gender: 'male',
    name: { th: 'ตาหุ่นยนต์พิกเซล', en: 'Pixel Visor' },
    svg: buildPair(
      `<rect x="163" y="171" width="17" height="17" rx="4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.4"/><rect x="167" y="175" width="9" height="9" rx="2" fill="{eyeDeep}"/><rect x="165" y="173" width="4" height="4" fill="#FFFFFF"/>`,
      `<rect x="220" y="171" width="17" height="17" rx="4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.4"/><rect x="224" y="175" width="9" height="9" rx="2" fill="{eyeDeep}"/><rect x="222" y="173" width="4" height="4" fill="#FFFFFF"/>`,
      'wide', 'heavy'
    )
  },
  {
    id: 'eye_30',
    gender: 'female',
    name: { th: 'ตาหยดน้ำค้างเช้า', en: 'Morning Dew' },
    svg: buildPair(
      `<ellipse cx="172" cy="181" rx="10.2" ry="11.8" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="172" cy="186" rx="7.2" ry="4.8" fill="{eyeLight}" opacity="0.88"/><circle cx="172" cy="178" r="4.4" fill="{eyeDeep}"/><circle cx="168" cy="173" r="3" fill="#FFFFFF"/><ellipse cx="176" cy="177" rx="1.6" ry="2.2" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="181" rx="10.2" ry="11.8" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="228" cy="186" rx="7.2" ry="4.8" fill="{eyeLight}" opacity="0.88"/><circle cx="228" cy="178" r="4.4" fill="{eyeDeep}"/><circle cx="224" cy="173" r="3" fill="#FFFFFF"/><ellipse cx="232" cy="177" rx="1.6" ry="2.2" fill="#FFFFFF"/>`,
      'droopy', 'doubleLid'
    )
  },
  {
    id: 'eye_31',
    gender: 'nonbinary',
    name: { th: 'ตาขบวนโน้ตดนตรี', en: 'Music Idol' },
    svg: buildPair(
      `<ellipse cx="172" cy="180.5" rx="10.5" ry="12" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><circle cx="172" cy="180.5" r="4.6" fill="{eyeDeep}"/><circle cx="176" cy="174.5" r="3" fill="#FFFFFF"/><circle cx="166" cy="185.5" r="2.2" fill="#FFE88A"/><circle cx="169" cy="182.5" r="1.4" fill="#FF9ED6"/>`,
      `<ellipse cx="228" cy="180.5" rx="10.5" ry="12" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><circle cx="228" cy="180.5" r="4.6" fill="{eyeDeep}"/><circle cx="232" cy="174.5" r="3" fill="#FFFFFF"/><circle cx="222" cy="185.5" r="2.2" fill="#FFE88A"/><circle cx="225" cy="182.5" r="1.4" fill="#FF9ED6"/>`,
      'wide', 'wing'
    )
  },
  {
    id: 'eye_32',
    gender: 'male',
    name: { th: 'ตากว้างตกใจเบาๆ', en: 'Surprised Wide' },
    svg: buildPair(
      `<circle cx="171" cy="180" r="7.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.4"/><circle cx="171" cy="180" r="3.4" fill="{eyeDeep}"/><circle cx="168" cy="177" r="2.2" fill="#FFFFFF"/>`,
      `<circle cx="229" cy="180" r="7.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.4"/><circle cx="229" cy="180" r="3.4" fill="{eyeDeep}"/><circle cx="226" cy="177" r="2.2" fill="#FFFFFF"/>`,
      'round', 'std'
    )
  },
  {
    id: 'eye_33',
    gender: 'female',
    name: { th: 'ตาตุ๊กตาโบว์ชมพู', en: 'Doll Glossy' },
    svg: buildPair(
      `<ellipse cx="171" cy="180.5" rx="11.2" ry="13.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="171" cy="186" rx="9" ry="5.6" fill="#FFD6EC" opacity="0.88"/><circle cx="171" cy="178.5" r="4.8" fill="{eyeDeep}"/><ellipse cx="166" cy="171.5" rx="4.2" ry="3.2" fill="#FFFFFF" transform="rotate(-20 166 171.5)"/>`,
      `<ellipse cx="229" cy="180.5" rx="11.2" ry="13.4" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><ellipse cx="229" cy="186" rx="9" ry="5.6" fill="#FFD6EC" opacity="0.88"/><circle cx="229" cy="178.5" r="4.8" fill="{eyeDeep}"/><ellipse cx="224" cy="171.5" rx="4.2" ry="3.2" fill="#FFFFFF" transform="rotate(-20 224 171.5)"/>`,
      'tall', 'lower'
    )
  },
  {
    id: 'eye_34',
    gender: 'nonbinary',
    name: { th: 'ตาซ้ายดาวขวาหัวใจ', en: 'Star & Heart Duo' },
    svg: buildPair(
      `<ellipse cx="172" cy="180.5" rx="10.2" ry="12" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M172 172.5 L174 177.5 L179 178.5 L175 181.5 L176 186.5 L172 183.5 L168 186.5 L169 181.5 L165 178.5 L170 177.5 Z" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180.5" rx="10.2" ry="12" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><path d="M228 185.5 C222 181.5 222 174.5 226 174.5 C227.5 174.5 228 176.5 228 176.5 C228 176.5 228.5 174.5 230 174.5 C234 174.5 234 181.5 228 185.5 Z" fill="#FFFFFF"/>`,
      'round', 'fluffy'
    )
  },
  {
    id: 'eye_35',
    gender: 'male',
    name: { th: 'ตาเสือดาวขรึม', en: 'Amber Calm' },
    svg: buildPair(
      `<ellipse cx="172" cy="180.5" rx="9.5" ry="9" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><rect x="170" y="172.5" width="4" height="16" rx="2" fill="{eyeDeep}"/><circle cx="167" cy="175.5" r="2.6" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180.5" rx="9.5" ry="9" fill="{eye}" stroke="{eyeDeep}" stroke-width="1.5"/><rect x="226" y="172.5" width="4" height="16" rx="2" fill="{eyeDeep}"/><circle cx="223" cy="175.5" r="2.6" fill="#FFFFFF"/>`,
      'cat', 'sharp'
    )
  },
  {
    id: 'eye_36',
    gender: 'female',
    name: { th: 'ตาเจ้าหญิงขอบทอง', en: 'Royal Gold Ring' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="10.8" ry="12.6" fill="{eye}" stroke="#FFE38A" stroke-width="2"/><circle cx="172" cy="179.5" r="5" fill="{eyeDeep}"/><circle cx="167" cy="173" r="3.6" fill="#FFFFFF"/><path d="M172 184.5 L173.5 187 L176 188 L173.5 189 L172 191.5 L170.5 189 L168 188 L170.5 187 Z" fill="#FFE88A"/>`,
      `<ellipse cx="228" cy="180" rx="10.8" ry="12.6" fill="{eye}" stroke="#FFE38A" stroke-width="2"/><circle cx="228" cy="179.5" r="5" fill="{eyeDeep}"/><circle cx="223" cy="173" r="3.6" fill="#FFFFFF"/><path d="M228 184.5 L229.5 187 L232 188 L229.5 189 L228 191.5 L226.5 189 L224 188 L226.5 187 Z" fill="#FFE88A"/>`,
      'wide', 'doubleLid'
    )
  }
];

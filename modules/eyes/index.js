/* RuRi Dress Up — Eyes Module (Phase 2: 36 Unique Styles) (build# ver 1.01) */
export const MODULE_VERSION = '1.01';

function buildPair(leftContent, rightContent, base = 'round', lash = 'std') {
  const shapes = {
    round: {
      l: `<ellipse cx="171" cy="178" rx="14" ry="17" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>`,
      r: `<ellipse cx="229" cy="178" rx="14" ry="17" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>`
    },
    wide: {
      l: `<ellipse cx="171" cy="179" rx="15" ry="15.5" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>`,
      r: `<ellipse cx="229" cy="179" rx="15" ry="15.5" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>`
    },
    sharp: {
      l: `<path d="M155 175 Q171 166 186 175 Q186 188 171 190 Q156 188 155 175 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>`,
      r: `<path d="M214 175 Q229 166 245 175 Q244 188 229 190 Q214 188 214 175 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>`
    },
    droopy: {
      l: `<path d="M156 178 Q171 164 186 172 Q187 190 171 193 Q155 190 156 178 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>`,
      r: `<path d="M214 172 Q229 164 244 178 Q245 190 229 193 Q213 190 214 172 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>`
    },
    cat: {
      l: `<path d="M154 169 Q172 164 186 175 Q186 190 170 191 Q155 186 154 169 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>`,
      r: `<path d="M214 175 Q228 164 246 169 Q245 186 230 191 Q214 190 214 175 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>`
    },
    sleepy: {
      l: `<path d="M156 178 L186 178 Q186 192 171 192 Q156 192 156 178 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>`,
      r: `<path d="M214 178 L244 178 Q244 192 229 192 Q214 192 214 178 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>`
    },
    tall: {
      l: `<ellipse cx="171" cy="177" rx="12.5" ry="18.5" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>`,
      r: `<ellipse cx="229" cy="177" rx="12.5" ry="18.5" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>`
    },
    none: { l: '', r: '' }
  };

  const lashes = {
    std: {
      l: `<path d="M156 172 Q171 159 186 172" fill="none" stroke="{outline}" stroke-width="4.2" stroke-linecap="round"/>`,
      r: `<path d="M214 172 Q229 159 244 172" fill="none" stroke="{outline}" stroke-width="4.2" stroke-linecap="round"/>`
    },
    fluffy: {
      l: `<path d="M155 174 Q171 160 187 174 M156 169 L151 164 M160 165 L156 159 M166 162 L164 156" fill="none" stroke="{outline}" stroke-width="3.8" stroke-linecap="round"/>`,
      r: `<path d="M213 174 Q229 160 245 174 M244 169 L249 164 M240 165 L244 159 M234 162 L236 156" fill="none" stroke="{outline}" stroke-width="3.8" stroke-linecap="round"/>`
    },
    sharp: {
      l: `<path d="M153 172 L187 175" fill="none" stroke="{outline}" stroke-width="4.5" stroke-linecap="round"/>`,
      r: `<path d="M213 175 L247 172" fill="none" stroke="{outline}" stroke-width="4.5" stroke-linecap="round"/>`
    },
    wing: {
      l: `<path d="M151 166 L157 171 Q172 159 186 173" fill="none" stroke="{outline}" stroke-width="4.2" stroke-linecap="round"/>`,
      r: `<path d="M249 166 L243 171 Q228 159 214 173" fill="none" stroke="{outline}" stroke-width="4.2" stroke-linecap="round"/>`
    },
    droop: {
      l: `<path d="M154 177 Q170 161 187 171" fill="none" stroke="{outline}" stroke-width="4.1" stroke-linecap="round"/>`,
      r: `<path d="M213 171 Q230 161 246 177" fill="none" stroke="{outline}" stroke-width="4.1" stroke-linecap="round"/>`
    },
    heavy: {
      l: `<path d="M154 177 L188 177 M154 174 L187 174" fill="none" stroke="{outline}" stroke-width="3.6" stroke-linecap="round"/>`,
      r: `<path d="M212 177 L246 177 M213 174 L246 174" fill="none" stroke="{outline}" stroke-width="3.6" stroke-linecap="round"/>`
    },
    lower: {
      l: `<path d="M156 172 Q171 159 186 172 M159 191 L156 196 M165 194 L164 198" fill="none" stroke="{outline}" stroke-width="3.8" stroke-linecap="round"/>`,
      r: `<path d="M214 172 Q229 159 244 172 M241 191 L244 196 M235 194 L236 198" fill="none" stroke="{outline}" stroke-width="3.8" stroke-linecap="round"/>`
    },
    doubleLid: {
      l: `<path d="M156 173 Q171 160 186 173" fill="none" stroke="{outline}" stroke-width="4" stroke-linecap="round"/><path d="M161 161 Q171 155 182 160" fill="none" stroke="{outline}" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>`,
      r: `<path d="M214 173 Q229 160 244 173" fill="none" stroke="{outline}" stroke-width="4" stroke-linecap="round"/><path d="M218 160 Q229 155 239 161" fill="none" stroke="{outline}" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>`
    },
    none: { l: '', r: '' }
  };

  return `${shapes[base].l}${leftContent}${lashes[lash].l}${shapes[base].r}${rightContent}${lashes[lash].r}`;
}

export const ITEMS = [
  /* Phase 1 Preserved IDs (eye_01 - eye_05) */
  {
    id: 'eye_01',
    gender: 'nonbinary',
    name: { th: 'กลมโตประกายดาว', en: 'Starry Round' },
    svg: `
      <ellipse cx="171" cy="178" rx="14" ry="17" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>
      <ellipse cx="172" cy="180" rx="10" ry="13" fill="{eye}"/>
      <ellipse cx="172" cy="184" rx="7.5" ry="7" fill="{eyeLight}" opacity="0.7"/>
      <circle cx="172" cy="178" r="5" fill="{eyeDeep}"/>
      <circle cx="167" cy="171" r="4" fill="#FFFFFF"/>
      <path d="M178 183 L180 186 L183 187 L180 188 L178 191 L176 188 L173 187 L176 186 Z" fill="#FFFFFF"/>
      <path d="M156 172 Q171 159 186 172" fill="none" stroke="{outline}" stroke-width="4.2" stroke-linecap="round"/>

      <ellipse cx="229" cy="178" rx="14" ry="17" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>
      <ellipse cx="228" cy="180" rx="10" ry="13" fill="{eye}"/>
      <ellipse cx="228" cy="184" rx="7.5" ry="7" fill="{eyeLight}" opacity="0.7"/>
      <circle cx="228" cy="178" r="5" fill="{eyeDeep}"/>
      <circle cx="223" cy="171" r="4" fill="#FFFFFF"/>
      <path d="M234 183 L236 186 L239 187 L236 188 L234 191 L232 188 L229 187 L232 186 Z" fill="#FFFFFF"/>
      <path d="M214 172 Q229 159 244 172" fill="none" stroke="{outline}" stroke-width="4.2" stroke-linecap="round"/>
    `
  },
  {
    id: 'eye_02',
    gender: 'female',
    name: { th: 'ตาหวานขนตาฟู', en: 'Sweet Lash' },
    svg: `
      <ellipse cx="171" cy="179" rx="14.5" ry="15.5" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>
      <ellipse cx="172" cy="181" rx="10.5" ry="11.5" fill="{eye}"/>
      <ellipse cx="172" cy="186" rx="7.5" ry="5.5" fill="{eyeLight}" opacity="0.8"/>
      <ellipse cx="172" cy="179" rx="4.8" ry="5.8" fill="{eyeDeep}"/>
      <circle cx="167" cy="173" r="3.8" fill="#FFFFFF"/>
      <circle cx="177" cy="186" r="2.1" fill="#FFFFFF"/>
      <path d="M155 174 Q171 161 187 174 M157 169 L152 165 M160 165 L156 160" fill="none" stroke="{outline}" stroke-width="4" stroke-linecap="round"/>

      <ellipse cx="229" cy="179" rx="14.5" ry="15.5" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>
      <ellipse cx="228" cy="181" rx="10.5" ry="11.5" fill="{eye}"/>
      <ellipse cx="228" cy="186" rx="7.5" ry="5.5" fill="{eyeLight}" opacity="0.8"/>
      <ellipse cx="228" cy="179" rx="4.8" ry="5.8" fill="{eyeDeep}"/>
      <circle cx="223" cy="173" r="3.8" fill="#FFFFFF"/>
      <circle cx="233" cy="186" r="2.1" fill="#FFFFFF"/>
      <path d="M213 174 Q229 161 245 174 M243 169 L248 165 M240 165 L244 160" fill="none" stroke="{outline}" stroke-width="4" stroke-linecap="round"/>
    `
  },
  {
    id: 'eye_03',
    gender: 'male',
    name: { th: 'ตาคมเท่', en: 'Cool Sharp' },
    svg: `
      <path d="M155 175 Q171 166 186 175 Q186 188 171 190 Q156 188 155 175 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>
      <ellipse cx="172" cy="179" rx="9" ry="10.5" fill="{eye}"/>
      <rect x="167" y="176" width="10" height="8" rx="4" fill="{eyeDeep}"/>
      <circle cx="167" cy="173" r="3" fill="#FFFFFF"/>
      <path d="M153 172 L187 175" fill="none" stroke="{outline}" stroke-width="4.4" stroke-linecap="round"/>

      <path d="M214 175 Q229 166 245 175 Q244 188 229 190 Q214 188 214 175 Z" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>
      <ellipse cx="228" cy="179" rx="9" ry="10.5" fill="{eye}"/>
      <rect x="223" y="176" width="10" height="8" rx="4" fill="{eyeDeep}"/>
      <circle cx="223" cy="173" r="3" fill="#FFFFFF"/>
      <path d="M213 175 L247 172" fill="none" stroke="{outline}" stroke-width="4.4" stroke-linecap="round"/>
    `
  },
  {
    id: 'eye_04',
    gender: 'female',
    name: { th: 'ตาหัวใจวิ้งค์', en: 'Heart Sparkle' },
    svg: `
      <ellipse cx="171" cy="178" rx="14" ry="16" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>
      <ellipse cx="172" cy="180" rx="10" ry="12" fill="{eye}"/>
      <path d="M172 184 C167 180 166 174 170 174 C171.5 174 172 176 172 176 C172 176 172.5 174 174 174 C178 174 177 180 172 184 Z" fill="#FFFFFF"/>
      <circle cx="167" cy="171" r="2.8" fill="#FFFFFF"/>
      <path d="M156 173 Q171 160 186 173" fill="none" stroke="{outline}" stroke-width="4" stroke-linecap="round"/>

      <ellipse cx="229" cy="178" rx="14" ry="16" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>
      <ellipse cx="228" cy="180" rx="10" ry="12" fill="{eye}"/>
      <path d="M228 184 C223 180 222 174 226 174 C227.5 174 228 176 228 176 C228 176 228.5 174 230 174 C234 174 233 180 228 184 Z" fill="#FFFFFF"/>
      <circle cx="223" cy="171" r="2.8" fill="#FFFFFF"/>
      <path d="M214 173 Q229 160 244 173" fill="none" stroke="{outline}" stroke-width="4" stroke-linecap="round"/>
    `
  },
  {
    id: 'eye_05',
    gender: 'nonbinary',
    name: { th: 'ตาแมวขี้เล่น', en: 'Playful Cat' },
    svg: `
      <ellipse cx="171" cy="178" rx="13.5" ry="14.5" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>
      <ellipse cx="172" cy="179" rx="9.5" ry="11.5" fill="{eye}"/>
      <ellipse cx="172" cy="179" rx="3.2" ry="9" fill="{eyeDeep}"/>
      <circle cx="167" cy="172" r="3.4" fill="#FFFFFF"/>
      <path d="M154 169 L159 172 Q172 162 186 174" fill="none" stroke="{outline}" stroke-width="4.2" stroke-linecap="round"/>

      <ellipse cx="229" cy="178" rx="13.5" ry="14.5" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/>
      <ellipse cx="228" cy="179" rx="9.5" ry="11.5" fill="{eye}"/>
      <ellipse cx="228" cy="179" rx="3.2" ry="9" fill="{eyeDeep}"/>
      <circle cx="223" cy="172" r="3.4" fill="#FFFFFF"/>
      <path d="M246 169 L241 172 Q228 162 214 174" fill="none" stroke="{outline}" stroke-width="4.2" stroke-linecap="round"/>
    `
  },

  /* Phase 2 Additions (eye_06 - eye_36) */
  {
    id: 'eye_06',
    gender: 'female',
    name: { th: 'ตาตกขี้อ้อน', en: 'Puppy Droopy' },
    svg: buildPair(
      `<ellipse cx="172" cy="182" rx="11" ry="11" fill="{eye}"/><ellipse cx="172" cy="186" rx="8" ry="5.5" fill="{eyeLight}" opacity="0.75"/><circle cx="172" cy="181" r="5" fill="{eyeDeep}"/><circle cx="166" cy="175" r="4.2" fill="#FFFFFF"/><circle cx="177" cy="186" r="2" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="182" rx="11" ry="11" fill="{eye}"/><ellipse cx="228" cy="186" rx="8" ry="5.5" fill="{eyeLight}" opacity="0.75"/><circle cx="228" cy="181" r="5" fill="{eyeDeep}"/><circle cx="222" cy="175" r="4.2" fill="#FFFFFF"/><circle cx="233" cy="186" r="2" fill="#FFFFFF"/>`,
      'droopy', 'droop'
    )
  },
  {
    id: 'eye_07',
    gender: 'nonbinary',
    name: { th: 'ตาง่วงงุนน่ารัก', en: 'Sleepy Chill' },
    svg: buildPair(
      `<ellipse cx="172" cy="183" rx="10" ry="7.5" fill="{eye}"/><circle cx="172" cy="183" r="4.2" fill="{eyeDeep}"/><circle cx="168" cy="180" r="2.6" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="183" rx="10" ry="7.5" fill="{eye}"/><circle cx="228" cy="183" r="4.2" fill="{eyeDeep}"/><circle cx="224" cy="180" r="2.6" fill="#FFFFFF"/>`,
      'sleepy', 'heavy'
    )
  },
  {
    id: 'eye_08',
    gender: 'nonbinary',
    name: { th: 'ตายิ้มหยีมีความสุข', en: 'Happy Arc Smile' },
    svg: `<path d="M156 184 Q171 164 186 184" fill="none" stroke="{outline}" stroke-width="5" stroke-linecap="round"/><path d="M214 184 Q229 164 244 184" fill="none" stroke="{outline}" stroke-width="5" stroke-linecap="round"/><circle cx="159" cy="175" r="2.6" fill="#FFE38A"/><circle cx="241" cy="175" r="2.6" fill="#FFE38A"/>`
  },
  {
    id: 'eye_09',
    gender: 'female',
    name: { th: 'วิ้งค์ซ้ายสุดคิวท์', en: 'Left Wink' },
    svg: `<path d="M156 180 Q171 170 185 182 M157 183 L152 187" fill="none" stroke="{outline}" stroke-width="4.4" stroke-linecap="round"/><ellipse cx="229" cy="178" rx="14" ry="16" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/><ellipse cx="228" cy="180" rx="10" ry="12.5" fill="{eye}"/><ellipse cx="228" cy="184" rx="7" ry="6" fill="{eyeLight}" opacity="0.7"/><circle cx="228" cy="178" r="4.8" fill="{eyeDeep}"/><circle cx="223" cy="171" r="3.8" fill="#FFFFFF"/><path d="M214 172 Q229 159 244 172" fill="none" stroke="{outline}" stroke-width="4.2" stroke-linecap="round"/>`
  },
  {
    id: 'eye_10',
    gender: 'male',
    name: { th: 'วิ้งค์ขวาเจ้าเสน่ห์', en: 'Right Wink' },
    svg: `<ellipse cx="171" cy="178" rx="14" ry="15" fill="#FFFFFF" stroke="{outline}" stroke-width="2.6"/><ellipse cx="172" cy="179" rx="9.5" ry="11.5" fill="{eye}"/><circle cx="172" cy="178" r="4.5" fill="{eyeDeep}"/><circle cx="167" cy="172" r="3.5" fill="#FFFFFF"/><path d="M154 172 L187 174" fill="none" stroke="{outline}" stroke-width="4.4" stroke-linecap="round"/><path d="M215 182 Q229 170 244 180 M243 183 L248 187" fill="none" stroke="{outline}" stroke-width="4.4" stroke-linecap="round"/>`
  },
  {
    id: 'eye_11',
    gender: 'female',
    name: { th: 'ตาประกายเพชร', en: 'Diamond Gleam' },
    svg: buildPair(
      `<ellipse cx="172" cy="179" rx="10" ry="12" fill="{eye}"/><polygon points="172,171 178,179 172,187 166,179" fill="{eyeLight}"/><polygon points="172,174 175,179 172,184 169,179" fill="{eyeDeep}"/><circle cx="167" cy="172" r="3.2" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="179" rx="10" ry="12" fill="{eye}"/><polygon points="228,171 234,179 228,187 222,179" fill="{eyeLight}"/><polygon points="228,174 231,179 228,184 225,179" fill="{eyeDeep}"/><circle cx="223" cy="172" r="3.2" fill="#FFFFFF"/>`,
      'round', 'fluffy'
    )
  },
  {
    id: 'eye_12',
    gender: 'nonbinary',
    name: { th: 'ตากาแล็กซีวิบวับ', en: 'Galaxy Twinkle' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="11" ry="13.5" fill="{eyeDeep}"/><ellipse cx="172" cy="182" rx="9" ry="10" fill="{eye}"/><circle cx="167" cy="173" r="3.4" fill="#FFFFFF"/><circle cx="177" cy="176" r="1.8" fill="#FFE88A"/><circle cx="168" cy="185" r="2" fill="#9EE6FF"/><circle cx="176" cy="186" r="1.5" fill="#FF9ED6"/>`,
      `<ellipse cx="228" cy="180" rx="11" ry="13.5" fill="{eyeDeep}"/><ellipse cx="228" cy="182" rx="9" ry="10" fill="{eye}"/><circle cx="223" cy="173" r="3.4" fill="#FFFFFF"/><circle cx="233" cy="176" r="1.8" fill="#FFE88A"/><circle cx="224" cy="185" r="2" fill="#9EE6FF"/><circle cx="232" cy="186" r="1.5" fill="#FF9ED6"/>`,
      'round', 'doubleLid'
    )
  },
  {
    id: 'eye_13',
    gender: 'female',
    name: { th: 'ตาเสี้ยวพระจันทร์', en: 'Crescent Moon' },
    svg: buildPair(
      `<ellipse cx="172" cy="179" rx="10.5" ry="12" fill="{eye}"/><circle cx="172" cy="179" r="5" fill="{eyeDeep}"/><path d="M167 183 Q172 190 177 183 Q172 186 167 183 Z" fill="#FFE88A"/><circle cx="168" cy="172" r="3.2" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="179" rx="10.5" ry="12" fill="{eye}"/><circle cx="228" cy="179" r="5" fill="{eyeDeep}"/><path d="M223 183 Q228 190 233 183 Q228 186 223 183 Z" fill="#FFE88A"/><circle cx="224" cy="172" r="3.2" fill="#FFFFFF"/>`,
      'tall', 'lower'
    )
  },
  {
    id: 'eye_14',
    gender: 'male',
    name: { th: 'ตาสองสีแฟนตาซี', en: 'Heterochromia' },
    svg: buildPair(
      `<ellipse cx="172" cy="179" rx="9.5" ry="11" fill="{eye}"/><circle cx="172" cy="179" r="4.6" fill="{eyeDeep}"/><circle cx="167" cy="173" r="3" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="179" rx="9.5" ry="11" fill="#FFB347"/><circle cx="228" cy="179" r="4.6" fill="#B55B19"/><circle cx="223" cy="173" r="3" fill="#FFFFFF"/>`,
      'sharp', 'sharp'
    )
  },
  {
    id: 'eye_15',
    gender: 'nonbinary',
    name: { th: 'ตาซากุระผลิบาน', en: 'Sakura Blossom' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="10.5" ry="12.5" fill="{eye}"/><circle cx="172" cy="180" r="4.2" fill="#FFD1E6"/><circle cx="172" cy="175" r="2.2" fill="#FFFFFF"/><circle cx="176" cy="180" r="2.2" fill="#FFFFFF"/><circle cx="168" cy="180" r="2.2" fill="#FFFFFF"/><circle cx="172" cy="185" r="2.2" fill="#FFFFFF"/><circle cx="172" cy="180" r="2" fill="{eyeDeep}"/>`,
      `<ellipse cx="228" cy="180" rx="10.5" ry="12.5" fill="{eye}"/><circle cx="228" cy="180" r="4.2" fill="#FFD1E6"/><circle cx="228" cy="175" r="2.2" fill="#FFFFFF"/><circle cx="232" cy="180" r="2.2" fill="#FFFFFF"/><circle cx="224" cy="180" r="2.2" fill="#FFFFFF"/><circle cx="228" cy="185" r="2.2" fill="#FFFFFF"/><circle cx="228" cy="180" r="2" fill="{eyeDeep}"/>`,
      'wide', 'std'
    )
  },
  {
    id: 'eye_16',
    gender: 'nonbinary',
    name: { th: 'ตาจุดมินิมอล', en: 'Cute Dot Chibi' },
    svg: `<circle cx="172" cy="179" r="8" fill="{eyeDeep}"/><circle cx="169" cy="176" r="2.8" fill="#FFFFFF"/><circle cx="228" cy="179" r="8" fill="{eyeDeep}"/><circle cx="225" cy="176" r="2.8" fill="#FFFFFF"/>`
  },
  {
    id: 'eye_17',
    gender: 'male',
    name: { th: 'ตามุ่งมั่นโชเน็ง', en: 'Determined Hero' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="9" ry="10.5" fill="{eye}"/><circle cx="172" cy="179" r="5.2" fill="{eyeDeep}"/><rect x="165" y="171" width="5" height="4" rx="2" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180" rx="9" ry="10.5" fill="{eye}"/><circle cx="228" cy="179" r="5.2" fill="{eyeDeep}"/><rect x="222" y="171" width="5" height="4" rx="2" fill="#FFFFFF"/>`,
      'sharp', 'wing'
    )
  },
  {
    id: 'eye_18',
    gender: 'female',
    name: { th: 'ตาคลอหยดน้ำ', en: 'Teary Sparkle' },
    svg: buildPair(
      `<ellipse cx="172" cy="181" rx="10.5" ry="11.5" fill="{eye}"/><ellipse cx="172" cy="187" rx="8" ry="4" fill="#CBEFFF" opacity="0.9"/><circle cx="172" cy="180" r="4.6" fill="{eyeDeep}"/><circle cx="166" cy="175" r="4" fill="#FFFFFF"/><circle cx="178" cy="188" r="2.5" fill="#9EE6FF"/>`,
      `<ellipse cx="228" cy="181" rx="10.5" ry="11.5" fill="{eye}"/><ellipse cx="228" cy="187" rx="8" ry="4" fill="#CBEFFF" opacity="0.9"/><circle cx="228" cy="180" r="4.6" fill="{eyeDeep}"/><circle cx="222" cy="175" r="4" fill="#FFFFFF"/><circle cx="234" cy="188" r="2.5" fill="#9EE6FF"/>`,
      'droopy', 'lower'
    )
  },
  {
    id: 'eye_19',
    gender: 'nonbinary',
    name: { th: 'ตาก้นหอยมึนงง', en: 'Dizzy Swirl' },
    svg: buildPair(
      `<path d="M172 179 m-8 0 a8 8 0 1 0 16 0 a6 6 0 1 0 -12 0 a4 4 0 1 0 8 0 a2 2 0 1 0 -4 0" fill="none" stroke="{eyeDeep}" stroke-width="2.6" stroke-linecap="round"/>`,
      `<path d="M228 179 m-8 0 a8 8 0 1 0 16 0 a6 6 0 1 0 -12 0 a4 4 0 1 0 8 0 a2 2 0 1 0 -4 0" fill="none" stroke="{eyeDeep}" stroke-width="2.6" stroke-linecap="round"/>`,
      'wide', 'std'
    )
  },
  {
    id: 'eye_20',
    gender: 'male',
    name: { th: 'ตาจิ้งจอกเรียวคม', en: 'Sly Fox Slit' },
    svg: buildPair(
      `<ellipse cx="172" cy="179" rx="9" ry="10.5" fill="{eye}"/><path d="M172 169 L175 179 L172 189 L169 179 Z" fill="{eyeDeep}"/><circle cx="168" cy="173" r="2.6" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="179" rx="9" ry="10.5" fill="{eye}"/><path d="M228 169 L231 179 L228 189 L225 179 Z" fill="{eyeDeep}"/><circle cx="224" cy="173" r="2.6" fill="#FFFFFF"/>`,
      'cat', 'wing'
    )
  },
  {
    id: 'eye_21',
    gender: 'female',
    name: { th: 'ตาบิ๊กอายการ์ตูน', en: 'Big Anime Glow' },
    svg: buildPair(
      `<ellipse cx="171" cy="179" rx="10.5" ry="14" fill="{eye}"/><ellipse cx="171" cy="184" rx="8.5" ry="6.5" fill="{eyeLight}"/><circle cx="171" cy="178" r="5.6" fill="{eyeDeep}"/><circle cx="165" cy="170" r="4.6" fill="#FFFFFF"/><circle cx="177" cy="186" r="2.6" fill="#FFFFFF"/><circle cx="164" cy="182" r="1.4" fill="#FFFFFF"/>`,
      `<ellipse cx="229" cy="179" rx="10.5" ry="14" fill="{eye}"/><ellipse cx="229" cy="184" rx="8.5" ry="6.5" fill="{eyeLight}"/><circle cx="229" cy="178" r="5.6" fill="{eyeDeep}"/><circle cx="223" cy="170" r="4.6" fill="#FFFFFF"/><circle cx="235" cy="186" r="2.6" fill="#FFFFFF"/><circle cx="222" cy="182" r="1.4" fill="#FFFFFF"/>`,
      'tall', 'fluffy'
    )
  },
  {
    id: 'eye_22',
    gender: 'nonbinary',
    name: { th: 'ตากากบาทสายเกม', en: 'Gamer Cross' },
    svg: `<path d="M161 170 L182 189 M182 170 L161 189" stroke="{outline}" stroke-width="4.6" stroke-linecap="round"/><path d="M218 170 L239 189 M239 170 L218 189" stroke="{outline}" stroke-width="4.6" stroke-linecap="round"/><circle cx="171" cy="179" r="3" fill="{eye}"/><circle cx="229" cy="179" r="3" fill="{eye}"/>`
  },
  {
    id: 'eye_23',
    gender: 'male',
    name: { th: 'ตามองบนขี้บ่น', en: 'Side Glance' },
    svg: buildPair(
      `<ellipse cx="178" cy="179" rx="8.2" ry="10.5" fill="{eye}"/><circle cx="179" cy="179" r="4.4" fill="{eyeDeep}"/><circle cx="175" cy="173" r="2.8" fill="#FFFFFF"/>`,
      `<ellipse cx="235" cy="179" rx="8.2" ry="10.5" fill="{eye}"/><circle cx="236" cy="179" r="4.4" fill="{eyeDeep}"/><circle cx="232" cy="173" r="2.8" fill="#FFFFFF"/>`,
      'sleepy', 'sharp'
    )
  },
  {
    id: 'eye_24',
    gender: 'female',
    name: { th: 'ตาผีเสื้อพาสเทล', en: 'Butterfly Dream' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="11" ry="12" fill="{eye}"/><path d="M172 180 Q164 174 166 182 Q169 186 172 181 Q175 186 178 182 Q180 174 172 180 Z" fill="{eyeLight}"/><circle cx="172" cy="179" r="3.4" fill="{eyeDeep}"/><circle cx="167" cy="172" r="2.8" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180" rx="11" ry="12" fill="{eye}"/><path d="M228 180 Q220 174 222 182 Q225 186 228 181 Q231 186 234 182 Q236 174 228 180 Z" fill="{eyeLight}"/><circle cx="228" cy="179" r="3.4" fill="{eyeDeep}"/><circle cx="223" cy="172" r="2.8" fill="#FFFFFF"/>`,
      'wide', 'doubleLid'
    )
  },
  {
    id: 'eye_25',
    gender: 'nonbinary',
    name: { th: 'ตาสีรุ้งอาร์เคด', en: 'Rainbow Prism' },
    svg: buildPair(
      `<ellipse cx="172" cy="179" rx="10.5" ry="12" fill="{eye}"/><path d="M163 182 A9 9 0 0 0 181 182" fill="none" stroke="#FFE38A" stroke-width="3"/><path d="M165 185 A7 7 0 0 0 179 185" fill="none" stroke="#FF9ED6" stroke-width="2.5"/><circle cx="172" cy="178" r="4.5" fill="{eyeDeep}"/><circle cx="167" cy="172" r="3.5" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="179" rx="10.5" ry="12" fill="{eye}"/><path d="M219 182 A9 9 0 0 0 237 182" fill="none" stroke="#FFE38A" stroke-width="3"/><path d="M221 185 A7 7 0 0 0 235 185" fill="none" stroke="#FF9ED6" stroke-width="2.5"/><circle cx="228" cy="178" r="4.5" fill="{eyeDeep}"/><circle cx="223" cy="172" r="3.5" fill="#FFFFFF"/>`,
      'round', 'std'
    )
  },
  {
    id: 'eye_26',
    gender: 'male',
    name: { th: 'ตาแวมไพร์ดุดัน', en: 'Vampire Ring' },
    svg: buildPair(
      `<ellipse cx="172" cy="179" rx="10" ry="11" fill="{eyeDeep}"/><circle cx="172" cy="179" r="7" fill="none" stroke="{eye}" stroke-width="2.4"/><circle cx="172" cy="179" r="2.2" fill="#FFFFFF"/><circle cx="166" cy="173" r="2.4" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="179" rx="10" ry="11" fill="{eyeDeep}"/><circle cx="228" cy="179" r="7" fill="none" stroke="{eye}" stroke-width="2.4"/><circle cx="228" cy="179" r="2.2" fill="#FFFFFF"/><circle cx="222" cy="173" r="2.4" fill="#FFFFFF"/>`,
      'sharp', 'heavy'
    )
  },
  {
    id: 'eye_27',
    gender: 'female',
    name: { th: 'ตาประกายดาวแฝด', en: 'Twin Stars' },
    svg: buildPair(
      `<ellipse cx="172" cy="179" rx="10" ry="12.5" fill="{eye}"/><path d="M172 170 L174 175 L179 175 L175 178 L176 183 L172 180 L168 183 L169 178 L165 175 L170 175 Z" fill="#FFE88A"/><circle cx="176" cy="186" r="2" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="179" rx="10" ry="12.5" fill="{eye}"/><path d="M228 170 L230 175 L235 175 L231 178 L232 183 L228 180 L224 183 L225 178 L221 175 L226 175 Z" fill="#FFE88A"/><circle cx="232" cy="186" r="2" fill="#FFFFFF"/>`,
      'round', 'fluffy'
    )
  },
  {
    id: 'eye_28',
    gender: 'nonbinary',
    name: { th: 'ตาหลับพริ้มฝันหวาน', en: 'Peaceful Closed' },
    svg: `<path d="M156 178 Q171 190 186 178 M160 184 L156 188 M171 185 L171 190" fill="none" stroke="{outline}" stroke-width="4" stroke-linecap="round"/><path d="M214 178 Q229 190 244 178 M240 184 L244 188 M229 185 L229 190" fill="none" stroke="{outline}" stroke-width="4" stroke-linecap="round"/>`
  },
  {
    id: 'eye_29',
    gender: 'male',
    name: { th: 'ตาหุ่นยนต์พิกเซล', en: 'Pixel Visor' },
    svg: buildPair(
      `<rect x="163" y="170" width="17" height="17" rx="4" fill="{eye}"/><rect x="167" y="174" width="9" height="9" rx="2" fill="{eyeDeep}"/><rect x="165" y="172" width="4" height="4" fill="#FFFFFF"/>`,
      `<rect x="220" y="170" width="17" height="17" rx="4" fill="{eye}"/><rect x="224" y="174" width="9" height="9" rx="2" fill="{eyeDeep}"/><rect x="222" y="172" width="4" height="4" fill="#FFFFFF"/>`,
      'wide', 'heavy'
    )
  },
  {
    id: 'eye_30',
    gender: 'female',
    name: { th: 'ตาหยดน้ำค้างเช้า', en: 'Morning Dew' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="10" ry="12" fill="{eye}"/><ellipse cx="172" cy="185" rx="7" ry="5" fill="{eyeLight}" opacity="0.85"/><circle cx="172" cy="177" r="4.5" fill="{eyeDeep}"/><circle cx="168" cy="172" r="3" fill="#FFFFFF"/><ellipse cx="176" cy="176" rx="1.6" ry="2.2" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180" rx="10" ry="12" fill="{eye}"/><ellipse cx="228" cy="185" rx="7" ry="5" fill="{eyeLight}" opacity="0.85"/><circle cx="228" cy="177" r="4.5" fill="{eyeDeep}"/><circle cx="224" cy="172" r="3" fill="#FFFFFF"/><ellipse cx="232" cy="176" rx="1.6" ry="2.2" fill="#FFFFFF"/>`,
      'droopy', 'doubleLid'
    )
  },
  {
    id: 'eye_31',
    gender: 'nonbinary',
    name: { th: 'ตาขบวนโน้ตดนตรี', en: 'Music Idol' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="10.5" ry="12" fill="{eye}"/><circle cx="172" cy="180" r="4.8" fill="{eyeDeep}"/><circle cx="176" cy="174" r="3" fill="#FFFFFF"/><circle cx="166" cy="185" r="2.2" fill="#FFE88A"/><circle cx="169" cy="182" r="1.4" fill="#FF9ED6"/>`,
      `<ellipse cx="228" cy="180" rx="10.5" ry="12" fill="{eye}"/><circle cx="228" cy="180" r="4.8" fill="{eyeDeep}"/><circle cx="232" cy="174" r="3" fill="#FFFFFF"/><circle cx="222" cy="185" r="2.2" fill="#FFE88A"/><circle cx="225" cy="182" r="1.4" fill="#FF9ED6"/>`,
      'wide', 'wing'
    )
  },
  {
    id: 'eye_32',
    gender: 'male',
    name: { th: 'ตากว้างตกใจเบาๆ', en: 'Surprised Wide' },
    svg: buildPair(
      `<circle cx="171" cy="179" r="7.5" fill="{eye}"/><circle cx="171" cy="179" r="3.4" fill="{eyeDeep}"/><circle cx="168" cy="176" r="2.2" fill="#FFFFFF"/>`,
      `<circle cx="229" cy="179" r="7.5" fill="{eye}"/><circle cx="229" cy="179" r="3.4" fill="{eyeDeep}"/><circle cx="226" cy="176" r="2.2" fill="#FFFFFF"/>`,
      'round', 'std'
    )
  },
  {
    id: 'eye_33',
    gender: 'female',
    name: { th: 'ตาตุ๊กตาโบว์ชมพู', en: 'Doll Glossy' },
    svg: buildPair(
      `<ellipse cx="171" cy="180" rx="11.2" ry="13.5" fill="{eye}"/><ellipse cx="171" cy="185" rx="9" ry="6" fill="#FFD6EC" opacity="0.85"/><circle cx="171" cy="178" r="5" fill="{eyeDeep}"/><ellipse cx="166" cy="171" rx="4.2" ry="3.2" fill="#FFFFFF" transform="rotate(-20 166 171)"/>`,
      `<ellipse cx="229" cy="180" rx="11.2" ry="13.5" fill="{eye}"/><ellipse cx="229" cy="185" rx="9" ry="6" fill="#FFD6EC" opacity="0.85"/><circle cx="229" cy="178" r="5" fill="{eyeDeep}"/><ellipse cx="224" cy="171" rx="4.2" ry="3.2" fill="#FFFFFF" transform="rotate(-20 224 171)"/>`,
      'tall', 'lower'
    )
  },
  {
    id: 'eye_34',
    gender: 'nonbinary',
    name: { th: 'ตาซ้ายดาวขวาหัวใจ', en: 'Star & Heart Duo' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="10" ry="12" fill="{eye}"/><path d="M172 172 L174 177 L179 178 L175 181 L176 186 L172 183 L168 186 L169 181 L165 178 L170 177 Z" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180" rx="10" ry="12" fill="{eye}"/><path d="M228 185 C222 181 222 174 226 174 C227.5 174 228 176 228 176 C228 176 228.5 174 230 174 C234 174 234 181 228 185 Z" fill="#FFFFFF"/>`,
      'round', 'fluffy'
    )
  },
  {
    id: 'eye_35',
    gender: 'male',
    name: { th: 'ตาเสือดาวขรึม', en: 'Amber Calm' },
    svg: buildPair(
      `<ellipse cx="172" cy="180" rx="9.5" ry="9" fill="{eye}"/><rect x="170" y="172" width="4" height="16" rx="2" fill="{eyeDeep}"/><circle cx="167" cy="175" r="2.6" fill="#FFFFFF"/>`,
      `<ellipse cx="228" cy="180" rx="9.5" ry="9" fill="{eye}"/><rect x="226" y="172" width="4" height="16" rx="2" fill="{eyeDeep}"/><circle cx="223" cy="175" r="2.6" fill="#FFFFFF"/>`,
      'cat', 'sharp'
    )
  },
  {
    id: 'eye_36',
    gender: 'female',
    name: { th: 'ตาเจ้าหญิงขอบทอง', en: 'Royal Gold Ring' },
    svg: buildPair(
      `<ellipse cx="172" cy="179" rx="10.8" ry="12.8" fill="{eye}" stroke="#FFE38A" stroke-width="2"/><circle cx="172" cy="179" r="5.2" fill="{eyeDeep}"/><circle cx="167" cy="172" r="3.6" fill="#FFFFFF"/><path d="M172 184 L173.5 186.5 L176 187.5 L173.5 188.5 L172 191 L170.5 188.5 L168 187.5 L170.5 186.5 Z" fill="#FFE88A"/>`,
      `<ellipse cx="228" cy="179" rx="10.8" ry="12.8" fill="{eye}" stroke="#FFE38A" stroke-width="2"/><circle cx="228" cy="179" r="5.2" fill="{eyeDeep}"/><circle cx="223" cy="172" r="3.6" fill="#FFFFFF"/><path d="M228 184 L229.5 186.5 L232 187.5 L229.5 188.5 L228 191 L226.5 188.5 L224 187.5 L226.5 186.5 Z" fill="#FFE88A"/>`,
      'wide', 'doubleLid'
    )
  }
];

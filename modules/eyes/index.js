/* RuRi Dress Up — Eyes Module (Phase 1: 5 Unique Samples) (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

export const ITEMS = [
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
  }
];

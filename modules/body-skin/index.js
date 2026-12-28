/* RuRi Dress Up — 3 Genders, 16 Skin Tones (Porcelain→Deep) & 3-Scale Body Presets (build# ver 1.01) */
export const MODULE_VERSION = '1.01';

export const GENDERS = [
  {
    id: 'female',
    emoji: '🌸',
    name: { th: 'หญิง', en: 'Girl' },
    bodyPreset: { shoulder: 0.96, waist: 1.02, width: 0.98 }
  },
  {
    id: 'male',
    emoji: '⭐',
    name: { th: 'ชาย', en: 'Boy' },
    bodyPreset: { shoulder: 1.06, waist: 0.98, width: 1.02 }
  },
  {
    id: 'nonbinary',
    emoji: '🌈',
    name: { th: 'เพศที่ 3 / อิสระ', en: 'Non-Binary / Free' },
    bodyPreset: { shoulder: 1.0, waist: 1.0, width: 1.0 }
  }
];

export const BODY_PRESETS = [
  {
    id: 'preset_mini',
    name: { th: 'จิ๋ว 1:1.6', en: 'Mini 1:1.6' },
    values: { height: 0.88, width: 1.04, shoulder: 0.96, waist: 1.04, headScale: 1.15, legLength: 0.82 }
  },
  {
    id: 'preset_standard',
    name: { th: 'กลาง 1:2.0', en: 'Mid 1:2.0' },
    values: { height: 1.0, width: 1.0, shoulder: 1.0, waist: 1.0, headScale: 1.0, legLength: 1.0 }
  },
  {
    id: 'preset_tall',
    name: { th: 'โปร่ง 1:2.5', en: 'Tall 1:2.5' },
    values: { height: 1.12, width: 0.92, shoulder: 0.98, waist: 0.94, headScale: 0.88, legLength: 1.18 }
  },
  {
    id: 'preset_soft',
    name: { th: 'อวบน่ารัก', en: 'Soft Plush' },
    values: { height: 0.98, width: 1.16, shoulder: 1.05, waist: 1.18, headScale: 1.02, legLength: 0.96 }
  }
];

/* 16 Distinct Skin Tones from Porcelain White to Deep Dark */
export const SKIN_TONES = [
  { id: 'skin_01', name: { th: 'ขาวหิมะ', en: 'Snow Porcelain' }, hex: '#FFF5F0', shadow: '#EAD2C7', blush: '#FFB6C9' },
  { id: 'skin_02', name: { th: 'ขาวอมชมพู', en: 'Rosy Ivory' }, hex: '#FFEAE2', shadow: '#E9C3B6', blush: '#FFA8C0' },
  { id: 'skin_03', name: { th: 'ขาวนวล', en: 'Soft Fair' }, hex: '#FCE1CF', shadow: '#E8BFA7', blush: '#FFA8C0' },
  { id: 'skin_04', name: { th: 'ขาวเหลือง', en: 'Warm Cream' }, hex: '#F9DAC1', shadow: '#E2B896', blush: '#FF9EB2' },
  { id: 'skin_05', name: { th: 'พีชอ่อน', en: 'Light Peach' }, hex: '#F4CEB0', shadow: '#D9AA86', blush: '#F994AA' },
  { id: 'skin_06', name: { th: 'เนื้อสว่าง', en: 'Natural Buff' }, hex: '#EFC39D', shadow: '#D19D73', blush: '#F28DA0' },
  { id: 'skin_07', name: { th: 'น้ำผึ้งอ่อน', en: 'Light Honey' }, hex: '#E6B48C', shadow: '#C68F66', blush: '#E88496' },
  { id: 'skin_08', name: { th: 'สองสีอุ่น', en: 'Golden Beige' }, hex: '#DBA479', shadow: '#B97E53', blush: '#DF7A8E' },
  { id: 'skin_09', name: { th: 'แทนสว่าง', en: 'Sunlit Tan' }, hex: '#CE9367', shadow: '#A86D44', blush: '#D67085' },
  { id: 'skin_10', name: { th: 'คาราเมล', en: 'Warm Caramel' }, hex: '#BD8156', shadow: '#965D36', blush: '#C9667B' },
  { id: 'skin_11', name: { th: 'อัลมอนด์', en: 'Toasted Almond' }, hex: '#AA6E45', shadow: '#834D2A', blush: '#BC5D72' },
  { id: 'skin_12', name: { th: 'บรอนซ์อุ่น', en: 'Warm Bronze' }, hex: '#965E39', shadow: '#714021', blush: '#AD5469' },
  { id: 'skin_13', name: { th: 'โกโก้', en: 'Milk Cocoa' }, hex: '#824E2E', shadow: '#5E331A', blush: '#9C4A5F' },
  { id: 'skin_14', name: { th: 'ช็อกโกแลต', en: 'Rich Chocolate' }, hex: '#6C3F25', shadow: '#4B2814', blush: '#8E4155' },
  { id: 'skin_15', name: { th: 'เอสเปรสโซ', en: 'Deep Espresso' }, hex: '#54301C', shadow: '#381C0E', blush: '#7C374A' },
  { id: 'skin_16', name: { th: 'ดำสนิทเงา', en: 'Obsidian Deep' }, hex: '#3D2316', shadow: '#24120A', blush: '#692C3E' }
];

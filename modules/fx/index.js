/* RuRi Dress Up — Stage FX Module (6 Hand-Drawn Black Ink FX Styles) (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

const CLASSIC_SHAPES = [
  { d: 'M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3 Z', color: '#FFE37A' },
  { d: 'M0 7 C-8 1 -10 -7 -4 -8 C-1 -8 0 -5 0 -5 C0 -5 1 -8 4 -8 C10 -7 8 1 0 7 Z', color: '#FF93C4' },
  { d: 'M-2 7 A3.5 3 0 1 1 -2 1 L0 1 L0 -9 L8 -11 L8 -6 L2 -4.5 L2 5 Z', color: '#9CC8FF' }
];

const SAKURA_COLORS = ['#FFB8D6', '#FFD1E6', '#FF9BC5', '#FFE4F0'];
const BUBBLE_COLORS = ['rgba(182,232,255,0.52)', 'rgba(255,204,230,0.48)', 'rgba(214,200,255,0.48)', 'rgba(188,247,226,0.48)'];
const CONFETTI_COLORS = ['#FF8FC4', '#FFE37A', '#8CE3C4', '#8FD3FF', '#C7B2FF', '#FFB585'];

export const ITEMS = [
  {
    id: 'fx_classic',
    icon: '✨',
    name: { th: 'ประกายคลาสสิก', en: 'Classic Sparkles' },
    backSvg: '',
    particles: Array.from({ length: 8 }, (_, i) => {
      const s = CLASSIC_SHAPES[i % CLASSIC_SHAPES.length];
      return {
        markup: `<path d="${s.d}" fill="${s.color}" stroke="{outline}" stroke-width="1.6" stroke-linejoin="round"/>`,
        baseX: i % 2 === 0 ? 58 + (i * 11) % 60 : 282 + (i * 13) % 65,
        baseY: 95 + (i * 42) % 240,
        phase: i * 0.9,
        speed: 1.1 + (i % 3) * 0.35,
        scale: 0.75 + (i % 3) * 0.22
      };
    }),
    animate(p, t, idx) {
      return {
        x: p.baseX,
        y: p.baseY + Math.sin(t * p.speed + p.phase) * 14,
        rot: Math.sin(t * 0.9 + p.phase) * 18,
        scale: p.scale * (0.8 + 0.25 * Math.sin(t * 2.2 + p.phase)),
        opacity: 0.45 + 0.45 * Math.abs(Math.sin(t * 1.4 + idx))
      };
    }
  },
  {
    id: 'fx_sakura',
    icon: '🌸',
    name: { th: 'กลีบซากุระปลิว', en: 'Sakura Petals' },
    backSvg: '',
    particles: Array.from({ length: 12 }, (_, i) => {
      const fill = SAKURA_COLORS[i % SAKURA_COLORS.length];
      return {
        markup: `<path d="M0 -9 C7 -7 9 2 4 9 C1.5 6 0 4.5 0 4.5 C0 4.5 -1.5 6 -4 9 C-9 2 -7 -7 0 -9 Z" fill="${fill}" stroke="{outline}" stroke-width="1.45" stroke-linejoin="round"/><path d="M0 -4 L0 3" stroke="{outline}" stroke-width="1" opacity="0.38" stroke-linecap="round"/>`,
        baseX: 28 + (i * 31) % 344,
        startY: (i * 47) % 520,
        fallSpeed: 34 + (i % 4) * 10,
        swayAmp: 16 + (i % 3) * 8,
        swaySpeed: 1.1 + (i % 3) * 0.3,
        rotSpeed: (i % 2 === 0 ? 1 : -1) * (28 + (i % 4) * 10),
        phase: i * 0.7,
        scale: 0.72 + (i % 3) * 0.18
      };
    }),
    animate(p, t) {
      const y = ((p.startY + t * p.fallSpeed) % 540) - 20;
      const x = p.baseX + Math.sin(t * p.swaySpeed + p.phase) * p.swayAmp;
      const fade = y < 15 ? Math.max(0.2, (y + 20) / 35) : y > 480 ? Math.max(0.15, (520 - y) / 40) : 0.92;
      return {
        x,
        y,
        rot: (t * p.rotSpeed + p.phase * 40) % 360,
        scale: p.scale,
        opacity: fade
      };
    }
  },
  {
    id: 'fx_bubbles',
    icon: '🫧',
    name: { th: 'ฟองสบู่พาสเทล', en: 'Pastel Bubbles' },
    backSvg: '',
    particles: Array.from({ length: 10 }, (_, i) => {
      const r = 8 + (i % 4) * 3.5;
      const fill = BUBBLE_COLORS[i % BUBBLE_COLORS.length];
      return {
        markup: `<circle cx="0" cy="0" r="${r}" fill="${fill}" stroke="{outline}" stroke-width="1.5"/><path d="M${(-r * 0.55).toFixed(1)} ${(-r * 0.25).toFixed(1)} A${(r * 0.6).toFixed(1)} ${(r * 0.6).toFixed(1)} 0 0 1 ${(-r * 0.05).toFixed(1)} ${(-r * 0.62).toFixed(1)}" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round"/><circle cx="${(r * 0.35).toFixed(1)}" cy="${(r * 0.38).toFixed(1)}" r="${(r * 0.16).toFixed(1)}" fill="#FFFFFF" opacity="0.8"/>`,
        baseX: i % 2 === 0 ? 34 + (i * 23) % 86 : 284 + (i * 19) % 84,
        startY: (i * 53) % 500,
        riseSpeed: 28 + (i % 4) * 9,
        wobble: 10 + (i % 3) * 5,
        phase: i * 0.85,
        scale: 0.85 + (i % 3) * 0.16
      };
    }),
    animate(p, t) {
      const raw = (p.startY + t * p.riseSpeed) % 540;
      const y = 510 - raw;
      const x = p.baseX + Math.sin(t * 1.6 + p.phase) * p.wobble;
      const pulse = p.scale * (0.94 + 0.08 * Math.sin(t * 2.5 + p.phase));
      const alpha = y < 40 ? Math.max(0.1, (y + 30) / 70) : 0.88;
      return {
        x,
        y,
        rot: Math.sin(t * 1.1 + p.phase) * 8,
        scale: pulse,
        opacity: alpha
      };
    }
  },
  {
    id: 'fx_confetti',
    icon: '🎉',
    name: { th: 'คอนเฟตตีปาร์ตี้', en: 'Party Confetti' },
    backSvg: '',
    particles: Array.from({ length: 14 }, (_, i) => {
      const fill = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      const kind = i % 3;
      const markup = kind === 0
        ? `<rect x="-5" y="-3" width="10" height="6" rx="1.5" fill="${fill}" stroke="{outline}" stroke-width="1.3"/>`
        : kind === 1
          ? `<polygon points="0,-7 6,0 0,7 -6,0" fill="${fill}" stroke="{outline}" stroke-width="1.3" stroke-linejoin="round"/>`
          : `<polygon points="0,-6 6,5 -6,5" fill="${fill}" stroke="{outline}" stroke-width="1.3" stroke-linejoin="round"/>`;
      return {
        markup,
        baseX: 24 + (i * 29) % 352,
        startY: (i * 41) % 520,
        fallSpeed: 54 + (i % 4) * 16,
        swayAmp: 14 + (i % 3) * 6,
        rotSpeed: (i % 2 === 0 ? 1 : -1) * (95 + (i % 3) * 45),
        phase: i * 0.65,
        scale: 0.85 + (i % 3) * 0.2
      };
    }),
    animate(p, t) {
      const y = ((p.startY + t * p.fallSpeed) % 540) - 20;
      const x = p.baseX + Math.sin(t * 2.1 + p.phase) * p.swayAmp;
      const spin = (t * p.rotSpeed + p.phase * 50) % 360;
      return {
        x,
        y,
        rot: spin,
        scale: p.scale,
        opacity: 0.94
      };
    }
  },
  {
    id: 'fx_snow',
    icon: '❄️',
    name: { th: 'หิมะคริสตัล', en: 'Crystal Snow' },
    backSvg: '',
    particles: Array.from({ length: 12 }, (_, i) => {
      const isFlake = i % 2 === 0;
      const markup = isFlake
        ? `<path d="M0 -8 L0 8 M-7 -4 L7 4 M-7 4 L7 -4" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/><path d="M0 -8 L0 8 M-7 -4 L7 4 M-7 4 L7 -4" stroke="{outline}" stroke-width="1.15" stroke-linecap="round" opacity="0.72"/><circle cx="0" cy="0" r="2.1" fill="#D9F3FF" stroke="{outline}" stroke-width="1"/>`
        : `<circle cx="0" cy="0" r="4" fill="#FFFFFF" stroke="{outline}" stroke-width="1.2"/>`;
      return {
        markup,
        baseX: 22 + (i * 33) % 356,
        startY: (i * 49) % 520,
        fallSpeed: 24 + (i % 4) * 8,
        swayAmp: 12 + (i % 3) * 7,
        rotSpeed: isFlake ? (i % 4 === 0 ? 22 : -22) : 0,
        phase: i * 0.78,
        scale: 0.78 + (i % 3) * 0.22
      };
    }),
    animate(p, t) {
      const y = ((p.startY + t * p.fallSpeed) % 540) - 20;
      const x = p.baseX + Math.sin(t * 0.95 + p.phase) * p.swayAmp;
      const alpha = 0.55 + 0.38 * Math.abs(Math.sin(t * 1.3 + p.phase));
      return {
        x,
        y,
        rot: p.rotSpeed ? (t * p.rotSpeed) % 360 : 0,
        scale: p.scale,
        opacity: alpha
      };
    }
  },
  {
    id: 'fx_magic',
    icon: '🌙',
    name: { th: 'วงเวทออร่าดาว', en: 'Magic Star Aura' },
    backSvg: `
      <circle cx="200" cy="238" r="138" fill="none" stroke="{outline}" stroke-width="2.4" opacity="0.22"/>
      <circle cx="200" cy="238" r="126" fill="none" stroke="#C7B2FF" stroke-width="4.5" stroke-dasharray="14 8" opacity="0.65"/>
      <circle cx="200" cy="238" r="112" fill="none" stroke="#FFE37A" stroke-width="2.2" stroke-dasharray="4 7" opacity="0.72"/>
      <polygon points="200,118 304,298 96,298" fill="none" stroke="#FF9ED6" stroke-width="2" opacity="0.48"/>
      <polygon points="200,358 304,178 96,178" fill="none" stroke="#9DD8FF" stroke-width="2" opacity="0.48"/>
      <circle cx="200" cy="112" r="5" fill="#FFE37A" stroke="{outline}" stroke-width="1.3"/>
      <circle cx="326" cy="238" r="5" fill="#FF9ED6" stroke="{outline}" stroke-width="1.3"/>
      <circle cx="200" cy="364" r="5" fill="#9DD8FF" stroke="{outline}" stroke-width="1.3"/>
      <circle cx="74" cy="238" r="5" fill="#C7B2FF" stroke="{outline}" stroke-width="1.3"/>
    `,
    backAnimate(t) {
      return `translate(200, 238) rotate(${(t * 14).toFixed(1)}) translate(-200, -238)`;
    },
    particles: Array.from({ length: 8 }, (_, i) => {
      const markup = i % 2 === 0
        ? `<path d="M0 -11 L2.8 -3 L10.5 0 L2.8 3 L0 11 L-2.8 3 L-10.5 0 L-2.8 -3 Z" fill="${i % 4 === 0 ? '#FFE37A' : '#A6D8FF'}" stroke="{outline}" stroke-width="1.5" stroke-linejoin="round"/>`
        : `<path d="M2 -8 A8 8 0 1 0 8 5 A6 6 0 1 1 2 -8 Z" fill="${i % 4 === 1 ? '#FF9ED6' : '#C7B2FF'}" stroke="{outline}" stroke-width="1.5" stroke-linejoin="round"/>`;
      return {
        markup,
        radiusX: 118 + (i % 2) * 26,
        radiusY: 136 + (i % 2) * 18,
        angleOffset: (i / 8) * Math.PI * 2,
        orbitSpeed: i % 2 === 0 ? 0.55 : -0.45,
        phase: i * 0.8,
        scale: 0.72 + (i % 3) * 0.16
      };
    }),
    animate(p, t, idx) {
      const ang = p.angleOffset + t * p.orbitSpeed;
      return {
        x: 200 + Math.cos(ang) * p.radiusX,
        y: 238 + Math.sin(ang) * p.radiusY,
        rot: Math.sin(t * 1.4 + p.phase) * 20,
        scale: p.scale * (0.82 + 0.24 * Math.sin(t * 2.4 + p.phase)),
        opacity: 0.58 + 0.36 * Math.abs(Math.sin(t * 1.5 + idx))
      };
    }
  }
];

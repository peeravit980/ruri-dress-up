/* RuRi Dress Up — Basic Poses & Animations (Phase 3: 20 Unique Basic Poses) (build# ver 1.01) */
export const MODULE_VERSION = '1.01';

export const ITEMS = [
  /* Phase 1 Preserved IDs (4 poses) */
  {
    id: 'basic_idle',
    icon: '😊',
    mouth: 'smile',
    name: { th: 'ยืนหายใจน่ารัก', en: 'Idle Breath' },
    sample(t) {
      const s = Math.sin(t * 2.2);
      return {
        rootX: 0,
        rootY: s * 2.5,
        bodyRot: Math.sin(t * 1.1) * 1.2,
        headRot: Math.sin(t * 1.4) * 2.2,
        headY: s * 1.5,
        armL: 6 + s * 3.5,
        armR: -6 - s * 3.5,
        legL: 0,
        legR: 0,
        squashX: 1 - s * 0.012,
        squashY: 1 + s * 0.014,
        bagRot: Math.sin(t * 2.2) * 1.6
      };
    }
  },
  {
    id: 'basic_wave',
    icon: '👋',
    mouth: 'open',
    name: { th: 'โบกมือทักทาย', en: 'Happy Wave' },
    sample(t) {
      const w = Math.sin(t * 6.5);
      const b = Math.sin(t * 3.2);
      return {
        rootX: 0,
        rootY: Math.abs(b) * -3,
        bodyRot: 3 + b * 2,
        headRot: -5 + Math.sin(t * 3.2) * 3,
        headY: 0,
        armL: 10,
        armR: -135 + w * 22,
        legL: -2,
        legR: 3,
        squashX: 1,
        squashY: 1,
        bagRot: b * 2.5
      };
    }
  },
  {
    id: 'basic_jump',
    icon: '🤩',
    mouth: 'grin',
    name: { th: 'กระโดดดีใจ', en: 'Joy Jump' },
    sample(t) {
      const cycle = Math.abs(Math.sin(t * 3.4));
      const lift = -cycle * 28;
      return {
        rootX: 0,
        rootY: lift,
        bodyRot: Math.sin(t * 3.4) * 3,
        headRot: Math.sin(t * 3.4) * -4,
        headY: -cycle * 2,
        armL: 120 + cycle * 24,
        armR: -120 - cycle * 24,
        legL: 10 * cycle,
        legR: -10 * cycle,
        squashX: 1 - (cycle - 0.5) * 0.06,
        squashY: 1 + (cycle - 0.5) * 0.08,
        bagRot: Math.sin(t * 6.8) * 4
      };
    }
  },
  {
    id: 'basic_peace',
    icon: '✌️',
    mouth: 'cat',
    name: { th: 'เอียงคอชูท่าสุดคิวท์', en: 'Cute Tilt Pose' },
    sample(t) {
      const p = Math.sin(t * 2.4);
      return {
        rootX: 0,
        rootY: p * 2,
        bodyRot: -4 + p * 1.5,
        headRot: 9 + p * 2,
        headY: p * 1,
        armL: 14 + p * 2,
        armR: -78 + p * 5,
        legL: -6,
        legR: 8,
        squashX: 1,
        squashY: 1,
        bagRot: p * 2
      };
    }
  },

  /* Phase 3 Additions (basic_05 - basic_20) */
  {
    id: 'basic_05',
    icon: '🫶',
    mouth: 'open',
    name: { th: 'หัวใจเหนือหัว', en: 'Overhead Heart' },
    sample(t) {
      const h = Math.sin(t * 2.8);
      return {
        rootX: 0,
        rootY: -Math.abs(h) * 5,
        bodyRot: h * 2.2,
        headRot: -h * 3,
        headY: h * 1.2,
        armL: 152 + h * 4,
        armR: -152 - h * 4,
        legL: -3,
        legR: 3,
        squashX: 1 - Math.abs(h) * 0.02,
        squashY: 1 + Math.abs(h) * 0.025,
        bagRot: h * 2
      };
    }
  },
  {
    id: 'basic_06',
    icon: '😳',
    mouth: 'o',
    name: { th: 'เขินบิดตัว', en: 'Shy Wiggle' },
    sample(t) {
      const s = Math.sin(t * 3.1);
      return {
        rootX: s * 5,
        rootY: Math.abs(s) * -2,
        bodyRot: s * 5.5,
        headRot: s * -6.5,
        headY: 3 + s * 1,
        armL: 34 + s * 4,
        armR: -34 + s * 4,
        legL: -7,
        legR: 7,
        squashX: 1.03,
        squashY: 0.97,
        bagRot: -s * 3.5
      };
    }
  },
  {
    id: 'basic_07',
    icon: '😆',
    mouth: 'grin',
    name: { th: 'หัวเราะไหล่สั่น', en: 'Giggle Shake' },
    sample(t) {
      const g = Math.sin(t * 11.0);
      const wave = Math.sin(t * 2.8);
      return {
        rootX: 0,
        rootY: Math.abs(g) * -3.5,
        bodyRot: wave * 3 + g * 1.5,
        headRot: -4 + g * 3.2,
        headY: g * 2.4,
        armL: 24 + g * 8,
        armR: -24 - g * 8,
        legL: -2,
        legR: 2,
        squashX: 1 + g * 0.025,
        squashY: 1 - g * 0.025,
        bagRot: g * 3
      };
    }
  },
  {
    id: 'basic_08',
    icon: '😤',
    mouth: 'cat',
    name: { th: 'งอนกอดอก', en: 'Pout Crossed Arms' },
    sample(t) {
      const p = Math.sin(t * 2.0);
      return {
        rootX: -2,
        rootY: p * 1.2,
        bodyRot: -6 + p * 1,
        headRot: 12 + p * 1.5,
        headY: 2,
        armL: -28,
        armR: 28,
        legL: -4,
        legR: 6,
        squashX: 1.02,
        squashY: 0.98,
        bagRot: -2
      };
    }
  },
  {
    id: 'basic_09',
    icon: '🥱',
    mouth: 'o',
    name: { th: 'หาวสัปหงก', en: 'Sleepy Nod' },
    sample(t) {
      const n = Math.sin(t * 1.5);
      const nod = Math.max(0, Math.sin(t * 1.5 - 0.6));
      return {
        rootX: 0,
        rootY: nod * 5,
        bodyRot: nod * 6,
        headRot: n * 4 + nod * 10,
        headY: nod * 6,
        armL: 16 + nod * 20,
        armR: -16 - nod * 12,
        legL: 0,
        legR: 0,
        squashX: 1 + nod * 0.03,
        squashY: 1 - nod * 0.04,
        bagRot: nod * 3
      };
    }
  },
  {
    id: 'basic_10',
    icon: '🙇',
    mouth: 'smile',
    name: { th: 'โค้งคำนับสุภาพ', en: 'Polite Bow' },
    sample(t) {
      const b = (Math.sin(t * 2.1 - 1.2) + 1) * 0.5;
      return {
        rootX: 0,
        rootY: b * 7,
        bodyRot: b * 14,
        headRot: b * 12,
        headY: b * 6,
        armL: 8 + b * 10,
        armR: -8 - b * 10,
        legL: -2,
        legR: 2,
        squashX: 1 + b * 0.03,
        squashY: 1 - b * 0.08,
        bagRot: b * 7
      };
    }
  },
  {
    id: 'basic_11',
    icon: '👏',
    mouth: 'open',
    name: { th: 'ปรบมือร่าเริง', en: 'Cheerful Clap' },
    sample(t) {
      const c = Math.abs(Math.sin(t * 6.8));
      return {
        rootX: 0,
        rootY: -c * 5,
        bodyRot: Math.sin(t * 3.4) * 2.5,
        headRot: Math.sin(t * 3.4) * -3,
        headY: -c * 1.5,
        armL: -20 - c * 26,
        armR: 20 + c * 26,
        legL: Math.sin(t * 3.4) * 3,
        legR: -Math.sin(t * 3.4) * 3,
        squashX: 1,
        squashY: 1 + c * 0.02,
        bagRot: Math.sin(t * 6.8) * 2.2
      };
    }
  },
  {
    id: 'basic_12',
    icon: '🤷',
    mouth: 'cat',
    name: { th: 'ยักไหล่ขี้เล่น', en: 'Playful Shrug' },
    sample(t) {
      const u = (Math.sin(t * 2.6) + 1) * 0.5;
      return {
        rootX: 0,
        rootY: -u * 2,
        bodyRot: Math.sin(t * 1.3) * 3,
        headRot: 8 - u * 16,
        headY: -u * 3,
        armL: 48 + u * 26,
        armR: -48 - u * 26,
        legL: -3,
        legR: 3,
        squashX: 1 + u * 0.02,
        squashY: 1 - u * 0.02,
        bagRot: (u - 0.5) * 4
      };
    }
  },
  {
    id: 'basic_13',
    icon: '🙆',
    mouth: 'open',
    name: { th: 'บิดขี้เกียจยืดตัว', en: 'Big Morning Stretch' },
    sample(t) {
      const s = (Math.sin(t * 1.8) + 1) * 0.5;
      return {
        rootX: 0,
        rootY: -s * 8,
        bodyRot: Math.sin(t * 0.9) * 4,
        headRot: Math.sin(t * 0.9) * -4,
        headY: -s * 4,
        armL: 138 + s * 28,
        armR: -138 - s * 28,
        legL: -1,
        legR: 1,
        squashX: 1 - s * 0.05,
        squashY: 1 + s * 0.07,
        bagRot: s * 3
      };
    }
  },
  {
    id: 'basic_14',
    icon: '🌀',
    mouth: 'grin',
    name: { th: 'หมุนตัวโชว์ชุด 360', en: 'Twirl Showcase' },
    sample(t) {
      const w = t * 2.7;
      const sx = Math.cos(w);
      return {
        rootX: Math.sin(w) * 6,
        rootY: -Math.abs(Math.sin(w * 2)) * 8,
        bodyRot: Math.sin(w) * 5,
        headRot: -Math.sin(w) * 4,
        headY: -2,
        armL: 64 + Math.sin(w) * 16,
        armR: -64 - Math.sin(w) * 16,
        legL: Math.sin(w) * 10,
        legR: -Math.sin(w) * 10,
        squashX: Math.sign(sx || 1) * (0.28 + Math.abs(sx) * 0.72),
        squashY: 1 + Math.abs(Math.sin(w)) * 0.03,
        bagRot: Math.sin(w) * 12
      };
    }
  },
  {
    id: 'basic_15',
    icon: '💡',
    mouth: 'open',
    name: { th: 'ชี้นิ้วปิ๊งไอเดีย', en: 'Aha Idea Point' },
    sample(t) {
      const pop = Math.max(0, Math.sin(t * 2.8));
      return {
        rootX: 0,
        rootY: -pop * 10,
        bodyRot: 4 * pop,
        headRot: -6 * pop,
        headY: -pop * 3,
        armL: 16,
        armR: -115 - pop * 48,
        legL: 0,
        legR: 6 * pop,
        squashX: 1 - pop * 0.025,
        squashY: 1 + pop * 0.04,
        bagRot: pop * 3
      };
    }
  },
  {
    id: 'basic_16',
    icon: '📸',
    mouth: 'smile',
    name: { th: 'โพสท่านางแบบ', en: 'Runway Model Pose' },
    sample(t) {
      const s = Math.sin(t * 1.9);
      return {
        rootX: s * 4,
        rootY: Math.abs(s) * -1.5,
        bodyRot: 7 * Math.sign(s || 1) * Math.abs(s),
        headRot: -9 * s,
        headY: 0,
        armL: 38,
        armR: -18,
        legL: -10,
        legR: 5,
        squashX: 0.98,
        squashY: 1.02,
        bagRot: s * 4
      };
    }
  },
  {
    id: 'basic_17',
    icon: '📣',
    mouth: 'grin',
    name: { th: 'กระโดดตบเชียร์', en: 'Star Jumping Jack' },
    sample(t) {
      const j = (Math.sin(t * 5.2) + 1) * 0.5;
      return {
        rootX: 0,
        rootY: -j * 24,
        bodyRot: 0,
        headRot: Math.sin(t * 5.2) * 3,
        headY: -j * 2,
        armL: 14 + j * 138,
        armR: -14 - j * 138,
        legL: j * 18,
        legR: -j * 18,
        squashX: 1 - (j - 0.5) * 0.05,
        squashY: 1 + (j - 0.5) * 0.06,
        bagRot: Math.sin(t * 10.4) * 3
      };
    }
  },
  {
    id: 'basic_18',
    icon: '🧚',
    mouth: 'smile',
    name: { th: 'ลอยตัวเวทมนตร์', en: 'Magic Levitate' },
    sample(t) {
      const f = Math.sin(t * 1.7);
      return {
        rootX: Math.sin(t * 0.85) * 9,
        rootY: -22 + f * 9,
        bodyRot: Math.sin(t * 0.85) * 5,
        headRot: Math.cos(t * 0.85) * 4,
        headY: f * 2,
        armL: 34 + f * 10,
        armR: -34 - f * 10,
        legL: 10 + f * 4,
        legR: -6 - f * 4,
        squashX: 1,
        squashY: 1,
        bagRot: Math.sin(t * 1.7) * 5
      };
    }
  },
  {
    id: 'basic_19',
    icon: '🦸',
    mouth: 'grin',
    name: { th: 'ฮีโร่พาวเวอร์โพส', en: 'Hero Power Stance' },
    sample(t) {
      const b = Math.sin(t * 2.5);
      return {
        rootX: 0,
        rootY: b * 1.5,
        bodyRot: b * 1.2,
        headRot: -3 + b * 2,
        headY: -2,
        armL: 52,
        armR: -52,
        legL: 12,
        legR: -12,
        squashX: 1.03,
        squashY: 1 + b * 0.02,
        bagRot: b * 2
      };
    }
  },
  {
    id: 'basic_20',
    icon: '😘',
    mouth: 'o',
    name: { th: 'ส่งจูบฟลายอิ้งคิส', en: 'Flying Kiss' },
    sample(t) {
      const k = (Math.sin(t * 2.9) + 1) * 0.5;
      return {
        rootX: 0,
        rootY: -k * 4,
        bodyRot: 4 * k,
        headRot: -7 * k,
        headY: -k * 1.5,
        armL: 16,
        armR: -55 - k * 82,
        legL: -4,
        legR: 8 * k,
        squashX: 1,
        squashY: 1 + k * 0.02,
        bagRot: k * 3
      };
    }
  }
];

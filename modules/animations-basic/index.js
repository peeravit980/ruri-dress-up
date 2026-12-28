/* RuRi Dress Up — Basic Poses & Animations (Phase 1: 4 Unique Samples) (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

export const ITEMS = [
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
  }
];

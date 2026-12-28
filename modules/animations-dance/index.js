/* RuRi Dress Up — Dance Animations (Phase 1: 4 Unique Samples) (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

export const ITEMS = [
  {
    id: 'dance_kpop',
    icon: '💖',
    mouth: 'grin',
    name: { th: 'K-Pop เด้งจังหวะ', en: 'K-Pop Bounce' },
    sample(t) {
      const beat = t * 5.2;
      const bounce = Math.abs(Math.sin(beat));
      const sway = Math.sin(beat * 0.5);
      return {
        rootX: sway * 12,
        rootY: -bounce * 12,
        bodyRot: sway * 7,
        headRot: -sway * 8,
        headY: -bounce * 3,
        armL: 52 + Math.sin(beat) * 32,
        armR: -52 + Math.sin(beat) * 32,
        legL: sway * 12,
        legR: -sway * 12,
        squashX: 1 + (1 - bounce) * 0.05,
        squashY: 1 - (1 - bounce) * 0.05,
        bagRot: sway * 6
      };
    }
  },
  {
    id: 'dance_cat',
    icon: '🐱',
    mouth: 'cat',
    name: { th: 'เต้นแมวกวัก', en: 'Cat Paw Dance' },
    sample(t) {
      const b = t * 4.8;
      const s = Math.sin(b);
      return {
        rootX: Math.sin(b * 0.5) * 6,
        rootY: Math.abs(s) * -7,
        bodyRot: s * 6,
        headRot: -s * 9,
        headY: Math.abs(s) * -2,
        armL: 85 + s * 28,
        armR: -85 + s * 28,
        legL: Math.max(0, s) * 14,
        legR: Math.max(0, -s) * -14,
        squashX: 1,
        squashY: 1 + Math.abs(s) * 0.03,
        bagRot: -s * 5
      };
    }
  },
  {
    id: 'dance_idol',
    icon: '🌟',
    mouth: 'open',
    name: { th: 'กรูฟไอดอลหมุนตัว', en: 'Idol Groove' },
    sample(t) {
      const b = t * 4.2;
      const sway = Math.sin(b);
      const lift = Math.abs(Math.sin(b * 2));
      return {
        rootX: sway * 16,
        rootY: -lift * 9,
        bodyRot: sway * 10,
        headRot: Math.sin(b + 0.6) * 7,
        headY: -lift * 2,
        armL: 130 + sway * 18,
        armR: -40 + sway * 48,
        legL: sway * 16,
        legR: sway * -14,
        squashX: Math.abs(Math.cos(b * 0.5)) * 0.14 + 0.88,
        squashY: 1 + lift * 0.04,
        bagRot: sway * 8
      };
    }
  },
  {
    id: 'dance_disco',
    icon: '🕺',
    mouth: 'o',
    name: { th: 'ดิสโก้ชี้ฟ้า', en: 'Disco Point' },
    sample(t) {
      const b = t * 5.0;
      const flip = Math.sin(b * 0.5) >= 0 ? 1 : -1;
      const groove = Math.sin(b);
      return {
        rootX: flip * 8 + groove * 4,
        rootY: Math.abs(groove) * -8,
        bodyRot: flip * 6 + groove * 2,
        headRot: -flip * 7,
        headY: -Math.abs(groove) * 2,
        armL: flip > 0 ? 148 + groove * 8 : 28,
        armR: flip > 0 ? -28 : -148 - groove * 8,
        legL: flip > 0 ? 12 : -4,
        legR: flip > 0 ? 4 : -12,
        squashX: 1,
        squashY: 1,
        bagRot: flip * 6
      };
    }
  }
];

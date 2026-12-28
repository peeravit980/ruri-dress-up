/* RuRi Dress Up — Dance Animations (Phase 3: 30 Unique Dance Moves) (build# ver 1.01) */
export const MODULE_VERSION = '1.01';

export const ITEMS = [
  /* Phase 1 Preserved IDs (4 dances) */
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
  },

  /* Phase 3 Additions (dance_05 - dance_30) */
  {
    id: 'dance_05',
    icon: '🎵',
    mouth: 'cat',
    name: { th: 'ส่ายสะโพกดุ๊กดิ๊ก', en: 'Hip Wiggle Beat' },
    sample(t) {
      const b = t * 5.6;
      const s = Math.sin(b);
      return {
        rootX: s * 14,
        rootY: Math.abs(s) * -4,
        bodyRot: -s * 12,
        headRot: s * 9,
        headY: Math.cos(b * 2) * 2,
        armL: 38 + s * 16,
        armR: -38 + s * 16,
        legL: -s * 14,
        legR: s * 14,
        squashX: 1 + Math.abs(s) * 0.04,
        squashY: 1 - Math.abs(s) * 0.03,
        bagRot: -s * 9
      };
    }
  },
  {
    id: 'dance_06',
    icon: '🙌',
    mouth: 'open',
    name: { th: 'ชูมือสลับซ้ายขวา', en: 'Alt Hands Up' },
    sample(t) {
      const b = t * 5.4;
      const s = Math.sin(b);
      return {
        rootX: s * 7,
        rootY: -Math.abs(s) * 11,
        bodyRot: s * 5,
        headRot: -s * 6,
        headY: -Math.abs(s) * 2,
        armL: 92 + s * 64,
        armR: -92 + s * 64,
        legL: s * 8,
        legR: s * -8,
        squashX: 1,
        squashY: 1 + Math.abs(s) * 0.04,
        bagRot: s * 5
      };
    }
  },
  {
    id: 'dance_07',
    icon: '🫰',
    mouth: 'grin',
    name: { th: 'มินิฮาร์ทไอดอล', en: 'Mini Heart Pop' },
    sample(t) {
      const b = t * 4.4;
      const pulse = Math.abs(Math.sin(b));
      const side = Math.sin(b * 0.5);
      return {
        rootX: side * 8,
        rootY: -pulse * 9,
        bodyRot: side * 5,
        headRot: -side * 10,
        headY: -pulse * 2,
        armL: 108 + pulse * 14,
        armR: -108 - pulse * 14,
        legL: side * 9,
        legR: -side * 9,
        squashX: 1 + (1 - pulse) * 0.04,
        squashY: 1 - (1 - pulse) * 0.04,
        bagRot: side * 5
      };
    }
  },
  {
    id: 'dance_08',
    icon: '🤖',
    mouth: 'o',
    name: { th: 'หุ่นยนต์ป๊อปปิ้ง', en: 'Robot Popping' },
    sample(t) {
      const step = Math.floor(t * 4) % 4;
      const snaps = [
        { rx: -6, br: -6, hr: 12, al: 90, ar: -20, ll: 10, lr: -4 },
        { rx: 0, br: 0, hr: 0, al: 145, ar: -145, ll: 0, lr: 0 },
        { rx: 6, br: 6, hr: -12, al: 20, ar: -90, ll: 4, lr: -10 },
        { rx: 0, br: 0, hr: 8, al: 45, ar: -45, ll: -8, lr: 8 }
      ];
      const p = snaps[step];
      return {
        rootX: p.rx,
        rootY: (step % 2) * -4,
        bodyRot: p.br,
        headRot: p.hr,
        headY: 0,
        armL: p.al,
        armR: p.ar,
        legL: p.ll,
        legR: p.lr,
        squashX: step % 2 === 0 ? 1.03 : 0.97,
        squashY: step % 2 === 0 ? 0.97 : 1.03,
        bagRot: p.br * 0.6
      };
    }
  },
  {
    id: 'dance_09',
    icon: '🌊',
    mouth: 'smile',
    name: { th: 'แขนคลื่นเวฟ', en: 'Smooth Arm Wave' },
    sample(t) {
      const b = t * 4.0;
      return {
        rootX: Math.sin(b) * 10,
        rootY: Math.sin(b * 2) * -5,
        bodyRot: Math.sin(b - 0.5) * 8,
        headRot: Math.sin(b - 1.0) * 10,
        headY: Math.sin(b * 2 - 0.8) * -2,
        armL: 78 + Math.sin(b) * 58,
        armR: -78 + Math.sin(b - 1.3) * 58,
        legL: Math.sin(b + 0.4) * 8,
        legR: Math.sin(b + 0.4) * -8,
        squashX: 1,
        squashY: 1,
        bagRot: Math.sin(b - 0.7) * 6
      };
    }
  },
  {
    id: 'dance_10',
    icon: '⚡',
    mouth: 'grin',
    name: { th: 'อิเล็กโทรชัฟเฟิล', en: 'Electro Shuffle' },
    sample(t) {
      const b = t * 7.6;
      const step = Math.sin(b);
      return {
        rootX: Math.sin(b * 0.5) * 18,
        rootY: -Math.abs(step) * 13,
        bodyRot: step * 5,
        headRot: -step * 5,
        headY: -Math.abs(step) * 2.5,
        armL: 60 + step * 35,
        armR: -60 + step * 35,
        legL: step * 24,
        legR: -step * 24,
        squashX: 1,
        squashY: 1,
        bagRot: step * 7
      };
    }
  },
  {
    id: 'dance_11',
    icon: '🩰',
    mouth: 'smile',
    name: { th: 'หมุนบัลเลต์พริ้ว', en: 'Ballet Pirouette' },
    sample(t) {
      const b = t * 3.8;
      const spin = Math.cos(b);
      return {
        rootX: Math.sin(b * 0.5) * 8,
        rootY: -Math.abs(Math.sin(b)) * 10,
        bodyRot: Math.sin(b) * 4,
        headRot: -Math.sin(b) * 3,
        headY: -3,
        armL: 158,
        armR: -158,
        legL: 4,
        legR: -22 + Math.sin(b) * 6,
        squashX: Math.sign(spin || 1) * (0.24 + Math.abs(spin) * 0.76),
        squashY: 1.04,
        bagRot: Math.sin(b) * 14
      };
    }
  },
  {
    id: 'dance_12',
    icon: '📣',
    mouth: 'open',
    name: { th: 'เชียร์ลีดเดอร์ปอมปอม', en: 'Cheerleader Pop' },
    sample(t) {
      const b = t * 5.8;
      const hop = Math.abs(Math.sin(b));
      const shake = Math.sin(b * 3) * 10;
      return {
        rootX: Math.sin(b * 0.5) * 10,
        rootY: -hop * 18,
        bodyRot: Math.sin(b * 0.5) * 6,
        headRot: -Math.sin(b * 0.5) * 6,
        headY: -hop * 2,
        armL: 122 + shake,
        armR: -122 - shake,
        legL: 14 * hop,
        legR: -14 * hop,
        squashX: 1 - (hop - 0.5) * 0.06,
        squashY: 1 + (hop - 0.5) * 0.06,
        bagRot: shake * 0.4
      };
    }
  },
  {
    id: 'dance_13',
    icon: '🧢',
    mouth: 'grin',
    name: { th: 'ฮิปฮอปบาวซ์เท่', en: 'Hip-Hop Bounce' },
    sample(t) {
      const b = t * 4.6;
      const drop = Math.abs(Math.sin(b));
      return {
        rootX: Math.sin(b * 0.5) * 11,
        rootY: drop * 11 - 3,
        bodyRot: Math.sin(b * 0.5) * 9,
        headRot: Math.sin(b) * 6,
        headY: drop * 4,
        armL: 28 + drop * 28,
        armR: -70 + drop * 38,
        legL: 10 + drop * 8,
        legR: -10 - drop * 8,
        squashX: 1 + drop * 0.06,
        squashY: 1 - drop * 0.07,
        bagRot: Math.sin(b * 0.5) * 7
      };
    }
  },
  {
    id: 'dance_14',
    icon: '🌙',
    mouth: 'smile',
    name: { th: 'สไลด์มูนวอล์ก', en: 'Moonwalk Glide' },
    sample(t) {
      const b = t * 3.4;
      const slide = Math.sin(b * 0.5);
      const step = Math.sin(b * 2);
      return {
        rootX: slide * 28,
        rootY: -Math.abs(step) * 4,
        bodyRot: -7 * Math.cos(b * 0.5),
        headRot: 5 * Math.cos(b * 0.5),
        headY: Math.abs(step) * -1.5,
        armL: 22 + step * 18,
        armR: -22 + step * 18,
        legL: step * 18,
        legR: -step * 18,
        squashX: 1,
        squashY: 1,
        bagRot: -Math.cos(b * 0.5) * 6
      };
    }
  },
  {
    id: 'dance_15',
    icon: '🐰',
    mouth: 'cat',
    name: { th: 'กระต่ายกระโดดคู่', en: 'Bunny Hop Dance' },
    sample(t) {
      const b = t * 5.0;
      const hop = Math.abs(Math.sin(b));
      const lr = Math.sign(Math.sin(b * 0.5));
      return {
        rootX: lr * 10 * Math.sin(b * 0.5),
        rootY: -hop * 26,
        bodyRot: lr * 5 * hop,
        headRot: -lr * 7 * hop,
        headY: -hop * 3,
        armL: 132 + hop * 12,
        armR: -132 - hop * 12,
        legL: hop * 8,
        legR: hop * -8,
        squashX: 1 - (hop - 0.5) * 0.08,
        squashY: 1 + (hop - 0.5) * 0.09,
        bagRot: lr * hop * 6
      };
    }
  },
  {
    id: 'dance_16',
    icon: '👐',
    mouth: 'open',
    name: { th: 'สวิงแจ๊สแฮนด์', en: 'Swing Jazz Hands' },
    sample(t) {
      const b = t * 4.5;
      const j = Math.sin(b * 4) * 9;
      const s = Math.sin(b);
      return {
        rootX: s * 13,
        rootY: -Math.abs(s) * 6,
        bodyRot: s * 8,
        headRot: -s * 8,
        headY: 0,
        armL: 100 + j + s * 14,
        armR: -100 - j + s * 14,
        legL: -8 + s * 10,
        legR: 8 + s * 10,
        squashX: 1,
        squashY: 1,
        bagRot: s * 5
      };
    }
  },
  {
    id: 'dance_17',
    icon: '👞',
    mouth: 'grin',
    name: { th: 'แท็ปเท้ารัวสนุก', en: 'Speedy Tap Feet' },
    sample(t) {
      const b = t * 9.2;
      const f = Math.sin(b);
      return {
        rootX: Math.sin(b * 0.25) * 10,
        rootY: -Math.abs(f) * 8,
        bodyRot: Math.sin(b * 0.25) * 4,
        headRot: -Math.sin(b * 0.5) * 4,
        headY: -Math.abs(f) * 1.5,
        armL: 44 + Math.sin(b * 0.5) * 14,
        armR: -44 + Math.sin(b * 0.5) * 14,
        legL: Math.max(0, f) * 26,
        legR: Math.max(0, -f) * -26,
        squashX: 1,
        squashY: 1 + Math.abs(f) * 0.02,
        bagRot: Math.sin(b * 0.5) * 5
      };
    }
  },
  {
    id: 'dance_18',
    icon: '🎶',
    mouth: 'smile',
    name: { th: 'เรโทรทวิสต์ย้อนยุค', en: 'Retro Twist' },
    sample(t) {
      const b = t * 5.2;
      const tw = Math.sin(b);
      return {
        rootX: tw * 7,
        rootY: Math.abs(tw) * 5,
        bodyRot: tw * 13,
        headRot: -tw * 11,
        headY: 1,
        armL: 62 - tw * 22,
        armR: -62 - tw * 22,
        legL: tw * 16,
        legR: tw * 16,
        squashX: 0.94 + Math.abs(Math.cos(b)) * 0.1,
        squashY: 1,
        bagRot: tw * 10
      };
    }
  },
  {
    id: 'dance_19',
    icon: '🌺',
    mouth: 'smile',
    name: { th: 'ฮูลาฮาวายชิลๆ', en: 'Sunny Hula Sway' },
    sample(t) {
      const b = t * 2.8;
      const s = Math.sin(b);
      return {
        rootX: s * 17,
        rootY: Math.cos(b * 2) * 3,
        bodyRot: -s * 8,
        headRot: s * 5,
        headY: 0,
        armL: 72 + Math.sin(b - 0.5) * 26,
        armR: -44 + Math.sin(b - 0.5) * 26,
        legL: -s * 10,
        legR: s * 10,
        squashX: 1,
        squashY: 1,
        bagRot: -s * 7
      };
    }
  },
  {
    id: 'dance_20',
    icon: '🤘',
    mouth: 'open',
    name: { th: 'ร็อกเฮดแบงสุดมันส์', en: 'Rock Headbang' },
    sample(t) {
      const b = t * 7.2;
      const bang = (Math.sin(b) + 1) * 0.5;
      return {
        rootX: Math.sin(b * 0.5) * 6,
        rootY: bang * 7,
        bodyRot: bang * 11 - 4,
        headRot: bang * 18 - 8,
        headY: bang * 7,
        armL: 138 - bang * 26,
        armR: -50 + bang * 22,
        legL: 12,
        legR: -12,
        squashX: 1 + bang * 0.04,
        squashY: 1 - bang * 0.05,
        bagRot: bang * 8
      };
    }
  },
  {
    id: 'dance_21',
    icon: '🎡',
    mouth: 'grin',
    name: { th: 'กังหันหมุนแขน', en: 'Windmill Arms' },
    sample(t) {
      const w = (t * 210) % 360;
      const bounce = Math.abs(Math.sin(t * 4.5));
      return {
        rootX: 0,
        rootY: -bounce * 10,
        bodyRot: Math.sin(t * 2.25) * 5,
        headRot: Math.sin(t * 2.25) * -5,
        headY: -bounce * 2,
        armL: w,
        armR: -w,
        legL: Math.sin(t * 4.5) * 10,
        legR: -Math.sin(t * 4.5) * 10,
        squashX: 1,
        squashY: 1,
        bagRot: Math.sin(t * 4.5) * 6
      };
    }
  },
  {
    id: 'dance_22',
    icon: '🐧',
    mouth: 'cat',
    name: { th: 'เพนกวินเตาะแตะ', en: 'Penguin Waddle' },
    sample(t) {
      const b = t * 5.8;
      const s = Math.sin(b);
      return {
        rootX: s * 10,
        rootY: -Math.abs(s) * 6,
        bodyRot: s * 15,
        headRot: -s * 6,
        headY: 0,
        armL: 32,
        armR: -32,
        legL: Math.max(0, s) * 16,
        legR: Math.max(0, -s) * -16,
        squashX: 1.04,
        squashY: 0.96,
        bagRot: s * 9
      };
    }
  },
  {
    id: 'dance_23',
    icon: '💃',
    mouth: 'grin',
    name: { th: 'ซัลซ่าลาติน', en: 'Spicy Salsa' },
    sample(t) {
      const b = t * 6.0;
      const s = Math.sin(b);
      return {
        rootX: s * 15,
        rootY: Math.sin(b * 2) * -5,
        bodyRot: -s * 10,
        headRot: s * 8,
        headY: -2,
        armL: 58 + Math.cos(b) * 32,
        armR: -102 + Math.sin(b) * 28,
        legL: s * 18,
        legR: Math.cos(b) * 10,
        squashX: 1,
        squashY: 1,
        bagRot: -s * 8
      };
    }
  },
  {
    id: 'dance_24',
    icon: '👑',
    mouth: 'open',
    name: { th: 'ไอดอลเซ็นเตอร์โพส', en: 'Center Idol Star' },
    sample(t) {
      const b = t * 3.8;
      const s = Math.sin(b);
      const lift = Math.abs(Math.sin(b * 2));
      return {
        rootX: s * 9,
        rootY: -lift * 12,
        bodyRot: s * 6,
        headRot: -s * 8,
        headY: -lift * 3,
        armL: 146 + s * 12,
        armR: -66 + s * 18,
        legL: -8 + lift * 10,
        legR: 8 - lift * 10,
        squashX: 1 - lift * 0.03,
        squashY: 1 + lift * 0.04,
        bagRot: s * 6
      };
    }
  },
  {
    id: 'dance_25',
    icon: '🔥',
    mouth: 'grin',
    name: { th: 'เบรกแดนซ์ท็อปร็อก', en: 'Toprock Groove' },
    sample(t) {
      const b = t * 5.6;
      const s = Math.sin(b);
      const c = Math.cos(b * 2);
      return {
        rootX: s * 16,
        rootY: Math.max(0, c) * 9 - 8,
        bodyRot: s * 12,
        headRot: -s * 10,
        headY: Math.max(0, c) * 3,
        armL: -24 + Math.abs(s) * 92,
        armR: 24 - Math.abs(s) * 92,
        legL: s * 24,
        legR: -s * 16,
        squashX: 1 + Math.max(0, c) * 0.05,
        squashY: 1 - Math.max(0, c) * 0.05,
        bagRot: s * 9
      };
    }
  },
  {
    id: 'dance_26',
    icon: '✨',
    mouth: 'o',
    name: { th: 'พาราพารายูโรบีต', en: 'Para Para Eurobeat' },
    sample(t) {
      const b = t * 6.4;
      const phase = Math.floor(b / Math.PI) % 2 === 0 ? 1 : -1;
      const wave = Math.sin(b);
      return {
        rootX: phase * 10,
        rootY: -Math.abs(wave) * 7,
        bodyRot: phase * 7,
        headRot: -phase * 5,
        headY: 0,
        armL: 112 + wave * 28,
        armR: -112 - wave * 28,
        legL: phase * 10,
        legR: phase * 10,
        squashX: 1,
        squashY: 1,
        bagRot: phase * 5
      };
    }
  },
  {
    id: 'dance_27',
    icon: '🦋',
    mouth: 'smile',
    name: { th: 'บัตเตอร์ฟลายแฟรี่', en: 'Butterfly Fairy' },
    sample(t) {
      const f = Math.sin(t * 4.2);
      const drift = Math.sin(t * 1.4);
      return {
        rootX: drift * 18,
        rootY: -18 + f * 10,
        bodyRot: drift * 9,
        headRot: -drift * 6,
        headY: f * 2,
        armL: 92 + f * 48,
        armR: -92 - f * 48,
        legL: 12 + f * 6,
        legR: -12 - f * 6,
        squashX: 1 - Math.abs(f) * 0.03,
        squashY: 1 + Math.abs(f) * 0.03,
        bagRot: drift * 8
      };
    }
  },
  {
    id: 'dance_28',
    icon: '💎',
    mouth: 'o',
    name: { th: 'ไซเบอร์นีออนพัลส์', en: 'Cyber Neon Pulse' },
    sample(t) {
      const b = t * 6.8;
      const p = Math.sin(b);
      const sq = Math.pow(Math.abs(p), 3);
      return {
        rootX: Math.sin(b * 0.5) * 14,
        rootY: -sq * 14,
        bodyRot: Math.sin(b * 0.5) * 8,
        headRot: p * 11,
        headY: -sq * 4,
        armL: 70 + p * 60,
        armR: -70 + p * 60,
        legL: -p * 12,
        legR: p * 12,
        squashX: 1 + sq * 0.07,
        squashY: 1 - sq * 0.06,
        bagRot: p * 8
      };
    }
  },
  {
    id: 'dance_29',
    icon: '🎉',
    mouth: 'grin',
    name: { th: 'คาร์นิวัลแซมบ้า', en: 'Carnival Samba' },
    sample(t) {
      const b = t * 7.0;
      const s = Math.sin(b);
      return {
        rootX: Math.sin(b * 0.5) * 14,
        rootY: -Math.abs(s) * 14,
        bodyRot: s * 11,
        headRot: Math.cos(b) * 8,
        headY: -Math.abs(s) * 3,
        armL: 138 + Math.sin(b * 1.5) * 24,
        armR: -138 + Math.cos(b * 1.5) * 24,
        legL: s * 18,
        legR: -s * 18,
        squashX: 1,
        squashY: 1 + Math.abs(s) * 0.04,
        bagRot: s * 10
      };
    }
  },
  {
    id: 'dance_30',
    icon: '🏆',
    mouth: 'open',
    name: { th: 'แกรนด์อังกอร์ฟินาเล่', en: 'Grand Finale Encore' },
    sample(t) {
      const b = t * 4.4;
      const jump = Math.abs(Math.sin(b));
      const spin = Math.cos(b * 0.5);
      return {
        rootX: Math.sin(b * 0.5) * 18,
        rootY: -jump * 24,
        bodyRot: Math.sin(b) * 8,
        headRot: -Math.sin(b) * 6,
        headY: -jump * 4,
        armL: 150 + Math.sin(b * 2) * 16,
        armR: -150 - Math.sin(b * 2) * 16,
        legL: 14 * jump,
        legR: -14 * jump,
        squashX: Math.sign(spin || 1) * (0.35 + Math.abs(spin) * 0.65),
        squashY: 1 + jump * 0.06,
        bagRot: Math.sin(b) * 12
      };
    }
  }
];

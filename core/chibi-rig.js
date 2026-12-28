/* RuRi Dress Up — 2-Layer Bone Rig SVG Renderer & 60fps Animation Engine (build# ver 1.00) */
export const MODULE_VERSION = '1.00';

const OUTLINE = '#4A3759';

function hexToRgb(hex) {
  const clean = (hex || '#ffffff').replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return '#' + [clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, '0')).join('');
}

export function shadeColor(hex, factor) {
  const { r, g, b } = hexToRgb(hex);
  if (factor < 0) {
    const f = 1 + factor;
    return rgbToHex(r * f, g * f, b * f);
  }
  return rgbToHex(r + (255 - r) * factor, g + (255 - g) * factor, b + (255 - b) * factor);
}

export function applyTokens(svgMarkup, palette) {
  if (!svgMarkup) return '';
  return svgMarkup
    .replaceAll('{skin}', palette.skin)
    .replaceAll('{skinShadow}', palette.skinShadow)
    .replaceAll('{blush}', palette.blush)
    .replaceAll('{hair}', palette.hair)
    .replaceAll('{hairShadow}', palette.hairShadow)
    .replaceAll('{hairHighlight}', palette.hairHighlight)
    .replaceAll('{eye}', palette.eye)
    .replaceAll('{eyeDeep}', palette.eyeDeep)
    .replaceAll('{eyeLight}', palette.eyeLight)
    .replaceAll('{outline}', OUTLINE);
}

function buildPalette(colors) {
  const skin = colors.skinHex || '#FCE1CF';
  const hair = colors.hair || '#FF8FC4';
  const eye = colors.eye || '#7C6CFF';
  return {
    skin,
    skinShadow: colors.skinShadow || shadeColor(skin, -0.14),
    blush: colors.blush || '#FFA8C0',
    hair,
    hairShadow: shadeColor(hair, -0.18),
    hairHighlight: shadeColor(hair, 0.35),
    eye,
    eyeDeep: shadeColor(eye, -0.35),
    eyeLight: shadeColor(eye, 0.45)
  };
}

function getBrowsMarkup(gender) {
  if (gender === 'male') {
    return `
      <path d="M161 154 Q173 148 186 153" fill="none" stroke="${OUTLINE}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M214 153 Q227 148 239 154" fill="none" stroke="${OUTLINE}" stroke-width="3.6" stroke-linecap="round"/>
    `;
  }
  if (gender === 'female') {
    return `
      <path d="M162 153 Q174 146 185 151" fill="none" stroke="${OUTLINE}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M215 151 Q226 146 238 153" fill="none" stroke="${OUTLINE}" stroke-width="2.5" stroke-linecap="round"/>
    `;
  }
  return `
    <path d="M162 154 Q174 149 185 152" fill="none" stroke="${OUTLINE}" stroke-width="2.9" stroke-linecap="round"/>
    <path d="M215 152 Q226 149 238 154" fill="none" stroke="${OUTLINE}" stroke-width="2.9" stroke-linecap="round"/>
  `;
}

function getMouthMarkup(expr = 'smile') {
  switch (expr) {
    case 'open':
      return `<path d="M192 204 Q200 218 208 204 Z" fill="#FF8CA8" stroke="${OUTLINE}" stroke-width="2.5" stroke-linejoin="round"/>`;
    case 'cat':
      return `<path d="M189 204 Q194 211 200 205 Q206 211 211 204" fill="none" stroke="${OUTLINE}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    case 'o':
      return `<ellipse cx="200" cy="207" rx="5.5" ry="6.5" fill="#FF8CA8" stroke="${OUTLINE}" stroke-width="2.5"/>`;
    case 'grin':
      return `<path d="M188 202 Q200 219 212 202 Q200 206 188 202 Z" fill="#FF92AD" stroke="${OUTLINE}" stroke-width="2.4" stroke-linejoin="round"/>`;
    default:
      return `<path d="M192 204 Q200 212 208 204" fill="none" stroke="${OUTLINE}" stroke-width="2.6" stroke-linecap="round"/>`;
  }
}

export class ChibiRig {
  constructor(svgEl) {
    this.svg = svgEl;
    this.layerBg = svgEl.querySelector('#layer-bg');
    this.layerFxBack = svgEl.querySelector('#layer-fx-back');
    this.layerChar = svgEl.querySelector('#layer-character');
    this.layerFxFront = svgEl.querySelector('#layer-fx-front');

    this.nodes = {};
    this.currentAnim = null;
    this.playing = true;
    this.speed = 1;
    this.fxEnabled = true;
    this.elapsed = 0;
    this.lastTs = 0;
    this.rafId = null;
    this.currentBody = { height: 1, width: 1, shoulder: 1, waist: 1, headScale: 1, legLength: 1 };
    this.currentGender = 'nonbinary';
    this.currentMouthExpr = 'smile';
    this.lastBlinkFactor = 1;

    this.mountSkeleton();
    this.buildFxNodes();
    this.startLoop();
  }

  mountSkeleton() {
    this.layerChar.innerHTML = `
      <ellipse id="rig-shadow" cx="200" cy="438" rx="68" ry="13" fill="rgba(74,55,89,0.16)" />

      <!-- LAYER 1 (Proportion Root) -> LAYER 2 (Animation Root) -->
      <g id="rig-root-anim">
        <g id="rig-height-prop">
          <g id="rig-torso-anim">
            <!-- Back Hair (transform synced identically to head!) -->
            <g id="rig-hair-back-sync">
              <g id="rig-hair-back"></g>
            </g>

            <!-- Back Bag (backpack behind torso) -->
            <g id="rig-bag-back-prop">
              <g id="rig-bag-back"></g>
            </g>

            <!-- Legs Group (Proportion: legLength & hip width) -->
            <g id="rig-legs-prop">
              <g id="rig-leg-l-anim">
                <g id="rig-leg-l-skin"></g>
                <g id="rig-sock-l"></g>
                <g id="rig-pant-l"></g>
                <g id="rig-shoe-l"></g>
              </g>
              <g id="rig-leg-r-anim">
                <g id="rig-leg-r-skin"></g>
                <g id="rig-sock-r"></g>
                <g id="rig-pant-r"></g>
                <g id="rig-shoe-r"></g>
              </g>
            </g>

            <!-- Torso Group (Proportion: width / waist) -->
            <g id="rig-torso-prop">
              <g id="rig-torso-skin"></g>
              <g id="rig-bottom-hip"></g>
              <g id="rig-top-torso"></g>
              <g id="rig-bag-front"></g>
            </g>

            <!-- Arms (Shoulder offset synced with shoulder slider) -->
            <g id="rig-arm-l-prop">
              <g id="rig-arm-l-anim">
                <g id="rig-arm-l-skin"></g>
                <g id="rig-sleeve-l"></g>
              </g>
            </g>
            <g id="rig-arm-r-prop">
              <g id="rig-arm-r-anim">
                <g id="rig-arm-r-skin"></g>
                <g id="rig-sleeve-r"></g>
              </g>
            </g>

            <!-- Head Group (Proportion: headScale) -->
            <g id="rig-head-prop">
              <g id="rig-head-anim">
                <g id="rig-ears"></g>
                <g id="rig-face-base"></g>
                <g id="rig-brows"></g>
                <g id="rig-eyes-wrap">
                  <g id="rig-eyes"></g>
                </g>
                <g id="rig-mouth"></g>
                <g id="rig-hair-front"></g>
              </g>
            </g>
          </g>
        </g>
      </g>
    `;

    const ids = [
      'rig-shadow', 'rig-root-anim', 'rig-height-prop', 'rig-torso-anim',
      'rig-hair-back-sync', 'rig-hair-back', 'rig-bag-back-prop', 'rig-bag-back',
      'rig-legs-prop', 'rig-leg-l-anim', 'rig-leg-l-skin', 'rig-sock-l', 'rig-pant-l', 'rig-shoe-l',
      'rig-leg-r-anim', 'rig-leg-r-skin', 'rig-sock-r', 'rig-pant-r', 'rig-shoe-r',
      'rig-torso-prop', 'rig-torso-skin', 'rig-bottom-hip', 'rig-top-torso', 'rig-bag-front',
      'rig-arm-l-prop', 'rig-arm-l-anim', 'rig-arm-l-skin', 'rig-sleeve-l',
      'rig-arm-r-prop', 'rig-arm-r-anim', 'rig-arm-r-skin', 'rig-sleeve-r',
      'rig-head-prop', 'rig-head-anim', 'rig-ears', 'rig-face-base', 'rig-brows',
      'rig-eyes-wrap', 'rig-eyes', 'rig-mouth', 'rig-hair-front'
    ];
    ids.forEach((id) => {
      this.nodes[id] = this.svg.querySelector(`#${id}`);
    });
  }

  buildFxNodes() {
    this.fxParticles = [];
    const shapes = [
      { kind: 'star', d: 'M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3 Z', color: '#FFE37A' },
      { kind: 'heart', d: 'M0 7 C-8 1 -10 -7 -4 -8 C-1 -8 0 -5 0 -5 C0 -5 1 -8 4 -8 C10 -7 8 1 0 7 Z', color: '#FF93C4' },
      { kind: 'note', d: 'M-2 7 A3.5 3 0 1 1 -2 1 L0 1 L0 -9 L8 -11 L8 -6 L2 -4.5 L2 5 Z', color: '#9CC8FF' }
    ];
    this.layerFxFront.innerHTML = '';
    for (let i = 0; i < 8; i++) {
      const s = shapes[i % shapes.length];
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      el.setAttribute('d', s.d);
      el.setAttribute('fill', s.color);
      el.setAttribute('stroke', OUTLINE);
      el.setAttribute('stroke-width', '1.6');
      el.setAttribute('stroke-linejoin', 'round');
      this.layerFxFront.appendChild(el);
      this.fxParticles.push({
        el,
        baseX: i % 2 === 0 ? 58 + (i * 11) % 60 : 282 + (i * 13) % 65,
        baseY: 95 + (i * 42) % 240,
        phase: i * 0.9,
        speed: 1.1 + (i % 3) * 0.35,
        scale: 0.75 + (i % 3) * 0.22
      });
    }
  }

  renderCharacter(state, assets) {
    const palette = buildPalette(state.colors);
    this.currentBody = { ...state.body };
    this.currentGender = state.gender;
    this.fxEnabled = Boolean(state.animation.fxEnabled);
    this.playing = Boolean(state.animation.playing);
    this.speed = Number(state.animation.speed) || 1;
    this.currentAnim = assets.animation || this.currentAnim;

    // 1. Background
    this.layerBg.innerHTML = assets.background ? assets.background.svg : '';

    // 2. Base Body Skin (crisp pastel chibi proportions)
    const shoulderAdj = state.gender === 'male' ? 4 : state.gender === 'female' ? -2 : 1;
    const faceJaw = state.gender === 'male' ? 204 : state.gender === 'female' ? 198 : 201;

    this.nodes['rig-ears'].innerHTML = `
      <ellipse cx="131" cy="182" rx="11" ry="14" fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.2"/>
      <ellipse cx="132" cy="183" rx="5.5" ry="7.5" fill="${palette.skinShadow}" opacity="0.55"/>
      <ellipse cx="269" cy="182" rx="11" ry="14" fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.2"/>
      <ellipse cx="268" cy="183" rx="5.5" ry="7.5" fill="${palette.skinShadow}" opacity="0.55"/>
    `;

    this.nodes['rig-face-base'].innerHTML = `
      <path d="M134 166 C134 112 266 112 266 166 C266 ${faceJaw + 16} 238 230 200 230 C162 230 134 ${faceJaw + 16} 134 166 Z"
            fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.4"/>
      <ellipse cx="156" cy="197" rx="14" ry="7.5" fill="${palette.blush}" opacity="0.58"/>
      <ellipse cx="244" cy="197" rx="14" ry="7.5" fill="${palette.blush}" opacity="0.58"/>
      <path d="M198 190 Q200 193 202 190" fill="none" stroke="${palette.skinShadow}" stroke-width="2.2" stroke-linecap="round"/>
    `;

    this.nodes['rig-torso-skin'].innerHTML = `
      <rect x="190" y="220" width="20" height="24" rx="8" fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3"/>
      <path d="M${170 - shoulderAdj} 246 Q200 234 ${230 + shoulderAdj} 246 L${234 + shoulderAdj * 0.4} 316 Q200 326 ${166 - shoulderAdj * 0.4} 316 Z"
            fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.2" stroke-linejoin="round"/>
    `;

    this.nodes['rig-arm-l-skin'].innerHTML = `
      <path d="M168 249 Q148 278 144 316 Q143 328 154 329 Q164 329 167 316 Q173 284 179 258 Z"
            fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="155" cy="322" r="10.5" fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3"/>
    `;

    this.nodes['rig-arm-r-skin'].innerHTML = `
      <path d="M232 249 Q252 278 256 316 Q257 328 246 329 Q236 329 233 316 Q227 284 221 258 Z"
            fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="245" cy="322" r="10.5" fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3"/>
    `;

    this.nodes['rig-leg-l-skin'].innerHTML = `
      <path d="M172 316 L195 316 L192 414 Q182 422 172 414 Z"
            fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.2" stroke-linejoin="round"/>
    `;

    this.nodes['rig-leg-r-skin'].innerHTML = `
      <path d="M205 316 L228 316 L228 414 Q218 422 208 414 Z"
            fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.2" stroke-linejoin="round"/>
    `;

    // 3. Brows, Eyes, Mouth
    this.nodes['rig-brows'].innerHTML = getBrowsMarkup(state.gender);
    this.nodes['rig-eyes'].innerHTML = assets.eyes ? applyTokens(assets.eyes.svg, palette) : '';
    this.currentMouthExpr = (this.currentAnim && this.currentAnim.mouth) || 'smile';
    this.nodes['rig-mouth'].innerHTML = getMouthMarkup(this.currentMouthExpr);

    // 4. Hair (back + front)
    this.nodes['rig-hair-back'].innerHTML = assets.hair ? applyTokens(assets.hair.back || '', palette) : '';
    this.nodes['rig-hair-front'].innerHTML = assets.hair ? applyTokens(assets.hair.front || '', palette) : '';

    // 5. Clothing & Accessories
    this.nodes['rig-top-torso'].innerHTML = assets.top ? applyTokens(assets.top.torso || '', palette) : '';
    this.nodes['rig-sleeve-l'].innerHTML = assets.top ? applyTokens(assets.top.sleeveL || '', palette) : '';
    this.nodes['rig-sleeve-r'].innerHTML = assets.top ? applyTokens(assets.top.sleeveR || '', palette) : '';

    this.nodes['rig-bottom-hip'].innerHTML = assets.bottom ? applyTokens(assets.bottom.hip || '', palette) : '';
    this.nodes['rig-pant-l'].innerHTML = assets.bottom ? applyTokens(assets.bottom.legL || '', palette) : '';
    this.nodes['rig-pant-r'].innerHTML = assets.bottom ? applyTokens(assets.bottom.legR || '', palette) : '';

    this.nodes['rig-sock-l'].innerHTML = assets.sock ? applyTokens(assets.sock.left || '', palette) : '';
    this.nodes['rig-sock-r'].innerHTML = assets.sock ? applyTokens(assets.sock.right || '', palette) : '';

    this.nodes['rig-shoe-l'].innerHTML = assets.shoe ? applyTokens(assets.shoe.left || '', palette) : '';
    this.nodes['rig-shoe-r'].innerHTML = assets.shoe ? applyTokens(assets.shoe.right || '', palette) : '';

    this.nodes['rig-bag-back'].innerHTML = assets.bag ? applyTokens(assets.bag.back || '', palette) : '';
    this.nodes['rig-bag-front'].innerHTML = assets.bag ? applyTokens(assets.bag.front || '', palette) : '';

    this.applyPose(this.elapsed);
  }

  applyPose(t) {
    const b = this.currentBody;
    const anim = this.currentAnim;
    const pose = anim && typeof anim.sample === 'function'
      ? anim.sample(t)
      : { rootX: 0, rootY: 0, bodyRot: 0, headRot: 0, headY: 0, armL: 0, armR: 0, legL: 0, legR: 0, squashX: 1, squashY: 1, bagRot: 0 };

    // Gender subtle baseline offset
    const genderShoulder = this.currentGender === 'male' ? 1.04 : this.currentGender === 'female' ? 0.97 : 1.0;

    // LAYER 1: Proportion Transforms (isolated from animation!)
    const hScale = b.height;
    const wScale = b.width;
    const waistScale = b.waist;
    const shoulderOffset = (b.shoulder * genderShoulder - 1) * 18;
    const headScale = b.headScale;
    const legLen = b.legLength;

    // Root Animation
    this.nodes['rig-root-anim'].setAttribute(
      'transform',
      `translate(${pose.rootX.toFixed(2)}, ${pose.rootY.toFixed(2)})`
    );

    // Shadow reacts naturally to jumps!
    const jumpFactor = Math.max(0.55, 1 + pose.rootY / 110);
    this.nodes['rig-shadow'].setAttribute('rx', (68 * wScale * jumpFactor).toFixed(1));
    this.nodes['rig-shadow'].setAttribute('opacity', Math.max(0.08, 0.2 * jumpFactor).toFixed(2));

    // Overall height anchored at ground (200, 438)
    this.nodes['rig-height-prop'].setAttribute(
      'transform',
      `translate(200, 438) scale(${1}, ${hScale.toFixed(3)}) translate(-200, -438)`
    );

    // Torso animation around hips (200, 316)
    const sx = (pose.squashX || 1).toFixed(3);
    const sy = (pose.squashY || 1).toFixed(3);
    this.nodes['rig-torso-anim'].setAttribute(
      'transform',
      `translate(200, 316) rotate(${pose.bodyRot.toFixed(2)}) scale(${sx}, ${sy}) translate(-200, -316)`
    );

    // Legs proportion (scaleY from hip 316)
    this.nodes['rig-legs-prop'].setAttribute(
      'transform',
      `translate(200, 316) scale(${(wScale * 0.96 + 0.04).toFixed(3)}, ${legLen.toFixed(3)}) translate(-200, -316)`
    );
    this.nodes['rig-leg-l-anim'].setAttribute(
      'transform',
      `translate(182, 318) rotate(${pose.legL.toFixed(2)}) translate(-182, -318)`
    );
    this.nodes['rig-leg-r-anim'].setAttribute(
      'transform',
      `translate(218, 318) rotate(${pose.legR.toFixed(2)}) translate(-218, -318)`
    );

    // Torso width / waist proportion around (200, 315)
    this.nodes['rig-torso-prop'].setAttribute(
      'transform',
      `translate(200, 315) scale(${(wScale * 0.5 + waistScale * 0.5).toFixed(3)}, 1) translate(-200, -315)`
    );
    this.nodes['rig-bag-back-prop'].setAttribute(
      'transform',
      `translate(200, 290) rotate(${(pose.bagRot || 0).toFixed(2)}) scale(${wScale.toFixed(3)}, 1) translate(-200, -290)`
    );

    // Arms anchored to shoulders with independent shoulder-width slider
    const armShift = shoulderOffset + (wScale - 1) * 14;
    this.nodes['rig-arm-l-prop'].setAttribute('transform', `translate(${(-armShift).toFixed(2)}, 0)`);
    this.nodes['rig-arm-r-prop'].setAttribute('transform', `translate(${armShift.toFixed(2)}, 0)`);
    this.nodes['rig-arm-l-anim'].setAttribute(
      'transform',
      `translate(168, 252) rotate(${pose.armL.toFixed(2)}) translate(-168, -252)`
    );
    this.nodes['rig-arm-r-anim'].setAttribute(
      'transform',
      `translate(232, 252) rotate(${pose.armR.toFixed(2)}) translate(-232, -252)`
    );

    // Head proportion + animation synced identically to back hair!
    const headPropTransform = `translate(200, 230) scale(${headScale.toFixed(3)}) translate(-200, -230)`;
    const headAnimTransform = `translate(0, ${(pose.headY || 0).toFixed(2)}) translate(200, 224) rotate(${pose.headRot.toFixed(2)}) translate(-200, -224)`;
    this.nodes['rig-head-prop'].setAttribute('transform', headPropTransform);
    this.nodes['rig-head-anim'].setAttribute('transform', headAnimTransform);
    this.nodes['rig-hair-back-sync'].setAttribute('transform', `${headPropTransform} ${headAnimTransform}`);

    // Natural eye blink every ~3.8s (only while playing)
    const blinkCycle = t % 3.8;
    const blinkY = blinkCycle > 3.62 && blinkCycle < 3.76 ? 0.12 : 1;
    if (blinkY !== this.lastBlinkFactor) {
      this.lastBlinkFactor = blinkY;
      this.nodes['rig-eyes-wrap'].setAttribute(
        'transform',
        `translate(200, 178) scale(1, ${blinkY}) translate(-200, -178)`
      );
    }

    // FX particles
    this.layerFxFront.style.display = this.fxEnabled ? '' : 'none';
    if (this.fxEnabled) {
      this.fxParticles.forEach((p, idx) => {
        const y = p.baseY + Math.sin(t * p.speed + p.phase) * 14;
        const rot = Math.sin(t * 0.9 + p.phase) * 18;
        const pulse = p.scale * (0.8 + 0.25 * Math.sin(t * 2.2 + p.phase));
        const alpha = 0.45 + 0.45 * Math.abs(Math.sin(t * 1.4 + idx));
        p.el.setAttribute('transform', `translate(${p.baseX}, ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${pulse.toFixed(2)})`);
        p.el.setAttribute('opacity', alpha.toFixed(2));
      });
    }
  }

  startLoop() {
    const tick = (ts) => {
      if (!this.lastTs) this.lastTs = ts;
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;

      if (this.playing) {
        this.elapsed += dt * this.speed;
        this.applyPose(this.elapsed);
      }
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  setPlaying(flag) {
    this.playing = Boolean(flag);
  }

  setSpeed(speed) {
    this.speed = Number(speed) || 1;
  }

  setFxEnabled(flag) {
    this.fxEnabled = Boolean(flag);
    this.applyPose(this.elapsed);
  }
}

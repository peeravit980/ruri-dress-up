/* RuRi Dress Up — 2-Layer Bone Rig SVG Renderer & 60fps Animation Engine (Hand-Drawn Ink) (build# ver 1.03) */
export const MODULE_VERSION = '1.03';

const OUTLINE = '#1B1720';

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
      <path d="M159 155 Q172 146 187 151 Q188 153 185 154 Q173 150 160 157 Z" fill="${OUTLINE}"/>
      <path d="M241 155 Q228 146 213 151 Q212 153 215 154 Q227 150 240 157 Z" fill="${OUTLINE}"/>
    `;
  }
  if (gender === 'female') {
    return `
      <path d="M161 154 Q174 146 186 150 Q186 151.6 184.5 152 Q174 149 162 155.5 Z" fill="${OUTLINE}"/>
      <path d="M239 154 Q226 146 214 150 Q214 151.6 215.5 152 Q226 149 238 155.5 Z" fill="${OUTLINE}"/>
    `;
  }
  return `
    <path d="M160 154.5 Q173 147.5 186 151 Q186.5 152.8 184.5 153 Q173 150 161.5 156 Z" fill="${OUTLINE}"/>
    <path d="M240 154.5 Q227 147.5 214 151 Q213.5 152.8 215.5 153 Q227 150 238.5 156 Z" fill="${OUTLINE}"/>
  `;
}

function getMouthMarkup(expr = 'smile') {
  switch (expr) {
    case 'open':
      return `
        <path d="M192 203.5 Q200 218.5 208 203.5 Q200 205.5 192 203.5 Z" fill="#FF84A6" stroke="${OUTLINE}" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M195.5 210.5 Q200 208 204.5 210.5 Q200 214 195.5 210.5 Z" fill="#FFC2D4"/>
      `;
    case 'cat':
      return `
        <path d="M189 203.5 Q194.5 211 200 204.5 Q205.5 211 211 203.5" fill="none" stroke="${OUTLINE}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M198 203.2 L200 205.6 L202 203.2" fill="none" stroke="${OUTLINE}" stroke-width="1.3" stroke-linecap="round"/>
      `;
    case 'o':
      return `
        <ellipse cx="200" cy="207" rx="5.2" ry="6.2" fill="#FF84A6" stroke="${OUTLINE}" stroke-width="2.3"/>
        <ellipse cx="200" cy="209.5" rx="3.2" ry="2.2" fill="#FFC2D4"/>
      `;
    case 'grin':
      return `
        <path d="M188 201.5 Q200 218.5 212 201.5 Q200 205.5 188 201.5 Z" fill="#FF84A6" stroke="${OUTLINE}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M191 203 Q200 206.5 209 203 L208 205.5 Q200 208 192 205.5 Z" fill="#FFFFFF"/>
        <path d="M195 210 Q200 207.8 205 210 Q200 213.8 195 210 Z" fill="#FFC2D4"/>
      `;
    default:
      return `
        <path d="M192.5 204 Q200 211.5 207.5 204" fill="none" stroke="${OUTLINE}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M191.5 203.5 L192.8 204.2 M208.5 203.5 L207.2 204.2" fill="none" stroke="${OUTLINE}" stroke-width="1.4" stroke-linecap="round"/>
      `;
  }
}

export class ChibiRig {
  constructor(svgEl) {
    this.svg = svgEl;
    this.svg.setAttribute('shape-rendering', 'geometricPrecision');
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
    this.currentFx = null;
    this.currentFxId = null;
    this.fxBackGroup = null;
    this.lastFxVisible = null;

    this.mountSkeleton();
    this.buildFxNodes();
    this.startLoop();
  }

  mountSkeleton() {
    this.layerChar.innerHTML = `
      <ellipse id="rig-shadow" cx="200" cy="438" rx="68" ry="13" fill="rgba(27,23,32,0.16)" />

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

  setFxPreset(fxItem) {
    if (!fxItem || fxItem.id === this.currentFxId) return;
    this.currentFx = fxItem;
    this.currentFxId = fxItem.id;

    // Back FX layer (e.g., rotating magic circle)
    this.layerFxBack.innerHTML = '';
    this.fxBackGroup = null;
    if (fxItem.backSvg) {
      const gBack = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      gBack.setAttribute('id', 'rig-fx-back-inner');
      gBack.innerHTML = fxItem.backSvg.replaceAll('{outline}', OUTLINE);
      this.layerFxBack.appendChild(gBack);
      this.fxBackGroup = gBack;
    }

    // Front FX particles
    this.layerFxFront.innerHTML = '';
    this.fxParticles = (fxItem.particles || []).map((p) => {
      let el;
      if (p.markup) {
        el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        el.innerHTML = p.markup.replaceAll('{outline}', OUTLINE);
      } else {
        el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        el.setAttribute('d', p.d || '');
        el.setAttribute('fill', p.color || '#FFE37A');
        el.setAttribute('stroke', OUTLINE);
        el.setAttribute('stroke-width', '1.6');
        el.setAttribute('stroke-linejoin', 'round');
      }
      this.layerFxFront.appendChild(el);
      return { ...p, el };
    });
    this.applyPose(this.elapsed);
  }

  renderCharacter(state, assets) {
    const palette = buildPalette(state.colors);
    this.currentBody = { ...state.body };
    this.currentGender = state.gender;
    this.fxEnabled = Boolean(state.animation.fxEnabled);
    this.playing = Boolean(state.animation.playing);
    this.speed = Number(state.animation.speed) || 1;
    this.currentAnim = assets.animation || this.currentAnim;

    // 1. Background & FX Preset
    this.layerBg.innerHTML = assets.background ? assets.background.svg : '';
    if (assets.fx) {
      this.setFxPreset(assets.fx);
    }

    // 2. Base Body Skin (Hand-Drawn Mochi Chibi Proportions + Tapered Black Ink Linework)
    const shoulderAdj = state.gender === 'male' ? 4 : state.gender === 'female' ? -2 : 1;
    const cheekFull = state.gender === 'male' ? 2 : state.gender === 'female' ? 6 : 4;
    const faceJaw = state.gender === 'male' ? 204 : state.gender === 'female' ? 199 : 202;

    this.nodes['rig-ears'].innerHTML = `
      <path d="M137 175 C124 170 119 182 123 194 C126 203 134 205 140 201 Z"
            fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M134 182 Q128 184 128 190 Q129 194 134 194" fill="none" stroke="${palette.skinShadow}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M135 182 Q129 183 128.5 189 Q129 193 133 194" fill="none" stroke="${OUTLINE}" stroke-width="1.6" stroke-linecap="round"/>

      <path d="M263 175 C276 170 281 182 277 194 C274 203 266 205 260 201 Z"
            fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M266 182 Q272 184 272 190 Q271 194 266 194" fill="none" stroke="${palette.skinShadow}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M265 182 Q271 183 271.5 189 Q271 193 267 194" fill="none" stroke="${OUTLINE}" stroke-width="1.6" stroke-linecap="round"/>
    `;

    this.nodes['rig-face-base'].innerHTML = `
      <!-- Main Mochi Cheek Silhouette -->
      <path d="M134 166 C133 110 267 110 266 166 C269 ${faceJaw + 4} ${262 + cheekFull} 218 242 225 C228 230 214 232 200 232 C186 232 172 230 158 225 C${138 - cheekFull} 218 131 ${faceJaw + 4} 134 166 Z"
            fill="${palette.skin}"/>
      <!-- Subtle 2-Tone Cel Shading: Under-Bangs & Soft Cheek Rim -->
      <path d="M136 160 C138 118 262 118 264 160 Q232 146 200 150 Q168 146 136 160 Z"
            fill="${palette.skinShadow}" opacity="0.28"/>
      <path d="M150 216 Q178 231 200 231 Q222 231 250 216 Q226 226 200 226 Q174 226 150 216 Z"
            fill="${palette.skinShadow}" opacity="0.42"/>
      <!-- Soft Cheek Blush + Hand-Drawn Hatch Lines (///) -->
      <ellipse cx="155" cy="198" rx="14.5" ry="7.2" fill="${palette.blush}" opacity="0.58"/>
      <ellipse cx="245" cy="198" rx="14.5" ry="7.2" fill="${palette.blush}" opacity="0.58"/>
      <path d="M148 201 L151 195 M153 202 L156 196 M158 201 L161 195" fill="none" stroke="${OUTLINE}" stroke-width="1.25" stroke-linecap="round" opacity="0.32"/>
      <path d="M239 201 L242 195 M244 202 L247 196 M249 201 L252 195" fill="none" stroke="${OUTLINE}" stroke-width="1.25" stroke-linecap="round" opacity="0.32"/>
      <!-- Crisp Delicate Nose Dot -->
      <path d="M198.8 190.5 Q200 192.4 201.4 190.5" fill="none" stroke="${OUTLINE}" stroke-width="1.7" stroke-linecap="round" opacity="0.72"/>
      <!-- Tapered Hand-Drawn Outer Ink Contour (thicker lower jaw, fine crown) -->
      <path d="M134 166 C133 110 267 110 266 166 C269 ${faceJaw + 4} ${262 + cheekFull} 218 242 225 C228 230 214 232 200 232 C186 232 172 230 158 225 C${138 - cheekFull} 218 131 ${faceJaw + 4} 134 166 Z"
            fill="none" stroke="${OUTLINE}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M140 198 C144 218 164 230 200 232 C236 230 256 218 260 198"
            fill="none" stroke="${OUTLINE}" stroke-width="4.1" stroke-linecap="round" opacity="0.92"/>
    `;

    this.nodes['rig-torso-skin'].innerHTML = `
      <!-- Neck with crisp under-chin cast shadow -->
      <path d="M191 222 L209 222 L211 245 Q200 248 189 245 Z" fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M191 226 Q200 238 209 226 L210 235 Q200 242 190 235 Z" fill="${palette.skinShadow}" opacity="0.72"/>
      <!-- Soft Hand-Drawn Torso -->
      <path d="M${170 - shoulderAdj} 246 Q200 234 ${230 + shoulderAdj} 246 C${236 + shoulderAdj * 0.4} 274 ${236 + shoulderAdj * 0.4} 298 ${234 + shoulderAdj * 0.4} 316 Q200 326 ${166 - shoulderAdj * 0.4} 316 C${164 - shoulderAdj * 0.4} 298 ${164 - shoulderAdj * 0.4} 274 ${170 - shoulderAdj} 246 Z"
            fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.3" stroke-linejoin="round"/>
      <!-- Delicate Collarbone & Rib Shadow -->
      <path d="M184 252 Q194 255 198 253 M216 252 Q206 255 202 253" fill="none" stroke="${OUTLINE}" stroke-width="1.35" stroke-linecap="round" opacity="0.45"/>
      <path d="M170 308 Q200 318 230 308 L232 315 Q200 324 168 315 Z" fill="${palette.skinShadow}" opacity="0.35"/>
    `;

    this.nodes['rig-arm-l-skin'].innerHTML = `
      <!-- Seamless Hand-Drawn Left Arm & Mitten Hand -->
      <path d="M172 246 Q152 270 144 306 C141 318 145 330 155 331 C163 331 167 325 168 318 Q170 317 171 313 Q170 308 167 308 Q172 280 180 258 Z"
            fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M161 312 Q165 314 166 318" fill="none" stroke="${OUTLINE}" stroke-width="1.45" stroke-linecap="round" opacity="0.55"/>
    `;

    this.nodes['rig-arm-r-skin'].innerHTML = `
      <!-- Seamless Hand-Drawn Right Arm & Mitten Hand -->
      <path d="M228 246 Q248 270 256 306 C259 318 255 330 245 331 C237 331 233 325 232 318 Q230 317 229 313 Q230 308 233 308 Q228 280 220 258 Z"
            fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M239 312 Q235 314 234 318" fill="none" stroke="${OUTLINE}" stroke-width="1.45" stroke-linecap="round" opacity="0.55"/>
    `;

    this.nodes['rig-leg-l-skin'].innerHTML = `
      <!-- Soft Tapered Hand-Drawn Left Leg -->
      <path d="M171 315 L196 315 C196 352 195 384 192 414 Q182 423 172 414 C169 384 169 352 171 315 Z"
            fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M172 317 L195 317 L194 332 Q183 336 172 332 Z" fill="${palette.skinShadow}" opacity="0.32"/>
      <path d="M178 364 Q183 367 187 364" fill="none" stroke="${OUTLINE}" stroke-width="1.45" stroke-linecap="round" opacity="0.35"/>
    `;

    this.nodes['rig-leg-r-skin'].innerHTML = `
      <!-- Soft Tapered Hand-Drawn Right Leg -->
      <path d="M204 315 L229 315 C231 352 231 384 228 414 Q218 423 208 414 C205 384 204 352 204 315 Z"
            fill="${palette.skin}" stroke="${OUTLINE}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M205 317 L228 317 L228 332 Q217 336 206 332 Z" fill="${palette.skinShadow}" opacity="0.32"/>
      <path d="M213 364 Q217 367 222 364" fill="none" stroke="${OUTLINE}" stroke-width="1.45" stroke-linecap="round" opacity="0.35"/>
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

    // FX particles (back + front layers)
    if (this.lastFxVisible !== this.fxEnabled) {
      this.lastFxVisible = this.fxEnabled;
      const fxDisplay = this.fxEnabled ? '' : 'none';
      this.layerFxBack.style.display = fxDisplay;
      this.layerFxFront.style.display = fxDisplay;
    }
    if (this.fxEnabled) {
      if (this.fxBackGroup && this.currentFx && typeof this.currentFx.backAnimate === 'function') {
        this.fxBackGroup.setAttribute('transform', this.currentFx.backAnimate(t));
      }
      if (this.currentFx && typeof this.currentFx.animate === 'function') {
        this.fxParticles.forEach((p, idx) => {
          const st = this.currentFx.animate(p, t, idx);
          p.el.setAttribute('transform', `translate(${st.x.toFixed(1)}, ${st.y.toFixed(1)}) rotate(${(st.rot || 0).toFixed(1)}) scale(${(st.scale ?? 1).toFixed(2)})`);
          p.el.setAttribute('opacity', (st.opacity ?? 1).toFixed(2));
        });
      } else {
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
  }

  startLoop() {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.lastTs = 0;
      }
    });
    const tick = (ts) => {
      if (document.hidden) {
        this.lastTs = 0;
        this.rafId = requestAnimationFrame(tick);
        return;
      }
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

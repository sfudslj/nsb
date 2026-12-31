/* =========================================================
   BowlLab Interactive Mini-Labs (6 Live Visual Simulators)
   ========================================================= */

window.BowlLabLabs = (function () {
  const ELEMENTS_18 = [
    null,
    { z: 1, sym: 'H', name: 'Hydrogen', mass: 1, family: 'Nonmetal' },
    { z: 2, sym: 'He', name: 'Helium', mass: 4, family: 'Noble Gas (Group 18)' },
    { z: 3, sym: 'Li', name: 'Lithium', mass: 7, family: 'Alkali Metal (Group 1)' },
    { z: 4, sym: 'Be', name: 'Beryllium', mass: 9, family: 'Alkaline Earth (Group 2)' },
    { z: 5, sym: 'B', name: 'Boron', mass: 11, family: 'Metalloid (Group 13)' },
    { z: 6, sym: 'C', name: 'Carbon', mass: 12, family: 'Nonmetal (Group 14)' },
    { z: 7, sym: 'N', name: 'Nitrogen', mass: 14, family: 'Nonmetal (Group 15)' },
    { z: 8, sym: 'O', name: 'Oxygen', mass: 16, family: 'Nonmetal (Group 16)' },
    { z: 9, sym: 'F', name: 'Fluorine', mass: 19, family: 'Halogen (Group 17)' },
    { z: 10, sym: 'Ne', name: 'Neon', mass: 20, family: 'Noble Gas (Group 18)' },
    { z: 11, sym: 'Na', name: 'Sodium', mass: 23, family: 'Alkali Metal (Group 1)' },
    { z: 12, sym: 'Mg', name: 'Magnesium', mass: 24, family: 'Alkaline Earth (Group 2)' },
    { z: 13, sym: 'Al', name: 'Aluminum', mass: 27, family: 'Metal (Group 13)' },
    { z: 14, sym: 'Si', name: 'Silicon', mass: 28, family: 'Metalloid (Group 14)' },
    { z: 15, sym: 'P', name: 'Phosphorus', mass: 31, family: 'Nonmetal (Group 15)' },
    { z: 16, sym: 'S', name: 'Sulfur', mass: 32, family: 'Nonmetal (Group 16)' },
    { z: 17, sym: 'Cl', name: 'Chlorine', mass: 35, family: 'Halogen (Group 17)' },
    { z: 18, sym: 'Ar', name: 'Argon', mass: 40, family: 'Noble Gas (Group 18)' }
  ];

  const PH_EXAMPLES = [
    { ph: 0, label: 'Battery Acid (H₂SO₄)', type: 'Strong Acid' },
    { ph: 1, label: 'Stomach Acid (HCl)', type: 'Strong Acid' },
    { ph: 2, label: 'Lemon Juice', type: 'Acid' },
    { ph: 3, label: 'Vinegar / Soda', type: 'Acid' },
    { ph: 4, label: 'Tomato Juice', type: 'Weak Acid' },
    { ph: 5, label: 'Black Coffee / Acid Rain', type: 'Weak Acid' },
    { ph: 6, label: 'Milk / Saliva', type: 'Weak Acid' },
    { ph: 7, label: 'Pure Distilled Water', type: 'Neutral' },
    { ph: 8, label: 'Seawater / Eggs', type: 'Weak Base' },
    { ph: 9, label: 'Baking Soda Solution', type: 'Weak Base' },
    { ph: 10, label: 'Milk of Magnesia', type: 'Base' },
    { ph: 11, label: 'Household Ammonia', type: 'Base' },
    { ph: 12, label: 'Soapy Water', type: 'Strong Base' },
    { ph: 13, label: 'Household Bleach', type: 'Strong Base' },
    { ph: 14, label: 'Liquid Drain Cleaner (NaOH)', type: 'Strong Base' }
  ];

  function renderLab(labId, container) {
    if (!container) return;
    switch (labId) {
      case 'lab-newton': return mountNewtonLab(container);
      case 'lab-circuit': return mountCircuitLab(container);
      case 'lab-wave': return mountWaveLab(container);
      case 'lab-atom': return mountAtomLab(container);
      case 'lab-ph': return mountPhLab(container);
      case 'lab-punnett': return mountPunnettLab(container);
      default: container.innerHTML = '';
    }
  }

  /* ---------- 1. NEWTON'S 2ND LAW LAB ---------- */
  function mountNewtonLab(el) {
    el.innerHTML = `
      <div class="lab-container">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interactive Physics Lab</span>
            <h3 style="margin-top:0.35rem;">Newton's 2nd Law &amp; Friction Explorer</h3>
          </div>
          <span class="mono small muted">F_net = m · a</span>
        </div>
        <div class="lab-grid">
          <div class="lab-controls">
            <div class="slider-group">
              <label><span>Applied Push Force</span><span class="mono" id="nw-f-val">30 N</span></label>
              <input type="range" id="nw-f" min="0" max="60" value="30" step="2" />
            </div>
            <div class="slider-group">
              <label><span>Opposing Friction</span><span class="mono" id="nw-fr-val">10 N</span></label>
              <input type="range" id="nw-fr" min="0" max="40" value="10" step="2" />
            </div>
            <div class="slider-group">
              <label><span>Object Mass</span><span class="mono" id="nw-m-val">5 kg</span></label>
              <input type="range" id="nw-m" min="1" max="20" value="5" step="1" />
            </div>
            <div class="lab-readout-grid">
              <div class="lab-metric"><span class="lab-metric-lbl">Net Force</span><span class="lab-metric-val" id="nw-net">20 N</span></div>
              <div class="lab-metric"><span class="lab-metric-lbl">Acceleration</span><span class="lab-metric-val" id="nw-acc">4.0 m/s²</span></div>
              <div class="lab-metric"><span class="lab-metric-lbl">Speed after 3 s</span><span class="lab-metric-val" id="nw-v3">12.0 m/s</span></div>
              <div class="lab-metric"><span class="lab-metric-lbl">Dist in 3 s (½at²)</span><span class="lab-metric-val" id="nw-d3">18.0 m</span></div>
            </div>
          </div>
          <div class="lab-visual">
            <svg viewBox="0 0 320 175" width="100%" height="175" id="nw-svg" aria-label="Force diagram"></svg>
          </div>
        </div>
        <div class="lab-insight" id="nw-insight"></div>
      </div>
    `;

    const fIn = el.querySelector('#nw-f');
    const frIn = el.querySelector('#nw-fr');
    const mIn = el.querySelector('#nw-m');

    function update() {
      const f = Number(fIn.value);
      const frMax = Number(frIn.value);
      const m = Number(mIn.value);
      // Static friction never pushes backward past zero net force on a stationary block
      const frActual = Math.min(f, frMax);
      const net = Math.max(0, f - frActual);
      const acc = net / m;
      const v3 = acc * 3;
      const d3 = 0.5 * acc * 9;

      el.querySelector('#nw-f-val').textContent = `${f} N`;
      el.querySelector('#nw-fr-val').textContent = `${frMax} N`;
      el.querySelector('#nw-m-val').textContent = `${m} kg`;
      el.querySelector('#nw-net').textContent = `${net} N`;
      el.querySelector('#nw-acc').textContent = `${acc.toFixed(2)} m/s²`;
      el.querySelector('#nw-v3').textContent = `${v3.toFixed(1)} m/s`;
      el.querySelector('#nw-d3').textContent = `${d3.toFixed(1)} m`;

      const fLen = Math.min(95, f * 1.55);
      const frLen = Math.min(95, frActual * 1.55);
      const netLen = Math.min(95, net * 1.55);
      const boxSize = 44 + m * 1.4;
      const bx = 160 - boxSize / 2;
      const by = 128 - boxSize;

      el.querySelector('#nw-svg').innerHTML = `
        <line x1="15" y1="130" x2="305" y2="130" stroke="var(--border-strong)" stroke-width="3" />
        <rect x="${bx}" y="${by}" width="${boxSize}" height="${boxSize}" rx="8" fill="var(--physical-soft)" stroke="var(--physical)" stroke-width="2.5" />
        <text x="160" y="${by + boxSize / 2 + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">${m} kg</text>
        ${f > 0 ? `
          <line x1="${bx + boxSize}" y1="${by + boxSize / 2}" x2="${bx + boxSize + fLen}" y2="${by + boxSize / 2}" stroke="#2563eb" stroke-width="4" stroke-linecap="round" />
          <polygon points="${bx + boxSize + fLen + 8},${by + boxSize / 2} ${bx + boxSize + fLen - 2},${by + boxSize / 2 - 6} ${bx + boxSize + fLen - 2},${by + boxSize / 2 + 6}" fill="#2563eb" />
          <text x="${bx + boxSize + fLen / 2 + 4}" y="${by + boxSize / 2 - 10}" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">F = ${f}N</text>
        ` : ''}
        ${frActual > 0 ? `
          <line x1="${bx}" y1="${by + boxSize / 2}" x2="${bx - frLen}" y2="${by + boxSize / 2}" stroke="#dc2626" stroke-width="4" stroke-linecap="round" />
          <polygon points="${bx - frLen - 8},${by + boxSize / 2} ${bx - frLen + 2},${by + boxSize / 2 - 6} ${bx - frLen + 2},${by + boxSize / 2 + 6}" fill="#dc2626" />
          <text x="${bx - frLen / 2 - 4}" y="${by + boxSize / 2 - 10}" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">f = ${frActual}N</text>
        ` : ''}
        ${net > 0 ? `
          <line x1="160" y1="24" x2="${160 + netLen}" y2="24" stroke="#059669" stroke-width="4" stroke-linecap="round" />
          <polygon points="${160 + netLen + 8},24 ${160 + netLen - 2},18 ${160 + netLen - 2},30" fill="#059669" />
          <text x="${160 + netLen / 2}" y="15" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">Net Force = ${net}N → a = ${acc.toFixed(1)} m/s²</text>
        ` : `<text x="160" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-muted)">Balanced Forces (ΣF = 0) → Zero Acceleration!</text>`}
      `;

      const insight = el.querySelector('#nw-insight');
      if (net === 0) {
        insight.innerHTML = `<strong>Balanced Forces (Newton's 1st Law):</strong> Applied push (${f} N) does not overcome friction (${frMax} N), so F_net = 0 N and acceleration is 0 m/s².`;
      } else {
        insight.innerHTML = `<strong>Unbalanced Force (Newton's 2nd Law):</strong> Try doubling the mass while keeping force fixed—notice how acceleration gets cut in HALF!`;
      }
    }

    [fIn, frIn, mIn].forEach(inp => inp.addEventListener('input', update));
    update();
  }

  /* ---------- 2. OHM'S LAW & SERIES / PARALLEL CIRCUIT LAB ---------- */
  function mountCircuitLab(el) {
    let mode = 'series';
    el.innerHTML = `
      <div class="lab-container">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interactive Circuit Lab</span>
            <h3 style="margin-top:0.35rem;">Ohm's Law &amp; Series vs. Parallel Explorer</h3>
          </div>
          <div class="segmented-control">
            <button type="button" class="seg-btn active" data-cmode="series">Series</button>
            <button type="button" class="seg-btn" data-cmode="parallel">Parallel</button>
          </div>
        </div>
        <div class="lab-grid">
          <div class="lab-controls">
            <div class="slider-group">
              <label><span>Battery Voltage (V)</span><span class="mono" id="ck-v-val">12 V</span></label>
              <input type="range" id="ck-v" min="3" max="24" value="12" step="1" />
            </div>
            <div class="slider-group">
              <label><span>Resistor R₁</span><span class="mono" id="ck-r1-val">6 Ω</span></label>
              <input type="range" id="ck-r1" min="2" max="24" value="6" step="1" />
            </div>
            <div class="slider-group">
              <label><span>Resistor R₂</span><span class="mono" id="ck-r2-val">6 Ω</span></label>
              <input type="range" id="ck-r2" min="2" max="24" value="6" step="1" />
            </div>
            <div class="lab-readout-grid">
              <div class="lab-metric"><span class="lab-metric-lbl">Total Resistance</span><span class="lab-metric-val" id="ck-req">12.0 Ω</span></div>
              <div class="lab-metric"><span class="lab-metric-lbl">Total Current (I)</span><span class="lab-metric-val" id="ck-i">1.00 A</span></div>
              <div class="lab-metric"><span class="lab-metric-lbl">Total Power (P=IV)</span><span class="lab-metric-val" id="ck-p">12.0 W</span></div>
              <div class="lab-metric"><span class="lab-metric-lbl">Current thru R₁</span><span class="lab-metric-val" id="ck-i1">1.00 A</span></div>
            </div>
          </div>
          <div class="lab-visual">
            <svg viewBox="0 0 320 185" width="100%" height="185" id="ck-svg" aria-label="Circuit diagram"></svg>
          </div>
        </div>
        <div class="lab-insight" id="ck-insight"></div>
      </div>
    `;

    const vIn = el.querySelector('#ck-v');
    const r1In = el.querySelector('#ck-r1');
    const r2In = el.querySelector('#ck-r2');

    el.querySelectorAll('[data-cmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.cmode;
        el.querySelectorAll('[data-cmode]').forEach(b => b.classList.toggle('active', b === btn));
        update();
      });
    });

    function update() {
      const V = Number(vIn.value);
      const R1 = Number(r1In.value);
      const R2 = Number(r2In.value);
      const Req = mode === 'series' ? R1 + R2 : (R1 * R2) / (R1 + R2);
      const I = V / Req;
      const P = V * I;
      const I1 = mode === 'series' ? I : V / R1;
      const I2 = mode === 'series' ? I : V / R2;

      el.querySelector('#ck-v-val').textContent = `${V} V`;
      el.querySelector('#ck-r1-val').textContent = `${R1} Ω`;
      el.querySelector('#ck-r2-val').textContent = `${R2} Ω`;
      el.querySelector('#ck-req').textContent = `${Req.toFixed(2)} Ω`;
      el.querySelector('#ck-i').textContent = `${I.toFixed(2)} A`;
      el.querySelector('#ck-p').textContent = `${P.toFixed(1)} W`;
      el.querySelector('#ck-i1').textContent = `${I1.toFixed(2)} A`;

      const glow = Math.min(1, P / 60);
      const svg = el.querySelector('#ck-svg');

      if (mode === 'series') {
        svg.innerHTML = `
          <rect x="45" y="38" width="230" height="108" rx="8" fill="none" stroke="var(--text-secondary)" stroke-width="3" />
          <rect x="26" y="72" width="38" height="40" rx="6" fill="var(--earth-soft)" stroke="var(--earth)" stroke-width="2" />
          <text x="45" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">${V}V</text>

          <circle cx="122" cy="38" r="${14 + glow * 8}" fill="rgba(250,204,21,${0.18 + glow * 0.45})" />
          <rect x="102" y="25" width="44" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--physical)" stroke-width="2.5" />
          <text x="124" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">R₁ ${R1}Ω</text>

          <circle cx="204" cy="38" r="${14 + glow * 8}" fill="rgba(250,204,21,${0.18 + glow * 0.45})" />
          <rect x="184" y="25" width="44" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--physical)" stroke-width="2.5" />
          <text x="206" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">R₂ ${R2}Ω</text>

          <text x="160" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)">Single Loop • I = ${I.toFixed(2)} A everywhere</text>
        `;
        el.querySelector('#ck-insight').innerHTML = `<strong>Series Rule:</strong> Resistances ADD (${R1} + ${R2} = ${Req.toFixed(1)} Ω). Now switch to <strong>Parallel</strong> with the exact same resistors and watch total resistance plunge and brightness surge!`;
      } else {
        svg.innerHTML = `
          <line x1="45" y1="36" x2="255" y2="36" stroke="var(--text-secondary)" stroke-width="3" />
          <line x1="45" y1="146" x2="255" y2="146" stroke="var(--text-secondary)" stroke-width="3" />
          <line x1="45" y1="36" x2="45" y2="146" stroke="var(--text-secondary)" stroke-width="3" />
          <line x1="150" y1="36" x2="150" y2="146" stroke="var(--text-secondary)" stroke-width="3" />
          <line x1="255" y1="36" x2="255" y2="146" stroke="var(--text-secondary)" stroke-width="3" />

          <rect x="24" y="71" width="42" height="40" rx="6" fill="var(--earth-soft)" stroke="var(--earth)" stroke-width="2" />
          <text x="45" y="95" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">${V}V</text>

          <circle cx="150" cy="91" r="${16 + glow * 10}" fill="rgba(250,204,21,${0.25 + glow * 0.45})" />
          <rect x="122" y="76" width="56" height="30" rx="6" fill="var(--bg-elevated)" stroke="var(--physical)" stroke-width="2.5" />
          <text x="150" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">R₁ ${R1}Ω</text>

          <circle cx="255" cy="91" r="${16 + glow * 10}" fill="rgba(250,204,21,${0.25 + glow * 0.45})" />
          <rect x="227" y="76" width="56" height="30" rx="6" fill="var(--bg-elevated)" stroke="var(--physical)" stroke-width="2.5" />
          <text x="255" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">R₂ ${R2}Ω</text>

          <text x="160" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">Branch Currents: I₁ = ${I1.toFixed(2)}A, I₂ = ${I2.toFixed(2)}A (Sum = ${I.toFixed(2)}A)</text>
        `;
        el.querySelector('#ck-insight').innerHTML = `<strong>Parallel Rule:</strong> Notice R_total (${Req.toFixed(2)} Ω) is SMALLER than both ${R1} Ω and ${R2} Ω! Both branches get the full ${V} V battery voltage.`;
      }
    }

    [vIn, r1In, r2In].forEach(inp => inp.addEventListener('input', update));
    update();
  }

  /* ---------- 3. WAVE EQUATION VISUALIZER ---------- */
  function mountWaveLab(el) {
    el.innerHTML = `
      <div class="lab-container">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interactive Wave Lab</span>
            <h3 style="margin-top:0.35rem;">Wave Speed, Frequency &amp; Wavelength (v = f · λ)</h3>
          </div>
          <span class="mono small muted">Fixed medium speed v = 24 m/s</span>
        </div>
        <div class="lab-grid">
          <div class="lab-controls">
            <div class="slider-group">
              <label><span>Frequency (f)</span><span class="mono" id="wv-f-val">4 Hz</span></label>
              <input type="range" id="wv-f" min="1" max="12" value="4" step="1" />
            </div>
            <div class="slider-group">
              <label><span>Amplitude (Energy / Loudness)</span><span class="mono" id="wv-a-val">35 units</span></label>
              <input type="range" id="wv-a" min="10" max="55" value="35" step="5" />
            </div>
            <div class="lab-readout-grid">
              <div class="lab-metric"><span class="lab-metric-lbl">Wavelength (λ = v/f)</span><span class="lab-metric-val" id="wv-lam">6.00 m</span></div>
              <div class="lab-metric"><span class="lab-metric-lbl">Period (T = 1/f)</span><span class="lab-metric-val" id="wv-t">0.25 s</span></div>
              <div class="lab-metric"><span class="lab-metric-lbl">Wave Speed (v)</span><span class="lab-metric-val">24 m/s</span></div>
              <div class="lab-metric"><span class="lab-metric-lbl">Relative Energy (∝ A²)</span><span class="lab-metric-val" id="wv-e">1.0×</span></div>
            </div>
          </div>
          <div class="lab-visual">
            <svg viewBox="0 0 320 165" width="100%" height="165" id="wv-svg" aria-label="Transverse wave visualization"></svg>
          </div>
        </div>
        <div class="lab-insight" id="wv-insight"></div>
      </div>
    `;

    const fIn = el.querySelector('#wv-f');
    const aIn = el.querySelector('#wv-a');

    function update() {
      const f = Number(fIn.value);
      const a = Number(aIn.value);
      const v = 24;
      const lam = v / f;
      const T = 1 / f;
      const relE = Math.pow(a / 35, 2);

      el.querySelector('#wv-f-val').textContent = `${f} Hz`;
      el.querySelector('#wv-a-val').textContent = `${a} units`;
      el.querySelector('#wv-lam').textContent = `${lam.toFixed(2)} m`;
      el.querySelector('#wv-t').textContent = `${T.toFixed(2)} s`;
      el.querySelector('#wv-e').textContent = `${relE.toFixed(2)}×`;

      let pts = [];
      for (let x = 15; x <= 305; x += 2) {
        const t = (x - 15) / 290;
        const y = 82 - Math.sin(t * f * Math.PI * 2) * a;
        pts.push(`${x},${y.toFixed(1)}`);
      }

      const oneWavePx = 290 / f;
      el.querySelector('#wv-svg').innerHTML = `
        <line x1="15" y1="82" x2="305" y2="82" stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1.5" />
        <polyline points="${pts.join(' ')}" fill="none" stroke="var(--physical)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
        ${oneWavePx >= 36 ? `
          <line x1="${15 + oneWavePx * 0.25}" y1="16" x2="${15 + oneWavePx * 1.25}" y2="16" stroke="#d97706" stroke-width="2" />
          <text x="${15 + oneWavePx * 0.75}" y="12" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">λ = ${lam.toFixed(1)} m</text>
        ` : ''}
        <text x="160" y="156" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-muted)">${f} complete waves • Changing amplitude NEVER changes wavelength!</text>
      `;

      el.querySelector('#wv-insight').innerHTML = `<strong>Inverse Relationship:</strong> Raising frequency to <strong>${f} Hz</strong> squeezes wavelength down to <strong>${lam.toFixed(2)} m</strong> so f × λ always stays ${v} m/s. Notice amplitude controls wave height (energy) independently of frequency!`;
    }

    [fIn, aIn].forEach(inp => inp.addEventListener('input', update));
    update();
  }

  /* ---------- 4. BOHR ATOM & ION BUILDER LAB ---------- */
  function mountAtomLab(el) {
    let eOffset = 0;
    let nOffset = 0;
    el.innerHTML = `
      <div class="lab-container">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interactive Chemistry Lab</span>
            <h3 style="margin-top:0.35rem;">Bohr Atom, Isotope &amp; Ion Builder (Z = 1–18)</h3>
          </div>
          <span class="mono small muted">Shells fill: 2, 8, 8</span>
        </div>
        <div class="lab-grid">
          <div class="lab-controls">
            <div class="slider-group">
              <label><span>Protons (Atomic # Z)</span><span class="mono" id="at-z-val">6 (Carbon)</span></label>
              <input type="range" id="at-z" min="1" max="18" value="6" step="1" />
            </div>
            <div class="allele-btn-row">
              <button type="button" class="btn btn-sm btn-secondary" id="at-e-minus">−1 e⁻ (Cation +)</button>
              <button type="button" class="btn btn-sm btn-secondary" id="at-e-reset">Neutral</button>
              <button type="button" class="btn btn-sm btn-secondary" id="at-e-plus">+1 e⁻ (Anion −)</button>
              <button type="button" class="btn btn-sm btn-ghost" id="at-n-plus">+1 Neutron (Isotope)</button>
            </div>
            <div class="lab-readout-grid">
              <div class="lab-metric"><span class="lab-metric-lbl">Element &amp; Family</span><span class="lab-metric-val" id="at-fam" style="font-size:0.86rem;">Carbon</span></div>
              <div class="lab-metric"><span class="lab-metric-lbl">Mass Number</span><span class="lab-metric-val" id="at-mass">12</span></div>
              <div class="lab-metric"><span class="lab-metric-lbl">Valence e⁻</span><span class="lab-metric-val" id="at-val">4</span></div>
              <div class="lab-metric"><span class="lab-metric-lbl">Net Charge</span><span class="lab-metric-val" id="at-chg">0 (Neutral)</span></div>
            </div>
          </div>
          <div class="lab-visual">
            <svg viewBox="0 0 220 205" width="220" height="205" id="at-svg" aria-label="Bohr atom model"></svg>
          </div>
        </div>
        <div class="lab-insight" id="at-insight"></div>
      </div>
    `;

    const zIn = el.querySelector('#at-z');
    zIn.addEventListener('input', () => { eOffset = 0; nOffset = 0; update(); });
    el.querySelector('#at-e-minus').addEventListener('click', () => { eOffset = Math.max(-3, eOffset - 1); update(); });
    el.querySelector('#at-e-plus').addEventListener('click', () => { eOffset = Math.min(3, eOffset + 1); update(); });
    el.querySelector('#at-e-reset').addEventListener('click', () => { eOffset = 0; nOffset = 0; update(); });
    el.querySelector('#at-n-plus').addEventListener('click', () => { nOffset = (nOffset + 1) % 3; update(); });

    function update() {
      const z = Number(zIn.value);
      const elem = ELEMENTS_18[z];
      const electrons = Math.max(0, Math.min(18, z + eOffset));
      const neutrons = (elem.mass - z) + nOffset;
      const massNum = z + neutrons;
      const charge = z - electrons;

      const s1 = Math.min(2, electrons);
      const s2 = Math.min(8, Math.max(0, electrons - 2));
      const s3 = Math.max(0, electrons - 10);
      const valence = s3 > 0 ? s3 : (s2 > 0 ? s2 : s1);

      const chgLabel = charge === 0 ? '0 (Neutral)' : (charge > 0 ? `+${charge} Cation` : `${charge} Anion`);
      el.querySelector('#at-z-val').textContent = `${z} (${elem.name})`;
      el.querySelector('#at-fam').textContent = `${elem.sym} • ${elem.family}`;
      el.querySelector('#at-mass').textContent = `${massNum} (${z}p + ${neutrons}n)`;
      el.querySelector('#at-val').textContent = `${valence}`;
      el.querySelector('#at-chg').textContent = chgLabel;

      const rings = [
        { r: 36, count: s1 },
        { r: 62, count: s2 },
        { r: 88, count: s3 }
      ];
      let dots = '';
      rings.forEach(ring => {
        if (ring.count > 0) {
          dots += `<circle cx="110" cy="102" r="${ring.r}" fill="none" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="3 3" />`;
          for (let i = 0; i < ring.count; i++) {
            const ang = (i / ring.count) * Math.PI * 2 - Math.PI / 2;
            const cx = 110 + Math.cos(ang) * ring.r;
            const cy = 102 + Math.sin(ang) * ring.r;
            dots += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" fill="var(--physical)" stroke="#fff" stroke-width="1.2" />`;
          }
        }
      });

      const supChg = charge === 0 ? '' : (charge > 0 ? `${charge === 1 ? '' : charge}+` : `${charge === -1 ? '' : Math.abs(charge)}−`);
      el.querySelector('#at-svg').innerHTML = `
        ${dots}
        <circle cx="110" cy="102" r="20" fill="var(--earth-soft)" stroke="var(--earth)" stroke-width="2.5" />
        <text x="110" y="106" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">${elem.sym}${supChg}</text>
      `;

      const octetFull = (electrons === 2 || electrons === 10 || electrons === 18);
      el.querySelector('#at-insight').innerHTML = octetFull
        ? `<strong>Full Valence Shell!</strong> With ${electrons} electrons (${s1}${s2 ? ',' + s2 : ''}${s3 ? ',' + s3 : ''}), this ${charge === 0 ? 'noble gas atom' : 'ion'} has a super-stable noble-gas electron configuration!`
        : `<strong>${elem.name}-${massNum}:</strong> Changing neutrons creates an <em>isotope</em>; changing electrons creates an <em>ion</em>. Only changing protons (Z = ${z}) changes the element!`;
    }

    update();
  }

  /* ---------- 5. pH SCALE LOGARITHMIC EXPLORER ---------- */
  function mountPhLab(el) {
    el.innerHTML = `
      <div class="lab-container">
        <div class="lab-header">
          <div>
            <span class="lab-badge">Interactive Chemistry Lab</span>
            <h3 style="margin-top:0.35rem;">pH Scale &amp; 10× Logarithmic Strength Explorer</h3>
          </div>
          <span class="mono small muted">Every 1 pH unit = 10× [H⁺]</span>
        </div>
        <div class="slider-group">
          <label><span>Selected pH Value</span><span class="mono" id="ph-val">pH 7 (Neutral)</span></label>
          <input type="range" id="ph-slider" min="0" max="14" value="7" step="1" />
        </div>
        <div class="ph-bar">
          <div class="ph-marker" id="ph-marker" style="left:50%"></div>
        </div>
        <div class="lab-readout-grid" style="grid-template-columns: repeat(3, 1fr); margin-top: 0.75rem;">
          <div class="lab-metric"><span class="lab-metric-lbl">Common Example</span><span class="lab-metric-val" id="ph-ex" style="font-size:0.9rem;">Pure Water</span></div>
          <div class="lab-metric"><span class="lab-metric-lbl">Litmus Paper</span><span class="lab-metric-val" id="ph-lit" style="font-size:0.9rem;">No Change</span></div>
          <div class="lab-metric"><span class="lab-metric-lbl">[H⁺] vs. Water (pH 7)</span><span class="lab-metric-val" id="ph-rel" style="font-size:0.9rem;">1× (Equal)</span></div>
        </div>
        <div class="lab-insight" id="ph-insight"></div>
      </div>
    `;

    const sl = el.querySelector('#ph-slider');
    function update() {
      const ph = Number(sl.value);
      const info = PH_EXAMPLES[ph];
      el.querySelector('#ph-val').textContent = `pH ${ph} (${info.type})`;
      el.querySelector('#ph-marker').style.left = `${(ph / 14) * 100}%`;
      el.querySelector('#ph-ex').textContent = info.label;
      el.querySelector('#ph-lit').textContent = ph < 7 ? 'Blue → Red (Acid)' : (ph > 7 ? 'Red → Blue (Base)' : 'No Change (Neutral)');

      const diff = 7 - ph;
      let relTxt = '1× (Neutral)';
      if (diff > 0) relTxt = `${Math.pow(10, diff).toLocaleString()}× more H⁺`;
      if (diff < 0) relTxt = `${Math.pow(10, -diff).toLocaleString()}× more OH⁻`;
      el.querySelector('#ph-rel').textContent = relTxt;

      el.querySelector('#ph-insight').innerHTML = ph === 7
        ? `<strong>Neutral Point (pH 7):</strong> Concentrations of H⁺ and OH⁻ ions are equal. Drag left to test acids (sour, H⁺ donors) or right to test bases (slippery, OH⁻ donors).`
        : `<strong>Logarithmic Math Check:</strong> pH ${ph} is ${Math.abs(diff)} unit(s) away from neutral pH 7, meaning a <strong>10<sup>${Math.abs(diff)}</sup> = ${Math.pow(10, Math.abs(diff)).toLocaleString()}×</strong> difference in hydrogen ion concentration!`;
    }

    sl.addEventListener('input', update);
    update();
  }

  /* ---------- 6. PUNNETT SQUARE GENETICS LAB ---------- */
  function mountPunnettLab(el) {
    let p1 = 'Tt';
    let p2 = 'Tt';
    let mode = 'complete'; // complete | incomplete

    el.innerHTML = `
      <div class="lab-container">
        <div class="lab-header">
          <div>
            <span class="lab-badge" style="background:var(--biology);">Interactive Biology Lab</span>
            <h3 style="margin-top:0.35rem;">Punnett Square &amp; Inheritance Simulator</h3>
          </div>
          <div class="segmented-control">
            <button type="button" class="seg-btn active" data-pmode="complete">Complete Dominance</button>
            <button type="button" class="seg-btn" data-pmode="incomplete">Incomplete (Snapdragons)</button>
          </div>
        </div>
        <div class="lab-grid">
          <div class="lab-controls">
            <div>
              <div class="small" style="font-weight:600; margin-bottom:0.35rem;">Parent 1 Genotype</div>
              <div class="allele-btn-row" id="p1-btns">
                ${['TT', 'Tt', 'tt'].map(g => `<button type="button" class="chip-btn ${g === p1 ? 'active-chip' : ''}" data-p1="${g}">${g}</button>`).join('')}
              </div>
            </div>
            <div>
              <div class="small" style="font-weight:600; margin-bottom:0.35rem;">Parent 2 Genotype</div>
              <div class="allele-btn-row" id="p2-btns">
                ${['TT', 'Tt', 'tt'].map(g => `<button type="button" class="chip-btn ${g === p2 ? 'active-chip' : ''}" data-p2="${g}">${g}</button>`).join('')}
              </div>
            </div>
            <div class="lab-readout-grid">
              <div class="lab-metric"><span class="lab-metric-lbl">Genotype Ratios</span><span class="lab-metric-val" id="pn-geno" style="font-size:0.86rem;"></span></div>
              <div class="lab-metric"><span class="lab-metric-lbl">Phenotype Ratios</span><span class="lab-metric-val" id="pn-pheno" style="font-size:0.86rem;"></span></div>
            </div>
          </div>
          <div class="lab-visual" id="pn-grid-wrap"></div>
        </div>
        <div class="lab-insight" id="pn-insight"></div>
      </div>
    `;

    function normPair(a, b) {
      return a === b ? a + b : (a === 'T' ? 'Tt' : 'Tt');
    }

    function update() {
      el.querySelectorAll('[data-p1]').forEach(b => {
        const active = b.dataset.p1 === p1;
        b.style.background = active ? 'var(--biology)' : '';
        b.style.color = active ? '#fff' : '';
        b.style.borderColor = active ? 'var(--biology)' : '';
      });
      el.querySelectorAll('[data-p2]').forEach(b => {
        const active = b.dataset.p2 === p2;
        b.style.background = active ? 'var(--biology)' : '';
        b.style.color = active ? '#fff' : '';
        b.style.borderColor = active ? 'var(--biology)' : '';
      });

      const a1 = [p1[0], p1[1]];
      const a2 = [p2[0], p2[1]];
      const cells = [
        normPair(a1[0], a2[0]),
        normPair(a1[0], a2[1]),
        normPair(a1[1], a2[0]),
        normPair(a1[1], a2[1])
      ];

      const counts = { TT: 0, Tt: 0, tt: 0 };
      cells.forEach(c => counts[c]++);

      const labelOf = (g) => {
        if (mode === 'complete') return g === 'tt' ? 'Short' : 'Tall';
        return g === 'TT' ? 'Red' : (g === 'Tt' ? 'Pink' : 'White');
      };

      const cellClass = (g) => {
        if (mode === 'complete') return g === 'tt' ? 'punnett-cell-rec' : 'punnett-cell-dom';
        return g === 'TT' ? 'punnett-cell-dom' : (g === 'Tt' ? 'punnett-cell-rec' : '');
      };

      el.querySelector('#pn-grid-wrap').innerHTML = `
        <table class="punnett-table">
          <tr><th>×</th><th>${a2[0]}</th><th>${a2[1]}</th></tr>
          <tr>
            <th>${a1[0]}</th>
            <td class="${cellClass(cells[0])}">${cells[0]}<div style="font-size:0.65rem;font-family:var(--font-sans);">${labelOf(cells[0])}</div></td>
            <td class="${cellClass(cells[1])}">${cells[1]}<div style="font-size:0.65rem;font-family:var(--font-sans);">${labelOf(cells[1])}</div></td>
          </tr>
          <tr>
            <th>${a1[1]}</th>
            <td class="${cellClass(cells[2])}">${cells[2]}<div style="font-size:0.65rem;font-family:var(--font-sans);">${labelOf(cells[2])}</div></td>
            <td class="${cellClass(cells[3])}">${cells[3]}<div style="font-size:0.65rem;font-family:var(--font-sans);">${labelOf(cells[3])}</div></td>
          </tr>
        </table>
      `;

      const genoParts = [];
      if (counts.TT) genoParts.push(`${counts.TT * 25}% TT`);
      if (counts.Tt) genoParts.push(`${counts.Tt * 25}% Tt`);
      if (counts.tt) genoParts.push(`${counts.tt * 25}% tt`);
      el.querySelector('#pn-geno').textContent = genoParts.join(' • ');

      if (mode === 'complete') {
        const dom = (counts.TT + counts.Tt) * 25;
        const rec = counts.tt * 25;
        el.querySelector('#pn-pheno').textContent = `${dom}% Tall • ${rec}% Short`;
        el.querySelector('#pn-insight').innerHTML = `<strong>Complete Dominance (${p1} × ${p2}):</strong> Any offspring with at least one capital <strong>T</strong> shows the dominant Tall trait. Recessive Short requires homozygous <strong>tt</strong> (${rec}% chance).`;
      } else {
        el.querySelector('#pn-pheno').textContent = `${counts.TT * 25}% Red • ${counts.Tt * 25}% Pink • ${counts.tt * 25}% White`;
        el.querySelector('#pn-insight').innerHTML = `<strong>Incomplete Dominance (${p1} × ${p2}):</strong> Heterozygotes (Tt) blend both alleles to show <strong>Pink</strong>! Notice how phenotype ratio matches genotype ratio (1:2:1 for Tt × Tt).`;
      }
    }

    el.querySelectorAll('[data-p1]').forEach(b => b.addEventListener('click', () => { p1 = b.dataset.p1; update(); }));
    el.querySelectorAll('[data-p2]').forEach(b => b.addEventListener('click', () => { p2 = b.dataset.p2; update(); }));
    el.querySelectorAll('[data-pmode]').forEach(b => b.addEventListener('click', () => {
      mode = b.dataset.pmode;
      el.querySelectorAll('[data-pmode]').forEach(x => x.classList.toggle('active', x === b));
      update();
    }));

    update();
  }

  return { renderLab };
})();

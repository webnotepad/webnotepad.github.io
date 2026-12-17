/**
 * WebNotePad — sidebar.js
 * Centered "spider-web" toolkit with collision avoidance.
 * ...
 */

(function () {
  'use strict';

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    // ── 1. Categories ──────────────────────────────────────────
    const categories = [
      // ... (unchanged categories) ...
    ];

    // ── GAMES (includes 16-0 College Football) ──────────────────
    const GAMES = [
      // ... (unchanged games) ...
    ];

    // ── NEW YEAR WIDGET ────────────────────────────────────────
    const NEW_YEAR = {
      name: "New Year Wish",
      desc: "Countdown to New Year",
      url: "/new-year-wish",
      emoji: "🎉"
    };

    // ── 2. CSS ────────────────────────────────────────────────
    const cssStyles = `
      /* ... existing styles ... */

      /* ── New Year animated icon + timer ───────────────────── */
      .tools-newyear-cluster {
        position: relative;
        aspect-ratio: 1 / 1;
        width: 100%;
        max-width: 420px;
        margin: 0 auto;
        opacity: 0;
        transform: scale(0.85);
        transition: opacity 0.4s ease, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        will-change: transform, opacity;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tools-radial-stage.open .tools-newyear-cluster {
        opacity: 1;
        transform: scale(1);
      }

      .tools-newyear-link {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        text-decoration: none;
        cursor: pointer;
        width: 100%;
        height: 100%;
        border-radius: 24px;
        transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .tools-newyear-link:hover {
        transform: scale(1.04);
      }

      .tools-newyear-icon-wrap {
        position: relative;
        width: 150px;
        height: 150px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .tools-newyear-glow {
        position: absolute;
        inset: -20px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(250, 204, 21, 0.35) 0%, rgba(250, 204, 21, 0) 70%);
        animation: newYearGlowPulse 2.4s ease-in-out infinite;
        pointer-events: none;
      }
      @keyframes newYearGlowPulse {
        0%, 100% { transform: scale(1); opacity: 0.6; }
        50%      { transform: scale(1.15); opacity: 1; }
      }

      .tools-newyear-emoji {
        font-size: 96px;
        line-height: 1;
        display: block;
        animation: newYearBounce 1.8s ease-in-out infinite;
        transform-origin: center bottom;
        filter: drop-shadow(0 6px 14px rgba(250, 204, 21, 0.45));
        pointer-events: none;
        user-select: none;
      }
      @keyframes newYearBounce {
        0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
        25%      { transform: translateY(-8px) rotate(-6deg) scale(1.05); }
        50%      { transform: translateY(0) rotate(0deg) scale(1); }
        75%      { transform: translateY(-6px) rotate(6deg) scale(1.04); }
      }

      /* Small timer pill over the icon */
      .tools-newyear-timer {
        position: absolute;
        top: 6px;
        right: 6px;
        background: var(--ink, #1a1a2e);
        color: var(--paper, #faf8f4);
        font-family: var(--font-mono, monospace);
        font-size: 0.62rem;
        font-weight: 700;
        letter-spacing: 0.02em;
        padding: 3px 7px;
        border-radius: 100px;
        box-shadow: 0 2px 8px rgba(26, 26, 46, 0.25);
        border: 1px solid var(--paper-edge, #e8e2d6);
        line-height: 1.2;
        white-space: nowrap;
        z-index: 3;
        pointer-events: none;
        animation: newYearTimerPulse 1.2s ease-in-out infinite;
      }
      body.dark .tools-newyear-timer {
        background: var(--accent, #c4562a);
        color: #fff;
        border-color: var(--accent-light, #e8714a);
      }
      @keyframes newYearTimerPulse {
        0%, 100% { transform: scale(1); }
        50%      { transform: scale(1.08); }
      }

      .tools-newyear-label {
        font-family: var(--font-display, 'Playfair Display', Georgia, serif);
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--ink, #1a1a2e);
        text-align: center;
        padding: 4px 12px;
        border-radius: 100px;
        background: var(--paper, #faf8f4);
        border: 1px solid var(--paper-edge, #e8e2d6);
        box-shadow: 0 2px 8px rgba(26, 26, 46, 0.08);
        transition: color 0.2s, border-color 0.2s, background 0.2s;
      }
      body.dark .tools-newyear-label {
        background: var(--paper-warm, #1c1c22);
        border-color: var(--paper-edge, #2a2a34);
        color: var(--ink, #e8e4dc);
      }
      .tools-newyear-link:hover .tools-newyear-label {
        color: var(--accent, #c4562a);
        border-color: var(--accent, #c4562a);
        background: var(--accent-pale, #fce9e3);
      }
      body.dark .tools-newyear-link:hover .tools-newyear-label {
        color: var(--accent-light, #e8714a);
        border-color: var(--accent-light, #e8714a);
        background: var(--paper, #141418);
      }

      @media (prefers-reduced-motion: reduce) {
        .tools-newyear-emoji,
        .tools-newyear-glow,
        .tools-newyear-timer { animation: none !important; }
      }

      @media (max-width: 900px) {
        .tools-newyear-icon-wrap { width: 130px; height: 130px; }
        .tools-newyear-emoji { font-size: 80px; }
        .tools-newyear-timer { font-size: 0.56rem; }
        .tools-newyear-label { font-size: 0.64rem; }
      }
      @media (max-width: 640px) {
        .tools-newyear-icon-wrap { width: 110px; height: 110px; }
        .tools-newyear-emoji { font-size: 68px; }
        .tools-newyear-timer { font-size: 0.5rem; padding: 2px 6px; }
        .tools-newyear-label { font-size: 0.58rem; }
      }
    `;

    const styleEl = document.createElement('style');
    styleEl.id = 'tools-sidebar-styles';
    styleEl.textContent = cssStyles;
    document.head.appendChild(styleEl);

    // ── 3. Root container ────────────────────────────────────
    let root = document.getElementById('tools-sidebar-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'tools-sidebar-root';
      document.body.appendChild(root);
    }

    const triggerEmoji = "🧰";
    root.innerHTML = `
      <div class="tools-radial-blur" id="toolsRadialBlur"></div>
      <div class="tools-floating-trigger" id="toolsSidebarTrigger" title="Explore Toolkit" aria-label="Open toolkit" aria-expanded="false" role="button" tabindex="0"><span class="trigger-emoji" aria-hidden="true">${triggerEmoji}</span></div>
      <div class="tools-radial-stage" id="toolsRadialStage" role="dialog" aria-label="WebNotepad Toolkit">
        <div class="tools-web-grid" id="toolsWebGrid"></div>
      </div>
    `;

    const trigger = document.getElementById('toolsSidebarTrigger');
    const blur = document.getElementById('toolsRadialBlur');
    const stage = document.getElementById('toolsRadialStage');
    const grid = document.getElementById('toolsWebGrid');

    // ── 4. Build clusters ─────────────────────────────────────
    const clusters = [];

    // Irregular angle/radius generator — hand-tuned so no pattern emerges.
    function makeWebLayout(count) {
      const angleSets = {
        2: [18, 205],
        3: [-22, 118, 248],
        4: [12, 98, 195, 288],
        5: [-12, 68, 152, 224, 312],
        6: [8, 72, 138, 204, 268, 332],
        7: [-15, 52, 112, 172, 232, 292, 342],
        8: [6, 54, 102, 150, 200, 250, 300, 344],
        9: [-18, 36, 84, 130, 176, 224, 272, 318, 350],
        10: [4, 44, 88, 130, 174, 216, 258, 300, 338, 358],
        11: [-10, 28, 68, 106, 144, 182, 220, 258, 296, 332, 356],
        12: [2, 32, 62, 92, 122, 152, 182, 212, 242, 272, 302, 332]
      };
      const radiusFactors = [1.00, 0.82, 1.12, 0.88, 1.05, 0.78, 1.10, 0.90, 1.02, 0.85, 1.08, 0.95];
      const angles = angleSets[count] || angleSets[8];
      return angles.map((a, i) => ({
        angle: a,
        factor: radiusFactors[i % radiusFactors.length]
      }));
    }

    function buildCluster(shortName, tools, isGames) {
      const clusterEl = document.createElement('div');
      clusterEl.className = 'tools-web-cluster' + (isGames ? ' is-games' : '');

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'tools-web-lines');
      svg.setAttribute('viewBox', '0 0 100 100');
      svg.setAttribute('preserveAspectRatio', 'none');
      clusterEl.appendChild(svg);

      const hub = document.createElement('div');
      hub.className = 'tools-web-hub';
      hub.innerHTML = `
        <span class="tools-web-hub-label">${shortName}</span>
        <span class="tools-web-hub-count">${tools.length}</span>
      `;
      clusterEl.appendChild(hub);

      const apps = [];
      const layout = makeWebLayout(tools.length);
      tools.forEach((tool, i) => {
        const a = document.createElement('a');
        a.href = tool.url;
        a.className = 'tools-web-app' + (tool.isAllGames ? ' is-all-games' : '');
        a.setAttribute('aria-label', `${tool.name}: ${tool.desc}`);
        a.style.transitionDelay = `${i * 0.04}s`;
        const icon = tool.svg ? tool.svg : tool.emoji;
        a.innerHTML = `
          <span class="tools-web-app-icon">${icon}</span>
          <span class="tools-web-app-label">${tool.name}</span>
        `;
        clusterEl.appendChild(a);
        apps.push({ el: a, tool, layout: layout[i] });
      });

      return { el: clusterEl, svg, apps, toolCount: tools.length };
    }

    // ── NEW: Build the animated New Year icon cluster ──────────
    function buildNewYearCluster() {
      const clusterEl = document.createElement('div');
      clusterEl.className = 'tools-newyear-cluster';

      const link = document.createElement('a');
      link.href = NEW_YEAR.url;
      link.className = 'tools-newyear-link';
      link.setAttribute('aria-label', `${NEW_YEAR.name}: ${NEW_YEAR.desc}`);
      link.title = NEW_YEAR.desc;

      const iconWrap = document.createElement('div');
      iconWrap.className = 'tools-newyear-icon-wrap';
      iconWrap.innerHTML = `
        <span class="tools-newyear-glow" aria-hidden="true"></span>
        <span class="tools-newyear-emoji" aria-hidden="true">${NEW_YEAR.emoji}</span>
        <span class="tools-newyear-timer" id="toolsNewYearTimer" aria-hidden="true">--d</span>
      `;

      const label = document.createElement('span');
      label.className = 'tools-newyear-label';
      label.textContent = NEW_YEAR.name;

      link.appendChild(iconWrap);
      link.appendChild(label);
      clusterEl.appendChild(link);

      return clusterEl;
    }

    categories.forEach((cat) => {
      const c = buildCluster(cat.shortName, cat.tools, false);
      grid.appendChild(c.el);
      clusters.push(c);
    });

    // ── NEW: New Year cluster goes RIGHT BEFORE Games ──────────
    const newYearCluster = buildNewYearCluster();
    grid.appendChild(newYearCluster);

    const gamesCluster = buildCluster('Games', GAMES, true);
    grid.appendChild(gamesCluster.el);
    clusters.push(gamesCluster);

    // ── NEW: Live countdown timer for New Year icon ────────────
    function updateNewYearTimer() {
      const timerEl = document.getElementById('toolsNewYearTimer');
      if (!timerEl) return;

      const now = new Date();
      const nextYear = now.getFullYear() + 1;
      const target = new Date(nextYear, 0, 1, 0, 0, 0); // Jan 1, next year
      const diff = target - now;

      if (diff <= 0) {
        timerEl.textContent = '🎊';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

      // Compact: show days if > 0, else hours
      if (days > 0) {
        timerEl.textContent = `${days}d`;
      } else {
        timerEl.textContent = `${hours}h`;
      }
    }

    updateNewYearTimer();
    // Refresh every minute (accurate enough for a countdown badge)
    setInterval(updateNewYearTimer, 60000);

    // ── 5. Layout with collision avoidance ───────────────────
    const APP_W = 62;
    const APP_H = 72;
    const COLLISION_PAD = 6;

    function rectsOverlap(a, b, pad) {
      return !(
        a.right + pad < b.left ||
        a.left - pad > b.right ||
        a.bottom + pad < b.top ||
        a.top - pad > b.bottom
      );
    }

    function layoutCluster(cluster) {
      const { el, svg, apps } = cluster;
      const size = el.clientWidth;
      if (!size) return;

      const half = size / 2;
      const maxOffsetX = half - APP_W / 2 - 4;
      const maxOffsetY = half - APP_H / 2 - 4;

      const count = apps.length;
      let baseR;
      if (count <= 3) baseR = Math.min(size * 0.26, maxOffsetX);
      else if (count <= 5) baseR = Math.min(size * 0.30, maxOffsetX);
      else if (count <= 8) baseR = Math.min(size * 0.34, maxOffsetX);
      else baseR = Math.min(size * 0.38, maxOffsetX);

      const positions = apps.map((app) => {
        const angleRad = (app.layout.angle * Math.PI) / 180;
        const r = baseR * app.layout.factor;
        return {
          x: Math.cos(angleRad) * r,
          y: Math.sin(angleRad) * r,
          angleRad,
          r,
          factor: app.layout.factor
        };
      });

      function buildRect(pos) {
        return {
          left:   pos.x - APP_W / 2,
          right:  pos.x + APP_W / 2,
          top:    pos.y - APP_H / 2,
          bottom: pos.y + APP_H / 2
        };
      }

      const MAX_PASSES = 20;
      const PUSH_STEP = 6;

      for (let pass = 0; pass < MAX_PASSES; pass++) {
        let moved = false;

        for (let i = 0; i < positions.length; i++) {
          for (let j = i + 1; j < positions.length; j++) {
            const ri = buildRect(positions[i]);
            const rj = buildRect(positions[j]);
            if (rectsOverlap(ri, rj, COLLISION_PAD)) {
              const pi = positions[i];
              const pj = positions[j];
              const pushI = pi.r >= pj.r ? pi : pj;
              const pushSign = (pi.r >= pj.r) ? i : j;
              pushI.r += PUSH_STEP;
              pushI.x = Math.cos(pushI.angleRad) * pushI.r;
              pushI.y = Math.sin(pushI.angleRad) * pushI.r;
              moved = true;

              const maxR = Math.hypot(maxOffsetX, maxOffsetY);
              if (pushI.r > maxR) {
                const other = (pushSign === i) ? pj : pi;
                other.r += PUSH_STEP;
                other.x = Math.cos(other.angleRad) * other.r;
                other.y = Math.sin(other.angleRad) * other.r;
              }
            }
          }
        }

        if (!moved) break;
      }

      positions.forEach((pos) => {
        if (pos.x >  maxOffsetX) pos.x =  maxOffsetX;
        if (pos.x < -maxOffsetX) pos.x = -maxOffsetX;
        if (pos.y >  maxOffsetY) pos.y =  maxOffsetY;
        if (pos.y < -maxOffsetY) pos.y = -maxOffsetY;
      });

      while (svg.firstChild) svg.removeChild(svg.firstChild);
      const vbScale = 100 / size;

      apps.forEach((app, i) => {
        const pos = positions[i];

        app.el.style.setProperty('--web-x', `${pos.x.toFixed(2)}px`);
        app.el.style.setProperty('--web-y', `${pos.y.toFixed(2)}px`);

        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', '50');
        line.setAttribute('y1', '50');
        line.setAttribute('x2', (50 + pos.x * vbScale).toFixed(2));
        line.setAttribute('y2', (50 + pos.y * vbScale).toFixed(2));
        line.style.animationDelay = `${0.05 + i * 0.04}s`;
        svg.appendChild(line);
      });
    }

    function layoutAll() {
      clusters.forEach(layoutCluster);
    }

    requestAnimationFrame(() => requestAnimationFrame(layoutAll));

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layoutAll, 150);
    });

    // ── 6. Open / close ──────────────────────────────────────
    let isOpen = false;

    function openStage() {
      if (isOpen) return;
      isOpen = true;
      stage.classList.add('open');
      blur.classList.add('active');
      trigger.classList.add('active');
      trigger.setAttribute('aria-expanded', 'true');
      trigger.setAttribute('aria-label', 'Close toolkit');
      trigger.innerHTML = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
      requestAnimationFrame(() => requestAnimationFrame(layoutAll));
    }

    function closeStage() {
      if (!isOpen) return;
      isOpen = false;
      stage.classList.remove('open');
      blur.classList.remove('active');
      trigger.classList.remove('active');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-label', 'Open toolkit');
      trigger.innerHTML = `<span class="trigger-emoji" aria-hidden="true">${triggerEmoji}</span>`;
      stage.scrollTop = 0;
    }

    function toggleStage() {
      if (isOpen) closeStage();
      else openStage();
    }

    // ── 7. Events ────────────────────────────────────────────
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleStage();
    });
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleStage();
      }
    });
    blur.addEventListener('click', closeStage);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) closeStage();
    });
    stage.addEventListener('click', (e) => {
      if (e.target === stage) closeStage();
    });

    // ── 8. Expose catalog for header search ──────────────────
    window.WebNotePadCatalog = { categories, games: GAMES };
    document.dispatchEvent(new CustomEvent('webnotepad:catalog-ready'));

    console.log('[sidebar.js] Spider-web toolkit initialized (with collision avoidance + New Year widget).');
  }
})();

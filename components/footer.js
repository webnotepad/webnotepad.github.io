/**
 * WebNotePad — Footer Component
 * Injected into #footer-root on DOMContentLoaded
 *
 * Includes:
 *  - Site footer (brand, links, socials, Product Hunt badge)
 *  - Animated cookie consent banner + preferences modal
 *    (consent stored in localStorage under webnotepad_cookie_consent_v1)
 */
(function () {
  'use strict';

  const year = new Date().getFullYear();

  /* ==========================================================
     SOCIAL ICONS
     ========================================================== */
  const pinterestSvg = `
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C24.027 5.367 18.624 0 12.017 0z"/>
    </svg>`;

  const xSvg = `
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>`;

  const redditSvg = `
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 6.627 5.373 12 12 12 6.627 0 12-5.373 12-12C24 5.373 18.627 0 12 0zm5.01 15.262c-.222.848-1.14 1.746-2.836 1.746-1.638 0-2.506-.886-2.724-1.03-.272.144-1.189.585-2.455.585-2.516 0-3.794-1.14-4.115-1.793-.24.103-.528.157-.829.157-1.05 0-1.903-.853-1.903-1.903s.853-1.903 1.903-1.903c.37 0 .72.11 1.018.298.744-1.123 2.132-1.898 3.744-1.898.783 0 1.54.186 2.207.524.153-1.336 1.07-2.382 2.22-2.382.06 0 .12.003.178.008-.096-.36-.15-.738-.15-1.126 0-1.84 1.49-3.33 3.33-3.33 1.84 0 3.33 1.49 3.33 3.33 0 .17-.013.337-.037.5.535.17 1.05.48 1.467.89.35.35.6.78.72 1.24.034.13.052.266.052.403 0 .227-.05.45-.143.656.03.128.045.26.045.396 0 1.57-1.53 2.94-3.64 2.94-.11 0-.22-.005-.328-.015zM7.522 11.82c-.42 0-.76.34-.76.76s.34.76.76.76.76-.34.76-.76-.34-.76-.76-.76zm8.956 0c-.42 0-.76.34-.76.76s.34.76.76.76.76-.34.76-.76-.34-.76-.76-.76z"/>
    </svg>`;

  /* ==========================================================
     FOOTER STYLES
     ========================================================== */
  const socialStyles = `
    <style>
      .social-icons-row {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        margin-top: 1rem;
        flex-wrap: wrap;
      }
      .social-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2.2rem;
        height: 2.2rem;
        border-radius: 50%;
        background: rgba(255,255,255,0.06);
        color: #cdd1e0;
        border: 1px solid rgba(255,255,255,0.08);
        transition: all .2s ease;
        text-decoration: none;
      }
      .social-icon:hover {
        background: #ffffff;
        color: #1e1f2b;
        transform: translateY(-2px);
        border-color: transparent;
      }
      .social-icon svg {
        width: 1.15rem;
        height: 1.15rem;
        fill: currentColor;
        display: block;
      }
      .footer-producthunt {
        display: block;
        margin-top: 1.5rem;
        line-height: 0;
        width: max-content;
        transition: opacity .2s ease, transform .2s ease;
      }
      .footer-producthunt:hover {
        opacity: 0.85;
        transform: translateY(-1px);
      }
      .footer-producthunt img {
        display: block;
        max-width: 100%;
        height: auto;
      }
      .footer-cookie-settings {
        background: none;
        border: none;
        padding: 0;
        margin: 0;
        color: inherit;
        font: inherit;
        cursor: pointer;
        text-decoration: none;
        transition: color .2s ease;
      }
      .footer-cookie-settings:hover {
        color: var(--accent, #c4562a);
      }
      @media (max-width: 640px) {
        .footer-producthunt img {
          width: 220px;
          height: auto;
        }
      }
    </style>`;

  const socialIconsHTML = `
    <div class="social-icons-row">
      <a href="https://www.pinterest.com/webnotepad" class="social-icon" target="_blank" rel="noopener noreferrer" aria-label="Pinterest">${pinterestSvg}</a>
      <a href="https://x.com/webnotepad" class="social-icon" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X">${xSvg}</a>
      <a href="https://www.reddit.com/user/webnotepad" class="social-icon" target="_blank" rel="noopener noreferrer" aria-label="Reddit">${redditSvg}</a>
    </div>`;

  const productHuntBadge = `
    <a
      href="https://www.producthunt.com/products/notepad-diary-online/reviews/new?utm_source=badge-product_review&utm_medium=badge"
      class="footer-producthunt"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Review Notepad & Diary Online on Product Hunt"
    >
      <img
        src="https://api.producthunt.com/widgets/embed-image/v1/product_review.svg?product_id=1266659&theme=dark"
        alt="Notepad & Diary Online - Write, save and organize notes instantly in your browser | Product Hunt"
        width="250"
        height="54"
        loading="lazy"
      />
    </a>`;

  /* ==========================================================
     FOOTER HTML
     ========================================================== */
  const footerHTML = `
    ${socialStyles}
    <footer class="site-footer" id="siteFooter" role="contentinfo">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-logo">✦ Notepad Online</div>
            <p>The cleanest free online notepad. Write, save and organize your notes instantly in your browser — no signup, no complexity. Your thoughts, always safe.</p>
            ${socialIconsHTML}
            ${productHuntBadge}
          </div>
          <div class="footer-col">
            <h4>Tools</h4>
            <ul>
              <li><a href="/#notepad">Open Editor</a></li>
              <li><a href="/diary">Diary Online</a></li>
              <li><a href="/list-maker">List Maker</a></li>
              <li><a href="/all-tools">All Tools</a></li>
              <li><a href="/games">Games</a></li>
              <li><a href="/solvers">Puzzle Solvers</a></li>
              <li><a href="/www.memonotepad.online">Memo Notepad</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Resources</h4>
            <ul>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/digital-study-planner-guide">Study Planner Guide</a></li>
              <li><a href="/ultimate-guide-digital-note-taking">Note-Taking Guide</a></li>
              <li><a href="/quotes">Quotes</a></li>
              <li><a href="/hints-answers">Hints & Answers</a></li>
              <li><a href="/ai-image-prompts">A.I Image Prompts</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Pages</h4>
            <ul>
              <li><a href="/about">About</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Use</a></li>
              <li><a href="/disclaimer">Disclaimer</a></li>
              <li><a href="/cookies">Cookies Policy</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span class="footer-copy">© ${year} WebNotePad · webnotepad.github.io · Free Online Notepad</span>
          <div class="footer-links">
            <button type="button" class="footer-cookie-settings" data-cookie-settings aria-haspopup="dialog">Cookie Settings</button>
            <a href="sitemap.xml">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  `;

  /* ==========================================================
     COOKIE CONSENT — CONFIG
     ========================================================== */
  const CONSENT_KEY = 'webnotepad_cookie_consent_v1';
  const CONSENT_VERSION = 1;

  /* ==========================================================
     COOKIE STYLES
     ========================================================== */
  const cookieStyles = `
    <style>
      /* ---------- Banner ---------- */
      .cookie-consent {
        position: fixed;
        left: 50%;
        bottom: 24px;
        width: calc(100% - 32px);
        max-width: 640px;
        z-index: 9998;
        padding: 22px 24px 20px;
        border-radius: 16px;
        background: rgba(250, 248, 244, 0.94);
        -webkit-backdrop-filter: blur(14px) saturate(1.3);
        backdrop-filter: blur(14px) saturate(1.3);
        border: 1px solid var(--paper-edge, #e8e2d6);
        box-shadow:
          0 20px 60px -10px rgba(26, 26, 46, 0.25),
          0 8px 24px -8px rgba(196, 86, 42, 0.15);
        opacity: 0;
        visibility: hidden;
        transform: translate(-50%, calc(100% + 40px));
        transition:
          transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1),
          opacity 0.4s ease,
          visibility 0s linear 0.7s;
        pointer-events: none;
        overflow: hidden;
      }
      .cookie-consent.show {
        opacity: 1;
        visibility: visible;
        transform: translate(-50%, 0);
        pointer-events: auto;
        transition:
          transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1),
          opacity 0.4s ease,
          visibility 0s linear 0s;
      }
      body.dark .cookie-consent {
        background: rgba(20, 20, 24, 0.94);
        box-shadow:
          0 20px 60px -10px rgba(0, 0, 0, 0.6),
          0 8px 24px -8px rgba(232, 113, 74, 0.25);
      }
      .cookie-consent::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 3px;
        background: linear-gradient(90deg,
          var(--accent, #c4562a) 0%,
          var(--accent-light, #e8714a) 45%,
          var(--gold, #b8960c) 100%);
      }

      /* ---------- Banner body ---------- */
      .cookie-main {
        display: flex;
        align-items: flex-start;
        gap: 16px;
        margin-bottom: 16px;
      }
      .cookie-icon {
        flex-shrink: 0;
        width: 46px;
        height: 46px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background: var(--accent-pale, #fce9e3);
        border: 1px solid var(--paper-edge, #e8e2d6);
      }
      .cookie-consent.show .cookie-icon {
        animation: cookiePopIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both;
      }
      .cookie-emoji {
        display: inline-block;
        font-size: 1.55rem;
        line-height: 1;
        transform-origin: 50% 60%;
      }
      .cookie-consent.show .cookie-emoji {
        animation: cookieFloat 3.2s ease-in-out 0.6s infinite;
      }
      .cookie-content { flex: 1; min-width: 0; }
      .cookie-content h3 {
        font-family: var(--font-display, 'Playfair Display', Georgia, serif);
        font-size: 1.15rem;
        font-weight: 800;
        color: var(--ink, #1a1a2e);
        margin: 0 0 4px;
        letter-spacing: -0.01em;
        line-height: 1.3;
      }
      .cookie-content p {
        font-family: var(--font-body, 'Outfit', sans-serif);
        font-size: 0.85rem;
        line-height: 1.55;
        color: var(--ink-muted, #6b6b85);
        margin: 0;
      }
      .cookie-link {
        color: var(--accent, #c4562a);
        font-weight: 600;
        text-decoration: underline;
        text-underline-offset: 2px;
        white-space: nowrap;
      }
      .cookie-link:hover { color: var(--accent-light, #e8714a); }

      /* ---------- Banner actions ---------- */
      .cookie-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: flex-end;
      }
      .cookie-btn {
        font-family: var(--font-body, 'Outfit', sans-serif);
        font-size: 0.85rem;
        font-weight: 600;
        line-height: 1.2;
        padding: 10px 18px;
        border-radius: 100px;
        border: 1.5px solid transparent;
        cursor: pointer;
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        white-space: nowrap;
      }
      .cookie-btn:focus-visible {
        outline: 2px solid var(--accent, #c4562a);
        outline-offset: 2px;
      }
      .cookie-btn-primary {
        background: var(--accent, #c4562a);
        color: #ffffff;
        border-color: var(--accent, #c4562a);
      }
      .cookie-btn-primary:hover {
        background: var(--accent-light, #e8714a);
        border-color: var(--accent-light, #e8714a);
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(196, 86, 42, 0.3);
      }
      .cookie-btn-ghost {
        background: transparent;
        color: var(--ink, #1a1a2e);
        border-color: var(--paper-edge, #e8e2d6);
      }
      .cookie-btn-ghost:hover {
        border-color: var(--accent, #c4562a);
        color: var(--accent, #c4562a);
        transform: translateY(-2px);
      }
      .cookie-btn-link {
        background: transparent;
        color: var(--ink-muted, #6b6b85);
        border-color: transparent;
        text-decoration: underline;
        text-underline-offset: 3px;
        padding-left: 12px;
        padding-right: 12px;
      }
      .cookie-btn-link:hover { color: var(--accent, #c4562a); }

      /* ---------- Modal ---------- */
      .cookie-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(10, 10, 20, 0.5);
        -webkit-backdrop-filter: blur(4px);
        backdrop-filter: blur(4px);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s ease;
      }
      .cookie-modal-backdrop.show {
        opacity: 1;
        pointer-events: auto;
      }
      .cookie-modal {
        position: fixed;
        top: 50%;
        left: 50%;
        z-index: 10000;
        width: calc(100% - 32px);
        max-width: 520px;
        max-height: 90vh;
        overflow-y: auto;
        background: var(--paper, #faf8f4);
        border: 1px solid var(--paper-edge, #e8e2d6);
        border-radius: 16px;
        box-shadow: 0 24px 80px -12px rgba(26, 26, 46, 0.4);
        opacity: 0;
        visibility: hidden;
        transform: translate(-50%, -50%) scale(0.92);
        transition:
          transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
          opacity 0.3s ease,
          visibility 0s linear 0.4s;
      }
      body.dark .cookie-modal {
        background: var(--paper-warm, #1c1c22);
        box-shadow: 0 24px 80px -12px rgba(0, 0, 0, 0.8);
      }
      .cookie-modal.show {
        opacity: 1;
        visibility: visible;
        transform: translate(-50%, -50%) scale(1);
        transition:
          transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
          opacity 0.3s ease,
          visibility 0s linear 0s;
      }
      .cookie-modal-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 22px 24px 8px;
      }
      .cookie-modal-head h3 {
        font-family: var(--font-display, 'Playfair Display', Georgia, serif);
        font-size: 1.5rem;
        font-weight: 800;
        color: var(--ink, #1a1a2e);
        margin: 0;
        letter-spacing: -0.01em;
      }
      .cookie-modal-close {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: none;
        background: transparent;
        color: var(--ink-muted, #6b6b85);
        font-size: 1rem;
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .cookie-modal-close:hover {
        background: var(--paper-warm, #f4f0e8);
        color: var(--ink, #1a1a2e);
        transform: rotate(90deg);
      }
      .cookie-modal-body {
        padding: 4px 24px 8px;
      }
      .cookie-pref {
        display: flex;
        align-items: flex-start;
        gap: 16px;
        padding: 16px 0;
        border-bottom: 1px solid var(--paper-edge, #e8e2d6);
      }
      .cookie-pref:last-child { border-bottom: none; }
      .cookie-pref-info { flex: 1; min-width: 0; }
      .cookie-pref-info h4 {
        font-family: var(--font-display, 'Playfair Display', Georgia, serif);
        font-size: 1rem;
        font-weight: 700;
        color: var(--ink, #1a1a2e);
        margin: 0 0 4px;
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .cookie-pref-tag {
        font-family: var(--font-mono, 'DM Mono', monospace);
        font-size: 0.58rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        background: var(--green, #2d6a4f);
        color: #ffffff;
        padding: 2px 8px;
        border-radius: 100px;
      }
      .cookie-pref-info p {
        font-size: 0.82rem;
        line-height: 1.5;
        color: var(--ink-muted, #6b6b85);
        margin: 0;
      }
      .cookie-modal-foot {
        display: flex;
        gap: 10px;
        justify-content: flex-end;
        padding: 16px 24px 22px;
        flex-wrap: wrap;
      }

      /* ---------- Toggle switch ---------- */
      .cookie-toggle {
        position: relative;
        display: inline-flex;
        align-items: center;
        cursor: pointer;
        flex-shrink: 0;
        margin-top: 4px;
      }
      .cookie-toggle input {
        position: absolute;
        opacity: 0;
        width: 1px;
        height: 1px;
        margin: 0;
      }
      .cookie-toggle-track {
        width: 46px;
        height: 26px;
        border-radius: 100px;
        background: var(--paper-edge, #e8e2d6);
        position: relative;
        display: inline-block;
        transition: background 0.25s ease;
      }
      .cookie-toggle-thumb {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.18);
        transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .cookie-toggle input:checked + .cookie-toggle-track {
        background: var(--accent, #c4562a);
      }
      .cookie-toggle input:checked + .cookie-toggle-track .cookie-toggle-thumb {
        transform: translateX(20px);
      }
      .cookie-toggle input:focus-visible + .cookie-toggle-track {
        outline: 2px solid var(--accent, #c4562a);
        outline-offset: 2px;
      }
      .cookie-toggle-locked { cursor: not-allowed; opacity: 0.75; }
      .cookie-toggle-locked input:checked + .cookie-toggle-track {
        background: var(--green, #2d6a4f);
      }

      /* ---------- Keyframes ---------- */
      @keyframes cookiePopIn {
        0%   { transform: scale(0) rotate(-160deg); }
        60%  { transform: scale(1.15) rotate(8deg); }
        100% { transform: scale(1) rotate(0deg); }
      }
      @keyframes cookieFloat {
        0%, 100% { transform: translateY(0) rotate(-4deg); }
        50%      { transform: translateY(-3px) rotate(4deg); }
      }

      /* ---------- Mobile ---------- */
      @media (max-width: 600px) {
        .cookie-consent {
          bottom: 12px;
          width: calc(100% - 24px);
          padding: 18px 18px 16px;
          border-radius: 14px;
        }
        .cookie-main { gap: 12px; }
        .cookie-icon { width: 40px; height: 40px; }
        .cookie-emoji { font-size: 1.35rem; }
        .cookie-actions {
          flex-direction: column;
          gap: 8px;
        }
        .cookie-actions .cookie-btn {
          width: 100%;
          text-align: center;
        }
        .cookie-btn-link { padding: 8px 0; }
        .cookie-modal-head { padding: 18px 18px 6px; }
        .cookie-modal-head h3 { font-size: 1.3rem; }
        .cookie-modal-body { padding: 4px 18px 8px; }
        .cookie-modal-foot { padding: 14px 18px 18px; }
        .cookie-modal-foot .cookie-btn { flex: 1; text-align: center; }
      }

      /* ---------- Reduced motion ---------- */
      @media (prefers-reduced-motion: reduce) {
        .cookie-consent,
        .cookie-consent.show,
        .cookie-modal,
        .cookie-modal.show,
        .cookie-modal-backdrop,
        .cookie-toggle-thumb,
        .cookie-icon,
        .cookie-emoji {
          transition-duration: 0.01ms !important;
          animation: none !important;
        }
      }
    </style>`;

  /* ==========================================================
     COOKIE HTML
     ========================================================== */
  const cookieHTML = `
    <!-- Banner -->
    <div class="cookie-consent" id="cookieBanner" role="dialog" aria-label="Cookie consent" aria-describedby="cookieDesc">
      <div class="cookie-main">
        <div class="cookie-icon" aria-hidden="true">
          <span class="cookie-emoji">🍪</span>
        </div>
        <div class="cookie-content">
          <h3>A small cookie, a big promise.</h3>
          <p id="cookieDesc">
            We use essential cookies to keep WebNotePad working, plus optional advertising cookies
            (Google AdSense &amp; Adsterra) that keep it free. Your notes never leave your browser.
            <a href="/cookies" class="cookie-link">Learn more</a>
          </p>
        </div>
      </div>
      <div class="cookie-actions">
        <button type="button" class="cookie-btn cookie-btn-primary" id="cookieAcceptAll">Accept All</button>
        <button type="button" class="cookie-btn cookie-btn-ghost" id="cookieRejectAll">Reject Non-Essential</button>
        <button type="button" class="cookie-btn cookie-btn-link" id="cookieCustomize">Customize</button>
      </div>
    </div>

    <!-- Modal -->
    <div class="cookie-modal-backdrop" id="cookieModalBackdrop" aria-hidden="true"></div>
    <div class="cookie-modal" id="cookieModal" role="dialog" aria-modal="true" aria-labelledby="cookieModalTitle">
      <div class="cookie-modal-head">
        <h3 id="cookieModalTitle">Cookie Preferences</h3>
        <button type="button" class="cookie-modal-close" id="cookieModalClose" aria-label="Close preferences">✕</button>
      </div>
      <div class="cookie-modal-body">
        <div class="cookie-pref">
          <div class="cookie-pref-info">
            <h4>Essential <span class="cookie-pref-tag">Always on</span></h4>
            <p>Required for core functionality such as your theme preference, editor settings, and note auto-save.</p>
          </div>
          <label class="cookie-toggle cookie-toggle-locked" aria-hidden="true">
            <input type="checkbox" checked disabled />
            <span class="cookie-toggle-track"><span class="cookie-toggle-thumb"></span></span>
          </label>
        </div>
        <div class="cookie-pref">
          <div class="cookie-pref-info">
            <h4>Analytics</h4>
            <p>Helps us understand how visitors use the site (Google Analytics) so we can improve it.</p>
          </div>
          <label class="cookie-toggle">
            <input type="checkbox" id="prefAnalytics" />
            <span class="cookie-toggle-track"><span class="cookie-toggle-thumb"></span></span>
          </label>
        </div>
        <div class="cookie-pref">
          <div class="cookie-pref-info">
            <h4>Advertising</h4>
            <p>Used by Google AdSense and Adsterra to show relevant ads and keep WebNotePad free for everyone.</p>
          </div>
          <label class="cookie-toggle">
            <input type="checkbox" id="prefAds" />
            <span class="cookie-toggle-track"><span class="cookie-toggle-thumb"></span></span>
          </label>
        </div>
      </div>
      <div class="cookie-modal-foot">
        <button type="button" class="cookie-btn cookie-btn-ghost" id="cookieSavePrefs">Save Preferences</button>
        <button type="button" class="cookie-btn cookie-btn-primary" id="cookieAcceptFromModal">Accept All</button>
      </div>
    </div>
  `;

  /* ==========================================================
     CONSENT STORAGE
     ========================================================== */
  function getConsent() {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || data.version !== CONSENT_VERSION) return null;
      return data;
    } catch (e) {
      return null;
    }
  }

  function saveConsent(consent) {
    const payload = Object.assign({}, consent, {
      version: CONSENT_VERSION,
      timestamp: new Date().toISOString(),
    });
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(payload));
    } catch (e) {
      /* localStorage unavailable — ignore silently */
    }
    return payload;
  }

  /* ==========================================================
     COOKIE CONSENT INIT
     ========================================================== */
  function initCookieConsent() {
    /* 1. Inject styles + markup */
    const wrap = document.createElement('div');
    wrap.innerHTML = cookieStyles + cookieHTML;
    document.body.appendChild(wrap);

    const banner        = document.getElementById('cookieBanner');
    const modal         = document.getElementById('cookieModal');
    const modalBackdrop = document.getElementById('cookieModalBackdrop');
    const prefAnalytics = document.getElementById('prefAnalytics');
    const prefAds       = document.getElementById('prefAds');

    if (!banner || !modal) return;

    let prevBodyOverflow = '';

    /* 2. Show banner on first visit (skip on /cookies page) */
    const isCookiesPage = /\/cookies(?:\.html)?\/?$/i.test(window.location.pathname);
    if (!getConsent() && !isCookiesPage) {
      setTimeout(() => banner.classList.add('show'), 900);
    }

    /* 3. Banner actions */
    const on = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', fn);
    };

    on('cookieAcceptAll', () => {
      persist({ essential: true, analytics: true, ads: true });
      hideBanner();
    });

    on('cookieRejectAll', () => {
      persist({ essential: true, analytics: false, ads: false });
      hideBanner();
    });

    on('cookieCustomize', openModal);

    /* 4. Modal actions */
    on('cookieSavePrefs', () => {
      persist({
        essential: true,
        analytics: !!prefAnalytics.checked,
        ads: !!prefAds.checked,
      });
      hideBanner();
      closeModal();
    });

    on('cookieAcceptFromModal', () => {
      persist({ essential: true, analytics: true, ads: true });
      hideBanner();
      closeModal();
    });

    on('cookieModalClose', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    /* 5. Reopen from footer link(s) */
    document.querySelectorAll('[data-cookie-settings]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
      });
    });

    /* 6. Global keyboard: ESC closes modal, Tab traps focus inside */
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('show')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = modal.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last  = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    /* ---------- helpers ---------- */
    function persist(consent) {
      const stored = saveConsent(consent);
      try {
        document.dispatchEvent(new CustomEvent('cookieConsentUpdated', { detail: stored }));
      } catch (e) { /* no-op */ }
    }

    function hideBanner() {
      if (!banner.classList.contains('show')) return;
      banner.classList.remove('show');
    }

    function openModal() {
      const c = getConsent();
      prefAnalytics.checked = c ? !!c.analytics : false;
      prefAds.checked       = c ? !!c.ads       : false;

      prevBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      modalBackdrop.classList.add('show');
      modal.classList.add('show');

      setTimeout(() => {
        const firstBtn = modal.querySelector('#cookieModalClose');
        if (firstBtn) firstBtn.focus();
      }, 80);
    }

    function closeModal() {
      if (!modal.classList.contains('show')) return;
      modal.classList.remove('show');
      modalBackdrop.classList.remove('show');
      document.body.style.overflow = prevBodyOverflow || '';
    }
  }

  /* ==========================================================
     BOOT
     ========================================================== */
  function initFooter() {
    const root = document.getElementById('footer-root');
    if (root) root.innerHTML = footerHTML;
    initCookieConsent();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFooter);
  } else {
    initFooter();
  }
})();

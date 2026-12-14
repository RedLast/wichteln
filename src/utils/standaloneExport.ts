import { SCHAEFFLER_LOGO_DATA_URI } from './schaefflerLogo';
import type { GeneratorConfig, SheetBuildSuccess } from './sheetBuilder';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Generates an Excel-friendly (UTF-8 BOM, semicolon-delimited) organizer checklist CSV
 * mapping every generated ticket to its tamper-proof 4-character code and URL.
 */
export function buildOrgaCsv(result: SheetBuildSuccess): string {
  const rows: string[] = ['Seite;Variante;Losnummer;Code;URL'];
  result.pages.forEach((page, pageIdx) => {
    page.forEach((ticket) => {
      const safeLabel = ticket.label.replace(/;/g, ',');
      rows.push(`${pageIdx + 1};${safeLabel};${ticket.num};${ticket.token};${ticket.url}`);
    });
  });
  return '\uFEFF' + rows.join('\r\n') + '\r\n';
}

/**
 * Generates the completely self-contained static index.html for GitHub Pages
 * (embedded #00893D Schaeffler logo, Damen/Herren themes, dark-only mode, release-to-open slider, haptics).
 */
export function buildStandaloneIndexHtml(): string {
  return `<!DOCTYPE html>
<html lang="de" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Weihnachtsfeier · Wichtel-Los</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;700;900&display=swap" rel="stylesheet" />

  <style>
    :root {
      --green: #00893D;
      --forest-100: #00603B;
      --emerald-dark: #3FC28A;
      --berry-100: #8E245C;
      --berry-60: #C98AA9;
      --berry-20: #F5E6EE;
      --berry-dark: #E08CB5;
      --navy-100: #1C3F5E;
      --pigeon-60: #8AAEC6;
      --pigeon-20: #E4EDF5;
      --frost-dark: #7EB6D9;
      --gold: #B8862D;
      --chili-100: #B4232C;
      --chili-50: #E58F93;
      --ink: #222926;
      --ink-muted: #5B6661;
      --carbon-80: #7A8680;
      --carbon-60: #9AA9A2;
      --carbon-40: #C4CEC9;
      --carbon-20: #DFE6E2;
      --page-bg: #FFFFFF;
      --surface: #FFFFFF;
      --topbar-bg: #FFFFFF;
      --zone-bg: #E6F2EC;
      --zone-border: rgba(0, 96, 59, 0.16);
      --band-bg: #E6F2EC;
      --band-stroke: #82B99D;
      --band-highlight: var(--forest-100);
      --text: var(--ink);
      --text-muted: var(--ink-muted);
      --accent-text: var(--forest-100);
      --hairline: var(--carbon-20);
      --card-line: var(--carbon-40);
      --error-text: var(--chili-100);
      --ill-primary: var(--forest-100);
      --ill-accent: var(--green);
      --ill-fill: #E6F2EC;
      --ill-star: #66A089;
      --ill-detail: var(--gold);
      --slider-fill: var(--forest-100);
      --slider-thumb: var(--green);
      --slider-thumb-border: rgba(255, 255, 255, 0.35);
      --slider-fg: #FFFFFF;
    }
    [data-variant="damen"] {
      --zone-bg: var(--berry-20);
      --zone-border: rgba(142, 36, 92, 0.2);
      --band-bg: var(--berry-20);
      --band-stroke: var(--berry-60);
      --band-highlight: var(--berry-100);
      --accent-text: var(--berry-100);
      --ill-primary: var(--berry-100);
      --ill-fill: var(--berry-20);
      --ill-star: var(--berry-60);
      --ill-detail: var(--gold);
      --slider-fill: #8E245C;
      --slider-thumb: #AB3372;
      --slider-thumb-border: rgba(255, 255, 255, 0.42);
      --slider-fg: #FFFFFF;
    }
    [data-variant="herren"] {
      --zone-bg: var(--pigeon-20);
      --zone-border: rgba(28, 63, 94, 0.2);
      --band-bg: var(--pigeon-20);
      --band-stroke: var(--pigeon-60);
      --band-highlight: var(--navy-100);
      --accent-text: var(--navy-100);
      --ill-primary: var(--navy-100);
      --ill-fill: var(--pigeon-20);
      --ill-star: var(--pigeon-60);
      --ill-detail: var(--chili-100);
      --slider-fill: #1C3F5E;
      --slider-thumb: #2C5C85;
      --slider-thumb-border: rgba(255, 255, 255, 0.42);
      --slider-fg: #FFFFFF;
    }
    [data-theme="dark"] {
      --page-bg: #0E1311;
      --surface: #161E1B;
      --topbar-bg: #000000;
      --zone-bg: #152921;
      --zone-border: rgba(63, 194, 138, 0.26);
      --band-bg: #152921;
      --band-stroke: rgba(63, 194, 138, 0.34);
      --band-highlight: var(--emerald-dark);
      --text: #F2EFE9;
      --text-muted: #9AA9A2;
      --accent-text: var(--emerald-dark);
      --hairline: #26332E;
      --card-line: #32433C;
      --error-text: var(--chili-50);
      --gold: #DFB15B;
      --ill-primary: var(--emerald-dark);
      --ill-fill: #1A3127;
      --ill-star: #6DA88E;
      --ill-detail: var(--gold);
      --slider-fill: #1E6B4C;
      --slider-thumb: #2A8A62;
      --slider-thumb-border: #82D9B3;
      --slider-fg: #FFFFFF;
    }
    [data-theme="dark"][data-variant="damen"] {
      --zone-bg: #261820;
      --zone-border: rgba(224, 140, 181, 0.28);
      --band-bg: #261820;
      --band-stroke: rgba(224, 140, 181, 0.34);
      --band-highlight: var(--berry-dark);
      --accent-text: var(--berry-dark);
      --ill-primary: var(--berry-dark);
      --ill-fill: #341F2B;
      --ill-star: #B8799A;
      --ill-detail: var(--gold);
      --slider-fill: #A83B70;
      --slider-thumb: #C9528C;
      --slider-thumb-border: #F0B6D2;
      --slider-fg: #FFFFFF;
    }
    [data-theme="dark"][data-variant="herren"] {
      --zone-bg: #15222E;
      --zone-border: rgba(126, 182, 217, 0.28);
      --band-bg: #15222E;
      --band-stroke: rgba(126, 182, 217, 0.34);
      --band-highlight: var(--frost-dark);
      --accent-text: var(--frost-dark);
      --ill-primary: var(--frost-dark);
      --ill-fill: #1C2E3E;
      --ill-star: #7FA5BE;
      --ill-detail: var(--chili-50);
      --slider-fill: #2A648C;
      --slider-thumb: #3D80AE;
      --slider-thumb-border: #A8D4EE;
      --slider-fg: #FFFFFF;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { min-height: 100dvh; font-family: "Noto Sans", system-ui, -apple-system, "Segoe UI", sans-serif; background: var(--page-bg); color: var(--text); line-height: 1.5; -webkit-font-smoothing: antialiased; }
    body { display: flex; flex-direction: column; }
    .skip-link { position: absolute; left: -9999px; top: 0; background: var(--green); color: #FFFFFF; padding: 8px 16px; font-weight: 700; text-decoration: none; z-index: 100; }
    .skip-link:focus { left: 16px; top: 12px; border-radius: 4px; }
    .topbar { background: var(--topbar-bg); border-bottom: 1px solid var(--hairline); }
    .topbar-inner { max-width: 640px; margin: 0 auto; padding: 0 20px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .brand-group { display: flex; align-items: center; min-width: 0; }
    .logo-slot { display: flex; align-items: center; padding: 16px 16px 16px 0; flex-shrink: 0; }
    .brand-logo { display: block; width: 126px; height: auto; }
    .brand-divider { width: 1px; height: 28px; background: var(--hairline); flex-shrink: 0; }
    .app-identity { padding-left: 16px; line-height: 1.2; }
    .app-eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent-text); }
    .app-name { font-size: 15px; font-weight: 400; color: var(--text); }
    .btn:focus-visible, .gift-btn:focus-visible, .unbox-track:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 2px; }
    .pattern-wrap { position: relative; background: var(--band-bg); }
    .pattern-band { overflow: hidden; padding: 14px 0 18px; user-select: none; display: flex; flex-direction: column; gap: 2px; }
    .pattern-row { display: flex; justify-content: center; white-space: nowrap; font-weight: 900; font-size: clamp(23px, 6.2vw, 36px); line-height: 1; letter-spacing: 0.02em; text-transform: uppercase; color: transparent; -webkit-text-stroke: 1.35px var(--band-stroke); paint-order: stroke fill; }
    .pattern-row.offset-1 { transform: translateX(-3%); }
    .pattern-row.offset-3 { transform: translateX(3%); }
    .pattern-highlight { color: var(--band-highlight); -webkit-text-stroke: 0; }
    .marker-container { max-width: 640px; margin: 0 auto; padding: 0 20px; position: relative; height: 0; }
    .cd-marker { position: absolute; left: 20px; top: -7px; width: 126px; height: 14px; background: var(--slider-fill); }
    .main { flex: 1; width: 100%; max-width: 500px; margin: 0 auto; padding: 32px 20px 44px; }
    .eyebrow { font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 8px; }
    .eyebrow strong { color: var(--accent-text); font-weight: 700; margin-right: 6px; }
    h1 { font-size: clamp(28px, 6.8vw, 34px); font-weight: 400; line-height: 1.2; margin-bottom: 20px; }
    .card { background: var(--surface); border: 1px solid var(--card-line); border-radius: 8px; position: relative; overflow: hidden; }
    .card-accent-bar { height: 3px; width: 100%; background: var(--accent-text); }
    .card-body { padding: 24px 20px; }
    .scene-wrap { display: flex; justify-content: center; margin-bottom: 20px; }
    .gift-btn { background: transparent; border: none; padding: 0; cursor: pointer; width: 100%; max-width: 320px; display: block; border-radius: 4px; transition: transform 0.16s ease; }
    .gift-btn:active:not(:disabled) { transform: scale(0.985); }
    .christmas-svg { width: 100%; height: auto; display: block; overflow: visible; }
    .scene-gift, .deco-tree { transform-box: fill-box; transform-origin: center bottom; }
    .deco-ornament, .scene-flake-left, .scene-flake-right, .scene-stars-top { transform-box: fill-box; transform-origin: center center; }
    .scene-bauble-left, .scene-bauble-right { transform-box: fill-box; transform-origin: center top; }
    .gift-tag-swing { transform-box: fill-box; transform-origin: left top; }
    .gift-rays { opacity: 0; transform-box: fill-box; transform-origin: center bottom; }
    .gift-lid { transform-box: fill-box; transform-origin: center bottom; transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1); }
    @media (hover: hover) { .gift-btn:hover:not(:disabled) .gift-lid { transform: translateY(-4px) rotate(-1.5deg); } }
    .is-shaking .gift-lid { transition: none; }
    .gift-ribbon-v { transform-box: fill-box; transform-origin: center center; }
    .burst-stars { opacity: 0; transform-box: fill-box; transform-origin: center center; }
    .is-opening .scene-gift { animation: giftLaunch 0.54s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .is-opening .gift-lid { animation: lidSpring 0.54s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .is-opening .gift-ribbon-v { animation: ribbonRelease 0.36s ease-out forwards; }
    .is-opening .gift-rays { animation: rayBurst 0.52s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .is-opening .burst-stars { animation: starBurst 0.66s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .is-opening .scene-deco-left, .is-opening .scene-deco-right { animation: decoBounce 0.48s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    @keyframes giftLaunch { 0% { transform: scale(1.06, 0.91); } 26% { transform: translateY(-7px) scale(0.96, 1.05); } 60% { transform: translateY(0) scale(1.02, 0.98); } 100% { transform: translateY(0) scale(1, 1); } }
    @keyframes lidSpring { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 30% { transform: translateY(-28px) rotate(-8deg); opacity: 1; } 100% { transform: translateY(-56px) rotate(-18deg); opacity: 0; } }
    @keyframes ribbonRelease { 0% { transform: scaleX(1); opacity: 1; } 100% { transform: scaleX(1.42); opacity: 0; } }
    @keyframes rayBurst { 0% { opacity: 0.4; transform: scale(0.65); } 35% { opacity: 1; transform: scale(1.18); } 100% { opacity: 0; transform: scale(1.38) translateY(-10px); } }
    @keyframes starBurst { 0% { opacity: 0; transform: scale(0.45); } 28% { opacity: 1; } 100% { opacity: 0; transform: scale(1.48) translateY(-18px); } }
    @keyframes decoBounce { 0% { transform: translateY(0); } 40% { transform: translateY(-7px); } 100% { transform: translateY(0); } }
    .unbox-track { position: relative; height: 54px; border-radius: 6px; background: var(--zone-bg); border: 1px solid var(--zone-border); overflow: hidden; touch-action: none; user-select: none; cursor: pointer; transition: border-color 0.18s ease; }
    .unbox-track[data-stage="3"] { border-color: var(--gold); }
    .unbox-fill { position: absolute; top: 0; left: 0; bottom: 0; background: var(--slider-fill); pointer-events: none; width: 0; }
    .unbox-thumb { position: absolute; top: 3px; left: 3px; width: 46px; height: 46px; border-radius: 4px; background: var(--slider-thumb); border: 1.5px solid var(--slider-thumb-border); color: var(--slider-fg); display: flex; align-items: center; justify-content: center; cursor: grab; z-index: 3; }
    .unbox-thumb:active { cursor: grabbing; }
    .unbox-track[data-stage="3"] .unbox-thumb { border-color: var(--gold); }
    .unbox-fill.is-spring, .unbox-thumb.is-spring, .unbox-label-invert.is-spring { transition: width 0.28s cubic-bezier(0.22, 1, 0.36, 1), transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), clip-path 0.28s cubic-bezier(0.22, 1, 0.36, 1); }
    .unbox-label-base, .unbox-label-invert { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: 0 56px; font-size: 14px; font-weight: 700; letter-spacing: 0.02em; pointer-events: none; white-space: nowrap; }
    .unbox-label-base { color: var(--accent-text); z-index: 1; }
    .unbox-label-invert { color: var(--slider-fg); z-index: 2; clip-path: inset(0 100% 0 0); }
    .unbox-finish { position: absolute; top: 8px; bottom: 8px; right: 14px; display: flex; align-items: center; gap: 5px; pointer-events: none; z-index: 1; }
    .unbox-finish-bar { width: 2px; height: 100%; background: var(--gold); opacity: 0.72; }
    .revealed { display: none; text-align: center; position: relative; }
    .revealed.visible { display: block; animation: focusIn 0.34s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    @keyframes focusIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
    .ornament-divider { width: 220px; height: 24px; margin: 0 auto 16px; display: block; }
    .draw-line { stroke-dasharray: 90; stroke-dashoffset: 90; }
    .revealed.visible .draw-line { animation: strokeDraw 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.08s forwards; }
    @keyframes strokeDraw { to { stroke-dashoffset: 0; } }
    .number-zone { position: relative; background: var(--zone-bg); border: 1px solid var(--zone-border); border-radius: 8px; padding: 24px 16px 26px; margin-bottom: 20px; overflow: hidden; }
    .zone-corner { position: absolute; width: 10px; height: 10px; opacity: 0.65; pointer-events: none; transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s ease; }
    .zone-corner-tl { top: 8px; left: 8px; border-top: 1.5px solid var(--gold); border-left: 1.5px solid var(--gold); }
    .zone-corner-tr { top: 8px; right: 8px; border-top: 1.5px solid var(--gold); border-right: 1.5px solid var(--gold); }
    .zone-corner-bl { bottom: 8px; left: 8px; border-bottom: 1.5px solid var(--gold); border-left: 1.5px solid var(--gold); }
    .zone-corner-br { bottom: 8px; right: 8px; border-bottom: 1.5px solid var(--gold); border-right: 1.5px solid var(--gold); }
    .number-zone.spark-go .zone-corner { opacity: 1; animation: cornerLock 0.42s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards; }
    @keyframes cornerLock { 0% { transform: scale(1); } 45% { transform: scale(1.32); } 100% { transform: scale(1); } }
    .number-caption { font-size: 12px; font-weight: 700; letter-spacing: 0.13em; text-transform: uppercase; color: var(--accent-text); margin-bottom: 10px; }
    .number-slot { overflow: hidden; padding: 4px 0; }
    .big-number { font-size: clamp(84px, 24vw, 120px); font-weight: 900; line-height: 1; color: var(--accent-text); letter-spacing: -0.02em; font-variant-numeric: tabular-nums; display: inline-block; }
    .big-number.is-rolling { color: var(--text); }
    .big-number.number-tick { animation: numberTick 0.085s cubic-bezier(0.22, 1, 0.36, 1) both; }
    @keyframes numberTick { 0% { transform: translateY(11px) scale(0.95); opacity: 0.82; } 100% { transform: translateY(0) scale(1); opacity: 1; } }
    .big-number.pop-land { animation: springPop 0.42s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards; }
    @keyframes springPop { 0% { transform: scale(0.78); opacity: 0.75; } 60% { transform: scale(1.1); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
    .zone-sparks { position: absolute; inset: 0; pointer-events: none; }
    .spark { position: absolute; width: 11px; height: 11px; opacity: 0; }
    .number-zone.spark-go .spark { animation: sparkPop 0.85s cubic-bezier(0.16, 1, 0.3, 1) var(--d, 0s) forwards; }
    @keyframes sparkPop { 0% { opacity: 0; transform: translate(0, 0) scale(0.3) rotate(0deg); } 35% { opacity: 1; transform: translate(var(--tx), var(--ty)) scale(1) rotate(45deg); } 100% { opacity: 0; transform: translate(calc(var(--tx) * 1.45), calc(var(--ty) * 1.45)) scale(0.6) rotate(90deg); } }
    .gift-meta { margin-top: 14px; font-size: 13px; font-weight: 700; color: var(--text); }
    .btn { display: inline-flex; align-items: center; justify-content: center; width: 100%; min-height: 44px; padding: 10px 20px; font-family: inherit; font-size: 15px; font-weight: 700; border-radius: 4px; cursor: pointer; }
    .btn-secondary { background: var(--surface); color: var(--text); border: 1px solid var(--card-line); font-weight: 400; transition: border-color 0.16s ease; }
    .btn-secondary:hover { border-color: var(--accent-text); }
    .msg-head { font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--error-text); margin-bottom: 8px; }
    .msg-body { font-size: 15px; color: var(--text); }
    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; }
    @media (prefers-reduced-motion: reduce) {
      .gift-btn, .gift-lid { transition: none !important; }
      .is-opening .scene-gift, .is-opening .gift-lid, .is-opening .gift-ribbon-v, .is-opening .gift-rays, .is-opening .burst-stars, .is-opening .scene-deco-left, .is-opening .scene-deco-right, .revealed.visible, .revealed.visible .draw-line, .big-number.number-tick, .big-number.pop-land, .number-zone.spark-go .spark, .number-zone.spark-go .zone-corner { animation: none !important; }
      .draw-line { stroke-dashoffset: 0 !important; }
    }
  </style>
</head>
<body>
  <a class="skip-link" href="#inhalt">Zum Inhalt</a>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand-group">
        <div class="logo-slot"><img src="${SCHAEFFLER_LOGO_DATA_URI}" alt="Schaeffler" class="brand-logo" width="560" height="64" /></div>
        <div class="brand-divider" aria-hidden="true"></div>
        <div class="app-identity"><div class="app-eyebrow">Weihnachtsfeier</div><div class="app-name">Wichteln</div></div>
      </div>
    </div>
  </header>
  <div class="pattern-wrap" aria-hidden="true">
    <div class="pattern-band">
      <div class="pattern-row offset-1"><span>WEIHNACHTEN » WICHTELN » ADVENTSZEIT » WEIHNACHTEN » WICHTELN »</span></div>
      <div class="pattern-row"><span>WICHTELN » <span class="pattern-highlight" id="bandHighlight">» WEIHNACHTSFEIER</span> » WICHTELN »</span></div>
      <div class="pattern-row offset-3"><span>ADVENTSZEIT » WEIHNACHTEN » WICHTELN » ADVENTSZEIT » WEIHNACHTEN »</span></div>
    </div>
    <div class="marker-container"><div class="cd-marker"></div></div>
  </div>
  <main id="inhalt" class="main">
    <div class="eyebrow" id="pageEyebrow"><strong>2026</strong>WEIHNACHTSFEIER · WICHTELN</div>
    <h1 id="pageTitle">Dein Wichtel-Los</h1>
    <div id="liveRegion" class="sr-only" aria-live="polite"></div>
    <section class="card" id="ticketCard"></section>
  </main>
  <script>
    var IOS_HAPTIC_ID = "wichtel-ios-haptic-switch";
    var iosHapticLabel = null;
    var iosPatternTimers = [];
    function ensureIosHapticLabel() {
      if (!document.body) return null;
      if (iosHapticLabel && document.body.contains(iosHapticLabel)) return iosHapticLabel;
      var inp = document.getElementById(IOS_HAPTIC_ID);
      if (!inp) {
        inp = document.createElement("input");
        inp.id = IOS_HAPTIC_ID;
        inp.type = "checkbox";
        inp.setAttribute("switch", "");
        inp.tabIndex = -1;
        inp.setAttribute("aria-hidden", "true");
        inp.style.cssText = "position:fixed;top:0;left:0;margin:0;opacity:0.0001;pointer-events:none;z-index:-1;";
        document.body.appendChild(inp);
      }
      var lb = document.createElement("label");
      lb.htmlFor = IOS_HAPTIC_ID;
      lb.setAttribute("aria-hidden", "true");
      lb.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0.0001;pointer-events:none;z-index:-1;";
      document.body.appendChild(lb);
      iosHapticLabel = lb;
      return lb;
    }
    function vibrate(p) {
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        try {
          return Boolean(navigator.vibrate(p));
        } catch (e) {
          return false;
        }
      }
      var isTouch = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0) || (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
      if (!isTouch) return false;
      var lb = ensureIosHapticLabel();
      if (!lb) return false;
      iosPatternTimers.forEach(function (id) { clearTimeout(id); });
      iosPatternTimers = [];
      try {
        lb.click();
        if (Array.isArray(p) && p.length >= 3) {
          var elapsed = 0;
          for (var i = 0; i + 2 < p.length; i += 2) {
            elapsed += Math.max(45, (p[i] || 20) + (p[i + 1] || 25));
            iosPatternTimers.push(setTimeout(function () { try { lb.click(); } catch (e) {} }, elapsed));
          }
        }
      } catch (e) {}
      return false;
    }
    var MOD = 1048576, INV_MULT = 600785, XOR_KEY = 0x5A3C7;
    function decodeTicket(code) {
      if (!code || !/^[0-9a-z]{1,4}$/i.test(code)) return null;
      var mixed = parseInt(code.toLowerCase(), 36);
      if (isNaN(mixed) || mixed < 0 || mixed >= MOD) return null;
      var packed = ((mixed ^ XOR_KEY) * INV_MULT) % MOD;
      var val = Math.floor(packed / 100), checksum = packed % 100;
      if (val < 1 || val > 9999 || (val * 37 + 13) % 97 !== checksum) return null;
      if (val <= 4999) return { group: "damen", label: "Damen", num: val };
      if (val >= 5001) return { group: "herren", label: "Herren", num: val - 5000 };
      return null;
    }
    var ticket = decodeTicket(new URLSearchParams(window.location.search).get("l"));
    var card = document.getElementById("ticketCard"), live = document.getElementById("liveRegion");
    var giftBox = '<g class="gift-rays"><line x1="160" y1="82" x2="160" y2="42" stroke="var(--gold)" stroke-width="2" stroke-linecap="round"/><line x1="148" y1="84" x2="128" y2="50" stroke="var(--gold)" stroke-width="1.7" stroke-linecap="round"/><line x1="172" y1="84" x2="192" y2="50" stroke="var(--gold)" stroke-width="1.7" stroke-linecap="round"/><line x1="138" y1="88" x2="112" y2="68" stroke="var(--ill-primary)" stroke-width="1.4" stroke-linecap="round"/><line x1="182" y1="88" x2="208" y2="68" stroke="var(--ill-primary)" stroke-width="1.4" stroke-linecap="round"/></g>' +
      '<g class="burst-stars"><polygon points="160,34 162.8,41.2 170,44 162.8,46.8 160,54 157.2,46.8 150,44 157.2,41.2" fill="var(--gold)"/><polygon points="122,48 124,53 129,55 124,57 122,62 120,57 115,55 120,53" fill="var(--ill-primary)"/><polygon points="198,48 200,53 205,55 200,57 198,62 196,57 191,55 196,53" fill="var(--ill-primary)"/><rect x="135" y="42" width="5.5" height="5.5" fill="var(--gold)" transform="rotate(45 137.75 44.75)"/><rect x="180" y="42" width="5.5" height="5.5" fill="var(--ill-accent)" transform="rotate(45 182.75 44.75)"/><circle cx="108" cy="68" r="2.6" fill="var(--gold)"/><circle cx="212" cy="68" r="2.6" fill="var(--ill-accent)"/></g>' +
      '<g class="scene-gift"><rect x="120" y="96" width="80" height="58" rx="3" fill="var(--surface)" stroke="var(--ill-primary)" stroke-width="2"/><rect x="160" y="97" width="39" height="56" rx="2" fill="var(--ill-fill)"/><line x1="132" y1="98" x2="132" y2="152" stroke="var(--hairline)" stroke-width="1"/><line x1="143" y1="98" x2="143" y2="152" stroke="var(--hairline)" stroke-width="1"/><line x1="177" y1="98" x2="177" y2="152" stroke="var(--hairline)" stroke-width="1"/><line x1="188" y1="98" x2="188" y2="152" stroke="var(--hairline)" stroke-width="1"/><rect class="gift-ribbon-v" x="153" y="96" width="14" height="58" fill="var(--ill-accent)"/><rect x="120" y="119" width="80" height="12" fill="var(--ill-accent)"/><line x1="160" y1="97" x2="160" y2="153" stroke="var(--gold)" stroke-width="1" stroke-dasharray="2 3" opacity="0.7"/><rect x="120" y="96" width="80" height="58" rx="3" stroke="var(--ill-primary)" stroke-width="2"/>' +
      '<g class="gift-lid"><rect x="114" y="79" width="92" height="17" rx="3" fill="var(--surface)" stroke="var(--ill-primary)" stroke-width="2"/><rect x="160" y="80" width="45" height="15" rx="2" fill="var(--ill-fill)"/><rect x="153" y="79" width="14" height="17" fill="var(--ill-accent)"/><rect x="114" y="79" width="92" height="17" rx="3" stroke="var(--ill-primary)" stroke-width="2"/><path d="M156 79 L142 93 L147 93 L158 81 Z" fill="var(--ill-accent)"/><path d="M164 79 L178 93 L173 93 L162 81 Z" fill="var(--ill-accent)"/><path d="M160 78 C146 53, 121 58, 130 73 C135 79, 150 78, 160 78 Z" fill="var(--ill-fill)" stroke="var(--ill-accent)" stroke-width="2.2" stroke-linejoin="round"/><path d="M160 78 C174 53, 199 58, 190 73 C185 79, 170 78, 160 78 Z" fill="var(--ill-fill)" stroke="var(--ill-accent)" stroke-width="2.2" stroke-linejoin="round"/><path d="M158 77 C149 64, 136 66, 141 74 C144 77, 152 77, 158 77 Z" fill="var(--surface)" stroke="var(--gold)" stroke-width="1.25"/><path d="M162 77 C171 64, 184 66, 179 74 C176 77, 168 77, 162 77 Z" fill="var(--surface)" stroke="var(--gold)" stroke-width="1.25"/><g class="gift-tag-swing"><line x1="164" y1="78" x2="181" y2="91" stroke="var(--gold)" stroke-width="1.2" stroke-linecap="round"/><polygon points="180,89 194,95 190,111 174,104 176,92" fill="var(--surface)" stroke="var(--gold)" stroke-width="1.4" stroke-linejoin="round"/><circle cx="180.5" cy="93.5" r="1.3" fill="var(--gold)"/><polygon points="184,99 185.2,101.6 187.8,102.5 185.2,103.5 184,106 182.8,103.5 180.2,102.5 182.8,101.6" fill="var(--ill-primary)"/></g><rect x="155.5" y="73.5" width="9" height="9" rx="2" fill="var(--gold)" stroke="var(--surface)" stroke-width="1.4"/></g></g>';
    function buildBackdrop(isHerren) {
      var bL = isHerren ? '<polygon points="34,34 40,42 34,51 28,42" fill="var(--ill-fill)" stroke="var(--ill-primary)" stroke-width="1.5" stroke-linejoin="round"/><circle cx="34" cy="42" r="2" fill="var(--gold)"/>' : '<rect x="31.5" y="32" width="5" height="3" rx="1" fill="var(--gold)"/><circle cx="34" cy="43" r="8" fill="var(--ill-fill)" stroke="var(--ill-primary)" stroke-width="1.5"/><path d="M27 43 L34 39 L41 43 L34 47 Z" stroke="var(--gold)" stroke-width="1.1" fill="none"/>';
      var bR = isHerren ? '<polygon points="286,38 291,45 286,53 281,45" fill="var(--ill-fill)" stroke="var(--ill-primary)" stroke-width="1.5" stroke-linejoin="round"/><circle cx="286" cy="45" r="1.8" fill="var(--ill-detail)"/>' : '<rect x="283.5" y="36" width="5" height="3" rx="1" fill="var(--gold)"/><circle cx="286" cy="46" r="7" fill="var(--ill-fill)" stroke="var(--ill-primary)" stroke-width="1.5"/><circle cx="286" cy="46" r="2.2" fill="var(--gold)"/>';
      return '<path d="M44 154 A116 116 0 0 1 276 154" stroke="var(--hairline)" stroke-width="1" stroke-dasharray="3 4"/><line x1="16" y1="154" x2="304" y2="154" stroke="var(--hairline)" stroke-width="1.5" stroke-linecap="round"/><path d="M28 154 Q44 148 60 154" fill="var(--ill-fill)" stroke="var(--hairline)" stroke-width="1.1"/><path d="M256 154 Q274 147 292 154" fill="var(--ill-fill)" stroke="var(--hairline)" stroke-width="1.1"/>' +
        '<g class="scene-bauble-left"><line x1="34" y1="8" x2="34" y2="34" stroke="var(--gold)" stroke-width="1.2" stroke-linecap="round"/>' + bL + '</g>' +
        '<g class="scene-bauble-right"><line x1="286" y1="8" x2="286" y2="38" stroke="var(--gold)" stroke-width="1.2" stroke-linecap="round"/>' + bR + '</g>' +
        '<g class="scene-flake-left"><path d="M104.5 28.5L123.5 39.5 M108.1 30.6L104.5 31.6 M108.1 30.6L107.1 27.0 M119.9 37.4L123.5 36.4 M119.9 37.4L120.9 41.0 M114.0 23.0L114.0 45.0 M114.0 27.2L111.4 24.5 M114.0 27.2L116.6 24.5 M114.0 40.8L116.6 43.5 M114.0 40.8L111.4 43.5 M123.5 28.5L104.5 39.5 M119.9 30.6L120.9 27.0 M119.9 30.6L123.5 31.6 M108.1 37.4L107.1 41.0 M108.1 37.4L104.5 36.4" stroke="var(--ill-star)" stroke-width="1.45" stroke-linecap="round"/><circle cx="114" cy="34" r="1.6" fill="var(--gold)"/></g>' +
        '<g class="scene-flake-right"><path d="M198.7 31.5L221.3 44.5 M203.0 34.0L198.8 35.1 M203.0 34.0L201.9 29.7 M217.0 42.0L221.2 40.9 M217.0 42.0L218.1 46.3 M210.0 25.0L210.0 51.0 M210.0 29.9L206.9 26.8 M210.0 29.9L213.1 26.8 M210.0 46.1L213.1 49.2 M210.0 46.1L206.9 49.2 M221.3 31.5L198.7 44.5 M217.0 34.0L218.1 29.7 M217.0 34.0L221.2 35.1 M203.0 42.0L201.9 46.3 M203.0 42.0L198.8 40.9" stroke="var(--ill-star)" stroke-width="1.45" stroke-linecap="round"/><circle cx="210" cy="38" r="1.8" fill="var(--gold)"/></g>' +
        '<g class="scene-stars-top"><polygon points="160,12 162.2,18.2 168.5,20.5 162.2,22.8 160,29 157.8,22.8 151.5,20.5 157.8,18.2" fill="var(--gold)"/><polygon points="78,24 79.4,28 83.5,29.5 79.4,31 78,35 76.6,31 72.5,29.5 76.6,28" fill="var(--ill-star)"/><polygon points="244,20 245.4,24 249.5,25.5 245.4,27 244,31 242.6,27 238.5,25.5 242.6,24" fill="var(--gold)"/><circle cx="137" cy="24" r="1.5" fill="var(--ill-star)"/><circle cx="184" cy="26" r="1.5" fill="var(--gold)"/></g>';
    }
    var herrenSceneSvg = '<svg class="christmas-svg" viewBox="0 0 320 176" fill="none" role="img" aria-label="Weihnachtsgrafik mit Wintertannen, Schneekristallen und Wichtelgeschenk">' + buildBackdrop(true) +
      '<g class="scene-deco-left deco-tree"><polygon points="68,54 87,84 68,84" fill="var(--ill-fill)"/><polygon points="68,72 96,110 68,110" fill="var(--ill-fill)"/><polygon points="68,94 104,138 68,138" fill="var(--ill-fill)"/><polygon points="68,54 49,84 87,84" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><polyline points="55,84 40,110 96,110 81,84" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><polyline points="48,110 32,138 104,138 88,110" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><path d="M52 94 Q68 102 84 94" stroke="var(--gold)" stroke-width="1.2" stroke-linecap="round" fill="none"/><path d="M43 122 Q68 132 93 122" stroke="var(--gold)" stroke-width="1.2" stroke-linecap="round" fill="none"/><rect x="63" y="138" width="10" height="16" fill="var(--ill-fill)" stroke="var(--ill-primary)" stroke-width="1.8"/><polygon points="68,36 70.5,42.5 77,45 70.5,47.5 68,54 65.5,47.5 59,45 65.5,42.5" fill="var(--gold)"/><circle cx="57" cy="102" r="3.1" fill="var(--ill-detail)"/><circle cx="79" cy="126" r="3.1" fill="var(--gold)"/><circle cx="51" cy="128" r="2.7" fill="var(--ill-accent)"/><circle cx="74" cy="77" r="2.2" fill="var(--gold)"/></g>' +
      '<g class="scene-deco-right deco-tree"><polygon points="254,70 270,96 254,96" fill="var(--ill-fill)"/><polygon points="254,86 277,118 254,118" fill="var(--ill-fill)"/><polygon points="254,106 283,140 254,140" fill="var(--ill-fill)"/><polygon points="254,70 238,96 270,96" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><polyline points="244,96 231,118 277,118 264,96" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><polyline points="238,118 225,140 283,140 270,118" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><path d="M241 106 Q254 113 267 106" stroke="var(--gold)" stroke-width="1.1" stroke-linecap="round" fill="none"/><rect x="250" y="140" width="8" height="14" fill="var(--ill-fill)" stroke="var(--ill-primary)" stroke-width="1.8"/><polygon points="254,58 255.8,62.5 260,64 255.8,65.5 254,70 252.2,65.5 248,64 252.2,62.5" fill="var(--gold)"/><circle cx="246" cy="129" r="2.9" fill="var(--gold)"/><circle cx="264" cy="111" r="2.7" fill="var(--ill-accent)"/><circle cx="261" cy="131" r="2.4" fill="var(--ill-detail)"/></g>' + giftBox + '</svg>';
    var damenSceneSvg = '<svg class="christmas-svg" viewBox="0 0 320 176" fill="none" role="img" aria-label="Weihnachtsgrafik mit Weihnachtssternen, Schneekristallen und Wichtelgeschenk">' + buildBackdrop(false) +
      '<g class="scene-deco-left deco-ornament"><circle cx="64" cy="108" r="30" stroke="var(--ill-star)" stroke-width="1.4" stroke-dasharray="3.5 3.5"/><circle cx="64" cy="108" r="22" stroke="var(--hairline)" stroke-width="1"/><polygon points="46,90 61,102 82,90 70,105 82,126 67,114 46,126 58,111" fill="var(--ill-fill)" stroke="var(--ill-star)" stroke-width="1.35" stroke-linejoin="round"/><polygon points="64,81 70.5,101.5 91,108 70.5,114.5 64,135 57.5,114.5 37,108 57.5,101.5" fill="var(--ill-fill)" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="64" cy="108" r="5" fill="var(--surface)" stroke="var(--gold)" stroke-width="1.6"/><circle cx="64" cy="108" r="2.2" fill="var(--gold)"/><circle cx="64" cy="75" r="2.6" fill="var(--gold)"/><circle cx="64" cy="141" r="2.6" fill="var(--gold)"/><circle cx="31" cy="108" r="2.4" fill="var(--ill-accent)"/><circle cx="97" cy="108" r="2.4" fill="var(--ill-accent)"/></g>' +
      '<g class="scene-deco-right deco-ornament"><circle cx="256" cy="114" r="23" stroke="var(--ill-star)" stroke-width="1.4" stroke-dasharray="3 3"/><polygon points="243,101 254,109 269,101 261,112 269,127 258,119 243,127 251,116" fill="var(--ill-fill)" stroke="var(--ill-star)" stroke-width="1.2" stroke-linejoin="round"/><polygon points="256,93 261.2,108.8 277,114 261.2,119.2 256,135 250.8,119.2 235,114 250.8,108.8" fill="var(--ill-fill)" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="256" cy="114" r="3.6" fill="var(--gold)"/><circle cx="256" cy="88" r="2.2" fill="var(--ill-accent)"/><circle cx="256" cy="140" r="2.2" fill="var(--ill-accent)"/><circle cx="230" cy="114" r="2" fill="var(--gold)"/><circle cx="282" cy="114" r="2" fill="var(--gold)"/></g>' + giftBox + '</svg>';
    function buildDividerSvg(isHerren) {
      var c = isHerren ? '<path d="M5.1 8.0L18.9 16.0 M7.7 9.5L5.1 10.2 M7.7 9.5L7.0 6.9 M16.3 14.5L18.9 13.8 M16.3 14.5L17.0 17.1 M12.0 4.0L12.0 20.0 M12.0 7.0L10.1 5.1 M12.0 7.0L13.9 5.1 M12.0 17.0L13.9 18.9 M12.0 17.0L10.1 18.9 M18.9 8.0L5.1 16.0 M16.3 9.5L17.0 6.9 M16.3 9.5L18.9 10.2 M7.7 14.5L7.0 17.1 M7.7 14.5L5.1 13.8" stroke="var(--ill-primary)" stroke-width="1.5" stroke-linecap="round"/>' : '<polygon points="12,3 14.2,9.8 21,12 14.2,14.2 12,21 9.8,14.2 3,12 9.8,9.8" fill="var(--ill-fill)" stroke="var(--ill-primary)" stroke-width="1.4" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.2" fill="var(--gold)"/>';
      return '<svg class="ornament-divider" viewBox="0 0 220 24" fill="none" aria-hidden="true"><line class="draw-line" x1="86" y1="12" x2="10" y2="12" stroke="var(--hairline)" stroke-width="1.5" stroke-linecap="round"/><line class="draw-line" x1="134" y1="12" x2="210" y2="12" stroke="var(--hairline)" stroke-width="1.5" stroke-linecap="round"/><path class="draw-line" d="M74 12l-7-5M74 12l-7 5M60 12l-6-4M60 12l-6 4" stroke="var(--ill-star)" stroke-width="1.5" stroke-linecap="round"/><path class="draw-line" d="M146 12l7-5M146 12l7 5M160 12l6-4M160 12l6 4" stroke="var(--ill-star)" stroke-width="1.5" stroke-linecap="round"/><g transform="translate(98 0)">' + c + '</g><circle cx="88" cy="12" r="2.4" fill="var(--gold)"/><circle cx="132" cy="12" r="2.4" fill="var(--gold)"/></svg>';
    }
    var sparksHtml = '<div class="zone-sparks" aria-hidden="true">' +
      '<svg class="spark" style="left:16%;top:22%;--tx:-22px;--ty:-18px;--d:0.03s" viewBox="0 0 14 14"><polygon points="7,1 8.8,5.2 13,7 8.8,8.8 7,13 5.2,8.8 1,7 5.2,5.2" fill="var(--gold)"/></svg>' +
      '<svg class="spark" style="right:16%;top:20%;--tx:22px;--ty:-18px;--d:0.07s" viewBox="0 0 14 14"><polygon points="7,1 8.8,5.2 13,7 8.8,8.8 7,13 5.2,8.8 1,7 5.2,5.2" fill="var(--ill-primary)"/></svg>' +
      '<svg class="spark" style="left:12%;bottom:24%;--tx:-20px;--ty:16px;--d:0.12s" viewBox="0 0 12 12"><circle cx="6" cy="6" r="3.4" fill="var(--gold)"/></svg>' +
      '<svg class="spark" style="right:12%;bottom:24%;--tx:20px;--ty:16px;--d:0.15s" viewBox="0 0 12 12"><circle cx="6" cy="6" r="3.4" fill="var(--ill-accent)"/></svg>' +
      '<svg class="spark" style="left:30%;top:14%;--tx:-14px;--ty:-20px;--d:0.09s" viewBox="0 0 12 12"><rect x="3" y="3" width="6" height="6" fill="var(--ill-star)" transform="rotate(45 6 6)"/></svg>' +
      '<svg class="spark" style="right:30%;top:14%;--tx:14px;--ty:-20px;--d:0.05s" viewBox="0 0 12 12"><rect x="3" y="3" width="6" height="6" fill="var(--gold)" transform="rotate(45 6 6)"/></svg>' +
      '<svg class="spark" style="left:22%;top:52%;--tx:-26px;--ty:-4px;--d:0.11s" viewBox="0 0 12 12"><rect x="2" y="4.5" width="8" height="3" rx="1" fill="var(--ill-accent)" transform="rotate(-24 6 6)"/></svg>' +
      '<svg class="spark" style="right:22%;top:52%;--tx:26px;--ty:-4px;--d:0.13s" viewBox="0 0 12 12"><rect x="2" y="4.5" width="8" height="3" rx="1" fill="var(--gold)" transform="rotate(24 6 6)"/></svg>' +
      '<svg class="spark" style="left:42%;bottom:16%;--tx:-10px;--ty:18px;--d:0.16s" viewBox="0 0 12 12"><polygon points="6,1 7.4,4.6 11,6 7.4,7.4 6,11 4.6,7.4 1,6 4.6,4.6" fill="var(--ill-star)"/></svg>' +
      '<svg class="spark" style="right:42%;bottom:16%;--tx:10px;--ty:18px;--d:0.14s" viewBox="0 0 12 12"><polygon points="6,1 7.4,4.6 11,6 7.4,7.4 6,11 4.6,7.4 1,6 4.6,4.6" fill="var(--gold)"/></svg></div>';
    if (!ticket) {
      card.innerHTML = '<div class="card-accent-bar" aria-hidden="true"></div><div class="card-body"><div class="msg-head">Hinweis</div><p class="msg-body">Scanne dein Wichtel-Los mit der Smartphone-Kamera, um deine Losnummer zu öffnen.</p></div>';
    } else {
      var isHerren = ticket.group === "herren";
      document.documentElement.dataset.variant = ticket.group;
      document.title = "Wichtel-Los (" + ticket.label + ") · Weihnachtsfeier";
      document.getElementById("bandHighlight").textContent = "» " + ticket.label.toUpperCase() + " · WICHTELN";
      document.getElementById("pageEyebrow").innerHTML = "<strong>2026</strong>WEIHNACHTSFEIER · " + ticket.label.toUpperCase();
      card.innerHTML = '<div class="card-accent-bar" aria-hidden="true"></div><div class="card-body">' +
        '<div id="closedView"><div class="scene-wrap" id="sceneWrap"><button id="giftTrigger" class="gift-btn" type="button" aria-label="Geschenk antippen">' + (isHerren ? herrenSceneSvg : damenSceneSvg) + '</button></div>' +
        '<div id="unboxTrack" class="unbox-track" role="slider" tabindex="0" data-stage="0" aria-label="Geschenk aufziehen" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="Schieben zum Öffnen">' +
        '<div class="unbox-finish" aria-hidden="true"><span class="unbox-finish-bar"></span><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><polygon points="6,1 7.6,4.4 11,6 7.6,7.6 6,11 4.4,7.6 1,6 4.4,4.4" fill="var(--gold)"/></svg></div>' +
        '<div class="unbox-fill is-spring" id="unboxFill" aria-hidden="true"></div>' +
        '<span class="unbox-label-base" id="labelBase" aria-hidden="true">Schieben zum Öffnen</span>' +
        '<span class="unbox-label-invert is-spring" id="labelInvert" aria-hidden="true">Schieben zum Öffnen</span>' +
        '<div class="unbox-thumb is-spring" id="unboxThumb" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 17 11 12 6 7"/><polyline points="13 17 18 12 13 7"/></svg></div>' +
        '</div></div>' +
        '<div id="revealedView" class="revealed">' + buildDividerSvg(isHerren) +
        '<div class="number-zone" id="numberZone"><span class="zone-corner zone-corner-tl" aria-hidden="true"></span><span class="zone-corner zone-corner-tr" aria-hidden="true"></span><span class="zone-corner zone-corner-bl" aria-hidden="true"></span><span class="zone-corner zone-corner-br" aria-hidden="true"></span>' + sparksHtml +
        '<div class="number-caption">Deine Losnummer · ' + ticket.label + '</div><div class="number-slot"><div class="big-number" id="bigNumber">' + ticket.num + '</div></div><div class="gift-meta" id="giftMeta">Geschenk Nr. ' + ticket.num + ' · ' + ticket.label + '</div></div>' +
        '<div id="resultDetails" style="transition: opacity 0.2s ease;"><button id="hideBtn" class="btn btn-secondary" type="button">Los wieder verdecken</button></div></div></div>';

      var closedView = document.getElementById("closedView"), revealedView = document.getElementById("revealedView"), sceneWrap = document.getElementById("sceneWrap"), bigNumber = document.getElementById("bigNumber"), numberZone = document.getElementById("numberZone"), giftMeta = document.getElementById("giftMeta"), resultDetails = document.getElementById("resultDetails");
      var track = document.getElementById("unboxTrack"), fill = document.getElementById("unboxFill"), thumb = document.getElementById("unboxThumb"), labelBase = document.getElementById("labelBase"), labelInvert = document.getElementById("labelInvert");
      var opening = false, openTimer = null, rollTimer = null, nudgeTimer = null, dragging = false, activePointerId = null, progress = 0, lastDetent = 0, lastHapticAt = 0, wasInFinishZone = false, pendingUnlockHaptic = false, rafId = 0, phaseAngle = 0, lastTime = 0;
      var THUMB = 46, INSET = 3, FINISH = 0.92, DETENTS = 12, ROLL_PULSES = [18, 22, 26, 32];
      var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      function getStage(p) { return p < 0.08 ? 0 : (p < 0.42 ? 1 : (p < 0.78 ? 2 : 3)); }
      function getDetent(p) { return p < 0.05 ? 0 : Math.max(1, Math.min(DETENTS, Math.ceil(Math.min(1, (p - 0.05) / (FINISH - 0.05)) * DETENTS))); }
      function fireDetentHaptic(p) {
        var det = getDetent(p);
        if (det !== lastDetent) {
          var forward = det > lastDetent;
          lastDetent = det;
          var now = performance.now();
          if (det > 0 && now - lastHapticAt >= 42) {
            lastHapticAt = now;
            var pulse = Math.round(18 + Math.pow((det - 1) / (DETENTS - 1), 1.35) * 28);
            vibrate(forward ? pulse : Math.max(14, Math.round(pulse * 0.65)));
          }
        }
      }
      function resetTransforms() {
        [".scene-gift",".gift-lid",".gift-tag-swing",".gift-rays",".burst-stars",".scene-deco-left",".scene-deco-right",".scene-bauble-left",".scene-bauble-right",".scene-flake-left",".scene-flake-right",".scene-stars-top"].forEach(function (sel) {
          var el = sceneWrap.querySelector(sel); if (el) { el.style.transform = ""; el.style.opacity = ""; }
        });
      }
      function stopShake() {
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        sceneWrap.classList.remove("is-shaking");
        resetTransforms();
      }
      function tickShake(now) {
        if (opening || progress <= 0.05) { stopShake(); return; }
        var dt = Math.min(0.05, (now - lastTime) / 1000); lastTime = now;
        var activeP = (progress - 0.05) / 0.95;
        var amp = Math.pow(activeP, 1.55);
        var lidPeekY = -(activeP * 15.5), lidTilt = -(activeP * 7.2);
        var starOp = progress < 0.52 ? 0 : Math.min(0.85, ((progress - 0.52) / 0.42) * 0.85);
        var rayP = progress < 0.24 ? 0 : Math.min(1, (progress - 0.24) / 0.66);
        phaseAngle += dt * (16 + progress * 40);
        var s1 = Math.sin(phaseAngle), c1 = Math.cos(phaseAngle * 1.19), s2 = Math.sin(phaseAngle * 0.87 + 1.3), s3 = Math.sin(phaseAngle * 1.31 + 2.4);
        var g = sceneWrap.querySelector(".scene-gift"), lid = sceneWrap.querySelector(".gift-lid"), tg = sceneWrap.querySelector(".gift-tag-swing"), ry = sceneWrap.querySelector(".gift-rays"), bs = sceneWrap.querySelector(".burst-stars"), dl = sceneWrap.querySelector(".scene-deco-left"), dr = sceneWrap.querySelector(".scene-deco-right"), bl = sceneWrap.querySelector(".scene-bauble-left"), br = sceneWrap.querySelector(".scene-bauble-right"), fl = sceneWrap.querySelector(".scene-flake-left"), fr = sceneWrap.querySelector(".scene-flake-right"), st = sceneWrap.querySelector(".scene-stars-top");
        if (g) { var sq = 0.055 * amp + Math.max(0, -s1) * 0.024 * amp; g.style.transform = "translate(" + (s1 * 5.2 * amp).toFixed(2) + "px," + (-Math.abs(c1) * 2.6 * amp).toFixed(2) + "px) rotate(" + (c1 * 4.6 * amp).toFixed(2) + "deg) scale(" + (1 + sq).toFixed(3) + "," + (1 - sq * 0.9).toFixed(3) + ")"; }
        if (lid) lid.style.transform = "translateY(" + (lidPeekY - Math.abs(s3) * 3.6 * amp).toFixed(2) + "px) rotate(" + (lidTilt + s3 * 4.8 * amp).toFixed(2) + "deg)";
        if (tg) tg.style.transform = "rotate(" + (s3 * 22 * amp + progress * 6).toFixed(2) + "deg)";
        if (ry) { ry.style.opacity = (rayP * 0.92).toFixed(3); ry.style.transform = "scale(" + (0.35 + rayP * 0.75 + Math.abs(s1) * 0.06 * amp).toFixed(3) + ")"; }
        if (bs) { bs.style.opacity = starOp.toFixed(3); bs.style.transform = "translateY(" + (-starOp * 10).toFixed(2) + "px) scale(" + (0.72 + starOp * 0.4).toFixed(3) + ")"; }
        if (dl) dl.style.transform = "translate(" + (s2 * 2.5 * amp).toFixed(2) + "px," + (-Math.abs(s2) * 1.5 * amp).toFixed(2) + "px) rotate(" + (s2 * 5.6 * amp).toFixed(2) + "deg)";
        if (dr) dr.style.transform = "translate(" + (-s2 * 2.6 * amp).toFixed(2) + "px," + (-Math.abs(s3) * 1.6 * amp).toFixed(2) + "px) rotate(" + (-s3 * 6.0 * amp).toFixed(2) + "deg)";
        if (bl) bl.style.transform = "rotate(" + (s2 * 14 * amp).toFixed(2) + "deg)";
        if (br) br.style.transform = "rotate(" + (-s3 * 16 * amp).toFixed(2) + "deg)";
        if (fl) fl.style.transform = "translate(" + (c1 * 2.8 * amp).toFixed(2) + "px," + (s2 * 2.2 * amp).toFixed(2) + "px) rotate(" + (s1 * 14 * amp).toFixed(2) + "deg)";
        if (fr) fr.style.transform = "translate(" + (-s3 * 3.0 * amp).toFixed(2) + "px," + (c1 * 2.4 * amp).toFixed(2) + "px) rotate(" + (-c1 * 15 * amp).toFixed(2) + "deg)";
        if (st) st.style.transform = "translate(" + (Math.cos(phaseAngle * 1.12) * 1.8 * amp).toFixed(2) + "px," + (Math.sin(phaseAngle * 1.45) * 2.4 * amp).toFixed(2) + "px) scale(" + (1 + amp * 0.14).toFixed(3) + ")";
        rafId = requestAnimationFrame(tickShake);
      }
      function renderSlider(p, isSpring) {
        progress = Math.max(0, Math.min(1, p));
        var st = getStage(progress);
        var sliderLabel = "Schieben zum Öffnen";
        var maxTravel = Math.max(1, (track.clientWidth || 300) - THUMB - INSET * 2);
        var tx = progress * maxTravel;
        var fw = progress <= 0 ? 0 : (INSET + tx + THUMB / 2);
        [fill, thumb, labelInvert].forEach(function (el) { el.classList.toggle("is-spring", !!isSpring); });
        fill.style.width = fw + "px";
        thumb.style.transform = "translateX(" + tx + "px)";
        labelInvert.style.clipPath = "inset(0 calc(100% - " + fw + "px) 0 0)";
        labelBase.textContent = sliderLabel;
        labelInvert.textContent = sliderLabel;
        track.dataset.stage = String(st);
        track.dataset.ready = progress >= FINISH ? "true" : "false";
        track.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
        track.setAttribute("aria-valuetext", sliderLabel);
        if (!opening && !reducedMotion && progress > 0.05) {
          if (!rafId) { sceneWrap.classList.add("is-shaking"); lastTime = performance.now(); rafId = requestAnimationFrame(tickShake); }
        } else {
          stopShake();
        }
      }
      function playTick(val) {
        bigNumber.classList.remove("number-tick");
        bigNumber.textContent = val;
        void bigNumber.offsetWidth;
        bigNumber.classList.add("number-tick");
      }
      function openTicket() {
        if (opening) return;
        opening = true;
        if (nudgeTimer) clearTimeout(nudgeTimer);
        dragging = false; activePointerId = null;
        stopShake();
        renderSlider(1, true);
        pendingUnlockHaptic = !vibrate([40, 35, 65]);
        if (reducedMotion) {
          closedView.style.display = "none"; revealedView.classList.add("visible"); bigNumber.textContent = ticket.num; giftMeta.textContent = "Geschenk Nr. " + ticket.num + " · " + ticket.label; resultDetails.style.opacity = "1"; resultDetails.style.pointerEvents = "auto"; live.textContent = "Deine Losnummer ist " + ticket.num + " für " + ticket.label + "."; return;
        }
        sceneWrap.classList.add("is-opening");
        openTimer = setTimeout(function () {
          var delays = [85, 90, 95, 105, 115, 130, 150, 175, 210, 260], maxRoll = Math.max(25, ticket.num + 12), stepIdx = 0;
          function pickFake(step) { var fake = ((ticket.num + step * 7) % maxRoll) + 1; if (fake === ticket.num) fake = (fake % maxRoll) + 1; return fake; }
          closedView.style.display = "none"; revealedView.classList.add("visible"); giftMeta.textContent = "Losnummer wird gezogen · " + ticket.label; resultDetails.style.opacity = "0"; resultDetails.style.pointerEvents = "none";
          bigNumber.classList.remove("pop-land"); bigNumber.classList.add("is-rolling"); playTick(pickFake(1));
          function nextStep() {
            stepIdx++;
            if (stepIdx < delays.length) {
              playTick(pickFake(stepIdx + 1));
              if (stepIdx >= delays.length - 4) vibrate(ROLL_PULSES[stepIdx - (delays.length - 4)] || 22);
              rollTimer = setTimeout(nextStep, delays[stepIdx]);
            } else {
              bigNumber.classList.remove("is-rolling", "number-tick"); bigNumber.textContent = ticket.num; void bigNumber.offsetWidth; bigNumber.classList.add("pop-land"); numberZone.classList.add("spark-go"); giftMeta.textContent = "Geschenk Nr. " + ticket.num + " · " + ticket.label; resultDetails.style.opacity = "1"; resultDetails.style.pointerEvents = "auto"; live.textContent = "Deine Losnummer ist " + ticket.num + " für " + ticket.label + ".";
              vibrate([35, 35, 85]);
            }
          }
          rollTimer = setTimeout(nextStep, delays[0]);
        }, 540);
      }
      function closeTicket() {
        if (openTimer) clearTimeout(openTimer);
        if (rollTimer) clearTimeout(rollTimer);
        if (nudgeTimer) clearTimeout(nudgeTimer);
        opening = false; dragging = false; activePointerId = null; lastDetent = 0; wasInFinishZone = false;
        stopShake();
        sceneWrap.classList.remove("is-opening"); revealedView.classList.remove("visible"); numberZone.classList.remove("spark-go"); bigNumber.classList.remove("pop-land", "is-rolling", "number-tick"); closedView.style.display = "block";
        renderSlider(0, true);
        live.textContent = "Los wieder verdeckt.";
      }
      function applyInteractive(next, isSpring) {
        var inFinish = next >= FINISH;
        if (inFinish && !wasInFinishZone) {
          wasInFinishZone = true;
          lastDetent = getDetent(next);
          lastHapticAt = performance.now();
          vibrate([26, 26, 36]);
        } else {
          if (!inFinish) wasInFinishZone = false;
          fireDetentHaptic(next);
        }
        renderSlider(next, isSpring);
      }
      function updateFromClientX(clientX) {
        if (opening) return;
        var rect = track.getBoundingClientRect();
        var maxTravel = Math.max(1, rect.width - THUMB - INSET * 2);
        var next = Math.max(0, Math.min(1, (clientX - rect.left - INSET - THUMB / 2) / maxTravel));
        applyInteractive(next, false);
      }
      track.addEventListener("pointerdown", function (ev) {
        if (opening) return;
        if (nudgeTimer) clearTimeout(nudgeTimer);
        dragging = true; activePointerId = ev.pointerId; wasInFinishZone = false;
        lastHapticAt = performance.now();
        vibrate(22);
        try { track.setPointerCapture(ev.pointerId); } catch (e) {}
        updateFromClientX(ev.clientX);
      });
      track.addEventListener("pointermove", function (ev) {
        if (!dragging || ev.pointerId !== activePointerId || opening) return;
        updateFromClientX(ev.clientX);
      });
      track.addEventListener("pointerup", function (ev) {
        if (ev.pointerId !== activePointerId) return;
        dragging = false; activePointerId = null;
        if (!opening) {
          if (progress >= FINISH) {
            wasInFinishZone = false;
            openTicket();
          } else {
            if (progress > 0.08) vibrate(18);
            lastDetent = 0; wasInFinishZone = false;
            renderSlider(0, true);
          }
        }
      });
      track.addEventListener("pointercancel", function (ev) {
        if (ev.pointerId !== activePointerId) return;
        dragging = false; activePointerId = null;
        if (!opening) { lastDetent = 0; wasInFinishZone = false; renderSlider(0, true); }
      });
      track.addEventListener("touchend", function () {
        if (pendingUnlockHaptic) {
          pendingUnlockHaptic = false;
          vibrate([40, 35, 65]);
        }
      });
      track.addEventListener("keydown", function (ev) {
        if (opening) return;
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); openTicket(); }
        else if (ev.key === "End") { ev.preventDefault(); applyInteractive(1, true); }
        else if (ev.key === "ArrowRight" || ev.key === "ArrowUp") { ev.preventDefault(); applyInteractive(Math.min(1, progress + 0.16), true); }
        else if (ev.key === "ArrowLeft" || ev.key === "ArrowDown") { ev.preventDefault(); applyInteractive(Math.max(0, progress - 0.16), true); }
        else if (ev.key === "Home") { ev.preventDefault(); lastDetent = 0; wasInFinishZone = false; renderSlider(0, true); }
      });
      document.getElementById("giftTrigger").addEventListener("click", function () {
        if (opening || dragging) return;
        if (nudgeTimer) clearTimeout(nudgeTimer);
        vibrate(24);
        renderSlider(0.26, true);
        nudgeTimer = setTimeout(function () { if (!dragging && !opening) renderSlider(0, true); }, 340);
      });
      document.getElementById("hideBtn").addEventListener("click", closeTicket);
    }
  </script>
</body>
</html>`;
}

/**
 * Generates an improved, completely offline standalone local generator.html
 * pre-configured with the current GitHub Pages URL and settings.
 * Improvements over the original draft:
 * - No browser alert() popups (clean inline validation)
 * - Non-overlapping Orga reference numbers in 3x3 mode
 * - Single-line eyebrow in 3x3 cards
 * - Automatic localStorage persistence of settings
 * - Excel-ready Orga CSV checklist export
 * - Copy URL button inside the preview dialog + keyboard-accessible ticket buttons
 */
export function buildStandaloneGeneratorHtml(config: GeneratorConfig): string {
  const baseUrl = escapeHtmlAttr(config.baseUrl.trim() || 'https://redlast.github.io/wichteln/');
  const fLabel = escapeHtmlAttr(config.damen.label.trim() || 'Damen');
  const mLabel = escapeHtmlAttr(config.herren.label.trim() || 'Herren');
  const cardTitle = escapeHtmlAttr(config.cardTitle.trim() || 'Wichtel-Los');
  const eventLine = escapeHtmlAttr(config.eventLine.trim() || 'Weihnachtsfeier 2026');
  const fStart = Number.isInteger(config.damen.start) ? config.damen.start : 1;
  const fEnd = Number.isInteger(config.damen.end) ? config.damen.end : 6;
  const mStart = Number.isInteger(config.herren.start) ? config.herren.start : 1;
  const mEnd = Number.isInteger(config.herren.end) ? config.herren.end : 6;

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Weihnachtsfeier · QR-Lose Druckbogen (Lokal)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;700;900&display=swap" rel="stylesheet" />
  <script>
    (function () {
      try {
        var saved = localStorage.getItem("schaeffler-wichteln.theme");
        var dark = saved ? saved === "dark" : true;
        document.documentElement.dataset.theme = dark ? "dark" : "light";
      } catch (e) {
        document.documentElement.dataset.theme = "dark";
      }
    })();
  </script>
  <style>
    :root {
      --green: #00893D;
      --forest-100: #00603B;
      --emerald-dark: #3FC28A;
      --navy-100: #1C3F5E;
      --pigeon-60: #8AAEC6;
      --pigeon-20: #E4EDF5;
      --chili-100: #B4232C;
      --chili-50: #E58F93;
      --gold: #B8862D;
      --ink: #222926;
      --ink-muted: #5B6661;
      --carbon-80: #7A8680;
      --carbon-60: #9AA9A2;
      --carbon-40: #C4CEC9;
      --carbon-20: #DFE6E2;

      --workspace-bg: #F3F6F4;
      --topbar-bg: #FFFFFF;
      --surface: #FFFFFF;
      --input-bg: #FFFFFF;
      --text: var(--ink);
      --text-muted: var(--ink-muted);
      --accent-text: var(--forest-100);
      --hairline: var(--carbon-20);
      --card-line: var(--carbon-40);
      --input-border: #8E9C96;
      --error-text: var(--chili-100);
      --damen-surface: #FAF5F8;
      --damen-bar: #8E245C;
      --damen-accent: #8E245C;
      --damen-stroke: #C98AA9;
      --damen-fill: #F5E6EE;
      --damen-detail: #B8862D;
      --herren-surface: #F4F8FB;
      --herren-bar: #1C3F5E;
      --herren-accent: #1C3F5E;
      --herren-fill: #E4EDF5;
      --herren-detail: #B4232C;
      --switch-off: #C4CEC9;
      --dlg-url-bg: #F3F6F4;
    }
    [data-theme="dark"] {
      --workspace-bg: #0E1311;
      --topbar-bg: #000000;
      --surface: #161E1B;
      --input-bg: #1D2824;
      --text: #F2EFE9;
      --text-muted: #9AA9A2;
      --accent-text: var(--emerald-dark);
      --hairline: #26332E;
      --card-line: #32433C;
      --input-border: #445A51;
      --error-text: var(--chili-50);
      --gold: #DFB15B;
      --damen-surface: #1E171B;
      --damen-bar: #E08CB5;
      --damen-accent: #E08CB5;
      --damen-stroke: #B8799A;
      --damen-fill: #341F2B;
      --damen-detail: #DFB15B;
      --herren-surface: #141C24;
      --herren-bar: #7EB6D9;
      --herren-accent: #7EB6D9;
      --herren-fill: #1C2E3E;
      --herren-detail: #E58F93;
      --switch-off: #3A4B44;
      --dlg-url-bg: #1D2824;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Noto Sans", system-ui, -apple-system, sans-serif;
      background: var(--workspace-bg);
      color: var(--text);
      padding: 0 0 48px;
      line-height: 1.5;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible {
      outline: 2px solid var(--green);
      outline-offset: 2px;
    }
    .topbar {
      background: var(--topbar-bg);
      border-bottom: 1px solid var(--hairline);
      margin-bottom: 24px;
    }
    .topbar-inner {
      max-width: 210mm;
      margin: 0 auto;
      padding: 0 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .controls-brand { display: flex; align-items: center; gap: 14px; padding: 14px 0; }
    .controls-logo { width: 118px; height: auto; display: block; }
    .controls-divider { width: 1px; height: 24px; background: var(--hairline); }
    .controls-eyebrow {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--accent-text);
    }
    .controls-appname { font-size: 14px; font-weight: 400; color: var(--text); line-height: 1.2; }
    .theme-btn {
      width: 38px;
      height: 38px;
      padding: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      color: var(--text);
      border: 1px solid var(--card-line);
      border-radius: 4px;
      cursor: pointer;
    }
    .icon-sun { display: none; }
    [data-theme="dark"] .icon-moon { display: none; }
    [data-theme="dark"] .icon-sun { display: block; }
    .page-wrap { padding: 0 16px; }
    .controls {
      max-width: 210mm;
      margin: 0 auto 16px;
      background: var(--surface);
      border: 1px solid var(--card-line);
      border-radius: 8px;
      padding: 22px 24px;
    }
    .controls-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 4px;
    }
    .controls-meta { font-size: 12px; color: var(--text-muted); }
    .controls h1 { font-size: 22px; font-weight: 400; margin-bottom: 16px; color: var(--text); }
    .banner {
      display: none;
      border: 1px solid var(--error-text);
      border-radius: 6px;
      padding: 10px 14px;
      margin-bottom: 14px;
      font-size: 13px;
      color: var(--text);
    }
    .banner.visible { display: block; }
    .banner strong {
      color: var(--error-text);
      font-size: 11px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      display: block;
      margin-bottom: 2px;
    }
    .variant-columns {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      padding: 18px 0;
      margin: 16px 0 18px;
      border-top: 1px solid var(--hairline);
      border-bottom: 1px solid var(--hairline);
    }
    @media (max-width: 720px) { .variant-columns { grid-template-columns: 1fr; } }
    .variant-card {
      border: 1px solid var(--hairline);
      border-radius: 8px;
      background: var(--damen-surface);
      overflow: hidden;
      transition: opacity 0.15s ease;
    }
    .variant-card.is-herren { background: var(--herren-surface); }
    .variant-card.is-off { opacity: 0.72; }
    .variant-bar { height: 3px; background: var(--damen-bar); }
    .variant-card.is-herren .variant-bar { background: var(--herren-bar); }
    .variant-head {
      padding: 13px 16px 11px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }
    .variant-title-group { display: flex; align-items: center; gap: 10px; min-width: 0; }
    .variant-emblem { width: 24px; height: 24px; flex-shrink: 0; display: block; }
    .variant-name { font-size: 16px; font-weight: 400; color: var(--text); }
    .variant-right { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
    .variant-count {
      font-size: 12px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--damen-accent);
    }
    .variant-card.is-herren .variant-count { color: var(--herren-accent); }
    .switch {
      position: relative;
      display: inline-flex;
      align-items: center;
      width: 36px;
      height: 20px;
      cursor: pointer;
    }
    .switch input {
      position: absolute;
      inset: 0;
      opacity: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      cursor: pointer;
      z-index: 1;
    }
    .switch-track {
      position: relative;
      width: 36px;
      height: 20px;
      border-radius: 999px;
      background: var(--switch-off);
      transition: background-color 0.15s ease;
    }
    .switch-track::after {
      content: "";
      position: absolute;
      top: 2px;
      left: 2px;
      width: 16px;
      height: 16px;
      border-radius: 999px;
      background: #FFFFFF;
      transition: transform 0.15s ease;
    }
    .switch input:checked + .switch-track { background: var(--green); }
    .switch input:checked + .switch-track::after { transform: translateX(16px); }
    .switch input:focus-visible + .switch-track { outline: 2px solid var(--green); outline-offset: 2px; }
    .variant-inputs {
      padding: 0 16px 16px;
      display: grid;
      grid-template-columns: 74px 74px 1fr;
      gap: 10px;
      align-items: end;
      transition: opacity 0.15s ease;
    }
    .variant-card.is-off .variant-inputs { opacity: 0.45; }
    .variant-inputs label.field { font-size: 11px; color: var(--text-muted); }
    .variant-inputs input { width: 100%; min-width: 0; }
    .row { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 12px; align-items: end; }
    .row:last-child { margin-bottom: 0; }
    label.field { display: flex; flex-direction: column; font-size: 12px; font-weight: 700; gap: 4px; color: var(--text); }
    label.inline { display: inline-flex; align-items: center; gap: 7px; font-size: 13px; color: var(--text); cursor: pointer; }
    input[type="checkbox"] { width: 16px; height: 16px; accent-color: var(--green); }
    input[type="text"], input[type="url"], input[type="number"], select {
      font-family: inherit;
      font-size: 14px;
      color: var(--text);
      background: var(--input-bg);
      border: 1px solid var(--input-border);
      border-radius: 4px;
      padding: 0 10px;
      height: 36px;
      font-variant-numeric: tabular-nums;
    }
    input:disabled { opacity: 0.5; }
    .grow { flex: 1; min-width: 170px; }
    .btn-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      margin-top: 16px;
      padding-top: 14px;
      border-top: 1px solid var(--hairline);
    }
    button, a.btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      font-family: inherit;
      font-size: 14px;
      font-weight: 700;
      min-height: 38px;
      padding: 0 15px;
      border-radius: 4px;
      cursor: pointer;
      white-space: nowrap;
    }
    .btn-primary { background: var(--green); color: #FFFFFF; border: 1px solid var(--green); }
    .btn-primary:hover { opacity: 0.92; }
    .btn-secondary { background: var(--surface); color: var(--text); border: 1px solid var(--card-line); font-weight: 400; }
    .btn-secondary:hover { border-color: var(--green); }
    .btn-secondary:disabled { opacity: 0.5; cursor: not-allowed; }
    .btn-small { min-height: 30px; padding: 0 10px; font-size: 12px; }
    .print-note { font-size: 12px; color: var(--text-muted); margin-left: auto; }
    .summary-bar {
      max-width: 210mm;
      margin: 0 auto 16px;
      padding: 11px 16px;
      background: var(--surface);
      border: 1px solid var(--card-line);
      border-radius: 8px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 8px 16px;
      font-size: 13px;
      color: var(--text-muted);
      font-variant-numeric: tabular-nums;
    }
    .summary-bar strong { color: var(--text); }
    .sheets-wrap { width: 100%; overflow-x: auto; padding: 0 16px; }
    .sheets { display: flex; flex-direction: column; align-items: center; gap: 20px; min-width: 210mm; }
    .sheet {
      position: relative;
      width: 210mm;
      height: 296.5mm;
      background: #FFFFFF;
      color: #2C2C2C;
      border: 1px solid #C1C1C1;
      overflow: hidden;
      page-break-after: always;
      break-after: page;
    }
    .sheet:last-child { page-break-after: auto; break-after: auto; }
    .sheet-header {
      position: absolute;
      top: 13mm;
      left: 20mm;
      right: 20mm;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .sheet-eyebrow { font-size: 7.6pt; letter-spacing: 0.13em; text-transform: uppercase; color: #646464; }
    .sheet-eyebrow strong { color: #00603B; font-weight: 700; margin-right: 4px; }
    .sheet-logo { width: 30mm; height: auto; display: block; }
    .ticket-grid { position: absolute; top: 27mm; left: 20mm; right: 20mm; height: 239mm; display: grid; gap: 5mm; }
    .ticket-grid.cols-3 { grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(3, 76mm); }
    .ticket-grid.cols-2 { grid-template-columns: repeat(2, 1fr); grid-template-rows: repeat(3, 76mm); }
    .ticket-grid.cols-herma {
      top: 21.5mm;
      left: 10.3mm;
      right: auto;
      width: 193.04mm;
      height: 253.98mm;
      grid-template-columns: repeat(2, 96.52mm);
      grid-template-rows: repeat(6, 42.33mm);
      gap: 0;
    }
    .t-herma-guide {
      position: absolute;
      top: 7mm;
      left: 10.3mm;
      right: 10.3mm;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 7.4pt;
      color: #646464;
      letter-spacing: 0.04em;
    }
    .t-herma-guide strong { color: #00603B; font-weight: 700; }
    .t-herma-cell {
      width: 96.52mm;
      height: 42.33mm;
      padding: 1.8mm 2.2mm;
      border: 0.2mm dashed #D5DCD8;
      box-sizing: border-box;
      display: flex;
    }
    .ticket {
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 100%;
      padding: 0;
      background: #FFFFFF;
      border: 0.3mm dashed #C98AA9;
      border-radius: 1.2mm;
      overflow: hidden;
      position: relative;
      cursor: pointer;
      text-align: left;
      font-weight: 400;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .cols-herma .ticket { border: 0.3mm solid #DFB7CB; border-radius: 1.4mm; }
    .ticket.is-herren { border-color: #8AAEC6; }
    .cols-herma .ticket.is-herren { border-color: #B4CBE0; }
    .ticket:hover { border-color: #8E245C; }
    .ticket.is-herren:hover { border-color: #1C3F5E; }
    .t-fill-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
      pointer-events: none;
      z-index: 0;
    }
    .t-band { position: relative; background: #F5E6EE; border-bottom: 0.3mm solid #DFB7CB; height: 10.2mm; width: 100%; flex-shrink: 0; overflow: hidden; }
    .ticket.is-herren .t-band { background: #E4EDF5; border-bottom-color: #B4CBE0; }
    .cols-herma .t-band { height: 7.4mm; }
    .t-band-inner { position: relative; z-index: 1; height: 100%; display: flex; align-items: center; justify-content: space-between; gap: 2mm; padding: 0 3.2mm; }
    .cols-2 .t-band-inner { padding: 0 4.5mm; }
    .cols-herma .t-band-inner { padding: 0 3mm; }
    .t-band-group {
      font-size: 7.4pt;
      font-weight: 900;
      line-height: 1;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #8E245C;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .cols-2 .t-band-group { font-size: 8.2pt; }
    .cols-herma .t-band-group { font-size: 6.8pt; }
    .ticket.is-herren .t-band-group { color: #1C3F5E; }
    .t-band-tag {
      display: inline-flex;
      align-items: center;
      gap: 1.2mm;
      font-size: 5.8pt;
      font-weight: 700;
      line-height: 1;
      letter-spacing: 0.11em;
      text-transform: uppercase;
      color: #7A4B63;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .cols-2 .t-band-tag { font-size: 6.4pt; }
    .cols-herma .t-band-tag { font-size: 5.4pt; }
    .ticket.is-herren .t-band-tag { color: #48647D; }
    .t-band-star { width: 2.3mm; height: 2.3mm; display: block; flex-shrink: 0; }
    .cols-herma .t-band-star { width: 2mm; height: 2mm; }
    .t-marker { position: absolute; left: 3.2mm; bottom: 0; width: 12mm; height: 1.2mm; z-index: 2; display: block; }
    .cols-3 .t-body {
      flex: 1;
      width: 100%;
      padding: 3.2mm 3.2mm 4.2mm;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      text-align: center;
    }
    .cols-3 .t-head-row {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5mm;
      text-align: left;
      padding: 0 0.5mm;
    }
    .cols-3 .t-head-text { min-width: 0; flex: 1; }
    .cols-3 .t-icon-mini { width: 7.5mm; height: 7.5mm; flex-shrink: 0; display: block; }
    .cols-3 .t-qr { width: 37mm; height: 37mm; margin: auto 0; flex-shrink: 0; }
    .cols-2 .t-band { height: 11.4mm; }
    .cols-2 .t-marker { width: 16mm; height: 1.3mm; left: 4.5mm; }
    .cols-herma .t-marker { left: 3mm; width: 13mm; height: 1mm; }
    .cols-2 .t-body {
      flex: 1;
      width: 100%;
      padding: 4mm 4.5mm 3.5mm;
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 4.5mm;
      text-align: left;
    }
    .cols-2 .t-qr { width: 44mm; height: 44mm; flex-shrink: 0; }
    .cols-2 .t-meta { display: flex; flex-direction: column; justify-content: center; gap: 1.8mm; min-width: 0; }
    .cols-2 .t-art { width: 15mm; height: 16mm; display: block; margin-bottom: 0.5mm; }
    .cols-herma .t-body {
      flex: 1;
      width: 100%;
      padding: 1.5mm 3mm;
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 3.2mm;
      text-align: left;
    }
    .cols-herma .t-qr { width: 27mm; height: 27mm; flex-shrink: 0; }
    .cols-herma .t-herma-meta {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 0.7mm;
    }
    .cols-herma .t-herma-emblem {
      width: 11.5mm;
      height: 11.5mm;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .cols-herma .t-herma-emblem svg { width: 100%; height: 100%; display: block; }
    .t-qr svg { width: 100%; height: 100%; display: block; }
    .t-eyebrow {
      font-size: 6.1pt;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #8E245C;
      line-height: 1.25;
    }
    .cols-3 .t-eyebrow {
      font-size: 5.8pt;
      letter-spacing: 0.06em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .cols-herma .t-eyebrow {
      font-size: 5.6pt;
      letter-spacing: 0.08em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .ticket.is-herren .t-eyebrow { color: #1C3F5E; }
    .t-title { font-size: 9.8pt; font-weight: 400; color: #2C2C2C; line-height: 1.2; }
    .cols-2 .t-title { font-size: 11.8pt; }
    .cols-herma .t-title { font-size: 11pt; font-weight: 700; color: #222926; line-height: 1.15; }
    .t-ref { position: absolute; right: 2.6mm; bottom: 1.6mm; font-family: Consolas, ui-monospace, monospace; font-size: 6.4pt; color: #838383; }
    .cols-herma .t-ref { right: 2.8mm; bottom: 1.3mm; font-size: 5.8pt; }
    .ticket.is-gift-tag { cursor: default; }
    .ticket.is-gift-tag:hover { border-color: #C98AA9; }
    .ticket.is-gift-tag.is-herren:hover { border-color: #8AAEC6; }
    .t-gift-body {
      flex: 1;
      width: 100%;
      padding: 3.4mm 3.6mm 3.8mm;
      display: flex;
      flex-direction: column;
      align-items: stretch;
      justify-content: space-between;
      gap: 2mm;
      text-align: center;
    }
    .cols-herma .t-gift-body {
      padding: 2mm 3.2mm;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 3mm;
      text-align: left;
    }
    .t-gift-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5mm;
      text-align: left;
    }
    .cols-herma .t-gift-head {
      flex: 1;
      min-width: 0;
      justify-content: flex-start;
      gap: 2.5mm;
    }
    .t-gift-plate {
      position: relative;
      flex: 1;
      border-radius: 1.8mm;
      background: #F5E6EE;
      border: 0.3mm solid rgba(142, 36, 92, 0.22);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .cols-herma .t-gift-plate {
      flex: 0 0 28mm;
      height: 24mm;
    }
    .ticket.is-herren .t-gift-plate { background: #E4EDF5; border-color: rgba(28, 63, 94, 0.22); }
    .t-gift-caption {
      position: relative;
      z-index: 1;
      font-size: 5.5pt;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #8E245C;
      margin-bottom: 0.8mm;
    }
    .ticket.is-herren .t-gift-caption { color: #1C3F5E; }
    .t-gift-num {
      position: relative;
      z-index: 1;
      font-size: 40pt;
      font-weight: 900;
      line-height: 0.95;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
      color: #8E245C;
    }
    .cols-2 .t-gift-num { font-size: 46pt; }
    .cols-herma .t-gift-num { font-size: 24pt; }
    .ticket.is-herren .t-gift-num { color: #1C3F5E; }
    .t-gift-sub { font-size: 6.2pt; letter-spacing: 0.04em; color: #5B6661; text-align: center; }
    .cols-herma .t-gift-sub { display: none; }
    .sheet-footer { position: absolute; top: 273mm; left: 20mm; right: 20mm; display: flex; justify-content: space-between; font-size: 7.6pt; color: #646464; }
    .sheet-page strong { color: #2C2C2C; font-weight: 700; }
    .sheet-legal { position: absolute; top: 280.5mm; left: 20mm; right: 20mm; text-align: right; font-size: 7pt; color: #838383; }
    dialog {
      margin: auto;
      background: var(--surface);
      color: var(--text);
      border: 1px solid var(--card-line);
      border-radius: 8px;
      padding: 0;
      overflow: hidden;
      max-width: 540px;
      width: calc(100% - 32px);
    }
    dialog::backdrop { background: rgba(0, 0, 0, 0.55); }
    .dlg-bar { height: 3px; width: 100%; background: var(--damen-bar); }
    dialog.is-herren .dlg-bar { background: var(--herren-bar); }
    .dlg-inner { padding: 24px; }
    .dlg-eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--damen-accent); margin-bottom: 4px; }
    dialog.is-herren .dlg-eyebrow { color: var(--herren-accent); }
    .dlg-title { font-size: 20px; font-weight: 400; margin-bottom: 14px; color: var(--text); }
    .dlg-qr-preview { width: 184px; height: 184px; margin: 0 auto 16px; border: 1px solid var(--card-line); border-radius: 4px; padding: 8px; background: #FFFFFF; }
    .dlg-qr-preview svg { width: 100%; height: 100%; display: block; }
    .dlg-url-box { display: flex; align-items: center; gap: 8px; background: var(--dlg-url-bg); border: 1px solid var(--hairline); border-radius: 4px; padding: 8px 10px; margin-bottom: 18px; }
    .dlg-pre { font-family: Consolas, ui-monospace, monospace; font-size: 12px; color: var(--text); word-break: break-all; white-space: pre-wrap; flex: 1; }
    .dlg-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
    @media print {
      @page { size: A4 portrait; margin: 0; }
      :root, [data-theme="dark"], html, body {
        color-scheme: light !important;
        --page-bg: #FFFFFF !important;
        --workspace-bg: #FFFFFF !important;
        --surface: #FFFFFF !important;
        background: #FFFFFF !important;
        background-color: #FFFFFF !important;
        color: #2C2C2C !important;
        padding: 0 !important;
        margin: 0 !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      *, *::before, *::after {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      .topbar, .page-wrap, .t-herma-guide { display: none !important; }
      .sheets-wrap, .sheets {
        background: #FFFFFF !important;
        background-color: #FFFFFF !important;
        overflow: visible !important;
        padding: 0 !important;
        margin: 0 !important;
        gap: 0 !important;
      }
      .sheet { background: #FFFFFF !important; border: none !important; margin: 0 !important; }
      .t-herma-cell { border-color: transparent !important; }
      .ticket:hover { border-color: #C98AA9 !important; }
      .ticket.is-herren:hover { border-color: #8AAEC6 !important; }
      .cols-herma .ticket:hover { border-color: #DFB7CB !important; }
      .cols-herma .ticket.is-herren:hover { border-color: #B4CBE0 !important; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="controls-brand">
        <img id="ctrlLogo" alt="Schaeffler" class="controls-logo" width="560" height="64" />
        <div class="controls-divider" aria-hidden="true"></div>
        <div>
          <div class="controls-eyebrow">Weihnachtsfeier</div>
          <div class="controls-appname">Wichteln</div>
        </div>
      </div>
      <button class="theme-btn" id="themeToggle" type="button" aria-label="Farbschema wechseln" title="Hell / Dunkel wechseln">
        <svg class="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
        <svg class="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
      </button>
    </div>
  </header>

  <div class="page-wrap">
    <section class="controls">
      <div class="controls-head">
        <div class="controls-eyebrow">Weihnachtsfeier · Lokaler QR-Druckbogen-Generator</div>
        <span class="controls-meta">A4 Hochformat · Offline-QR · Keine Datenspeicherung</span>
      </div>

      <h1>Wichtel-Lose für GitHub Pages erzeugen</h1>

      <div class="banner" id="urlWarn" role="status">
        <strong>Platzhalter-URL aktiv</strong>
        Trage zuerst deine echte GitHub-Pages-URL ein, bevor du den Druckbogen ausdruckst.
      </div>
      <div class="banner" id="errorBanner" role="alert">
        <strong>Eingabe prüfen</strong>
        <span id="errorText"></span>
      </div>

      <div class="row">
        <label class="field grow">
          Deine GitHub-Pages-URL (zeigt auf die hochgeladene index.html)
          <input id="baseUrl" type="url" value="${baseUrl}" />
        </label>
        <label class="field">
          Format pro A4-Seite
          <select id="qrLayout">
            <option value="herma97x42"${config.layout === 'herma97x42' ? ' selected' : ''}>HERMA 97 × 42,3 mm (12 Etiketten · 2 × 6)</option>
            <option value="3x3"${config.layout === '3x3' ? ' selected' : ''}>9 Lose (3 × 3 · QR 37 mm)</option>
            <option value="2x3"${config.layout === '2x3' ? ' selected' : ''}>6 Karten (2 × 3 · QR 44 mm)</option>
          </select>
        </label>
      </div>

      <div class="variant-columns">
        <div class="variant-card" id="damenCard">
          <div class="variant-bar"></div>
          <div class="variant-head">
            <div class="variant-title-group">
              <svg class="variant-emblem" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <polygon points="12,2.5 14.3,9.5 21.5,12 14.3,14.5 12,21.5 9.7,14.5 2.5,12 9.7,9.5" fill="var(--damen-fill)" stroke="var(--damen-accent)" stroke-width="1.4" stroke-linejoin="round"/>
                <path d="M6.8 6.8l10.4 10.4M17.2 6.8L6.8 17.2" stroke="var(--damen-stroke)" stroke-width="1.15" stroke-linecap="round"/>
                <circle cx="12" cy="12" r="2.2" fill="var(--damen-detail)"/>
              </svg>
              <span class="variant-name">Damen</span>
            </div>
            <div class="variant-right">
              <span class="variant-count" id="fCount">6 Lose</span>
              <label class="switch">
                <input id="fEnabled" type="checkbox" role="switch" aria-label="Variante Damen"${config.damen.enabled ? ' checked' : ''} />
                <span class="switch-track"></span>
              </label>
            </div>
          </div>
          <div class="variant-inputs">
            <label class="field">
              Von Nr.
              <input id="fStart" type="number" value="${fStart}" min="1" max="4999" />
            </label>
            <label class="field">
              Bis Nr.
              <input id="fEnd" type="number" value="${fEnd}" min="1" max="4999" />
            </label>
            <label class="field">
              Beschriftung auf Los
              <input id="fLabel" type="text" value="${fLabel}" />
            </label>
          </div>
        </div>

        <div class="variant-card is-herren" id="herrenCard">
          <div class="variant-bar"></div>
          <div class="variant-head">
            <div class="variant-title-group">
              <svg class="variant-emblem" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <polygon points="12,5 17.5,12.5 12,12.5" fill="var(--herren-fill)"/>
                <polygon points="12,10.5 20,19 12,19" fill="var(--herren-fill)"/>
                <polygon points="12,5 6.5,12.5 17.5,12.5" stroke="var(--herren-accent)" stroke-width="1.35" stroke-linejoin="round"/>
                <polyline points="8.5,12.5 4,19 20,19 15.5,12.5" stroke="var(--herren-accent)" stroke-width="1.35" stroke-linejoin="round"/>
                <rect x="10.4" y="19" width="3.2" height="3" stroke="var(--herren-accent)" stroke-width="1.25"/>
                <path d="M12 1.5v2.4M10.8 2.7h2.4" stroke="var(--gold)" stroke-width="1.3" stroke-linecap="round"/>
                <circle cx="9.8" cy="16.2" r="1.25" fill="var(--herren-detail)"/>
              </svg>
              <span class="variant-name">Herren</span>
            </div>
            <div class="variant-right">
              <span class="variant-count" id="mCount">6 Lose</span>
              <label class="switch">
                <input id="mEnabled" type="checkbox" role="switch" aria-label="Variante Herren"${config.herren.enabled ? ' checked' : ''} />
                <span class="switch-track"></span>
              </label>
            </div>
          </div>
          <div class="variant-inputs">
            <label class="field">
              Von Nr.
              <input id="mStart" type="number" value="${mStart}" min="1" max="4999" />
            </label>
            <label class="field">
              Bis Nr.
              <input id="mEnd" type="number" value="${mEnd}" min="1" max="4999" />
            </label>
            <label class="field">
              Beschriftung auf Los
              <input id="mLabel" type="text" value="${mLabel}" />
            </label>
          </div>
        </div>
      </div>

      <div class="row">
        <label class="field grow">
          Titel auf jedem Los
          <input id="qrCardTitle" type="text" value="${cardTitle}" />
        </label>
        <label class="field grow">
          Anlass-Zeile
          <input id="qrEventLine" type="text" value="${eventLine}" />
        </label>
      </div>

      <div class="row">
        <label class="inline">
          <input id="qrShuffle" type="checkbox"${config.shuffle ? ' checked' : ''} />
          Nummern je Variante mischen (Blind-Ziehung)
        </label>
        <label class="inline">
          <input id="qrShowRef" type="checkbox"${config.showRef ? ' checked' : ''} />
          Lösungsnummer klein unten rechts drucken (für Orga)
        </label>
        <label class="inline">
          <input id="qrSplitGender" type="checkbox"${config.splitGender ? ' checked' : ''} />
          Herren auf neuer A4-Seite beginnen
        </label>
        <label class="inline">
          <input id="qrGiftTags" type="checkbox"${config.includeGiftTags ? ' checked' : ''} />
          Passende Geschenk-Etiketten (Nr. 1–N) für Geschenke mitdrucken
        </label>
      </div>

      <div class="btn-row">
        <button class="btn-primary" id="qrGenBtn" type="button">Neu mischen / Aktualisieren</button>
        <button class="btn-secondary" id="qrPrintBtn" type="button">Drucken / Als PDF speichern</button>
        <button class="btn-secondary" id="qrCsvBtn" type="button">Orga-Kontrollliste (.csv)</button>
        <span class="print-note">Im Druckdialog „Skalierung: 100 %“ und „Ränder: Keine“ wählen — Farben werden automatisch mitgedruckt.</span>
      </div>
    </section>

    <div class="summary-bar" id="summaryBar"></div>
  </div>
  <div class="sheets-wrap"><main id="sheets" class="sheets"></main></div>

  <dialog id="qrPreviewDialog">
    <div class="dlg-bar" aria-hidden="true"></div>
    <div class="dlg-inner">
      <div class="dlg-eyebrow" id="qrDlgEyebrow">Los-Vorschau</div>
      <h2 class="dlg-title" id="qrDlgTitle">Wichtel-Los</h2>
      <div class="dlg-qr-preview" id="qrDlgSvg"></div>
      <div class="dlg-url-box">
        <pre class="dlg-pre" id="qrDlgUrl"></pre>
        <button class="btn-secondary btn-small" id="qrDlgCopy" type="button">Kopieren</button>
      </div>
      <div class="dlg-actions">
        <a class="btn btn-primary" id="qrDlgLiveTest" href="#" target="_blank" rel="noopener">Live-Link öffnen</a>
        <a class="btn btn-secondary" id="qrDlgLocalTest" href="#" target="_blank" rel="noopener">Lokal testen</a>
        <button class="btn btn-secondary" id="qrDlgDownload" type="button">PNG speichern</button>
        <button class="btn btn-secondary" id="qrDlgClose" type="button">Schließen</button>
      </div>
    </div>
  </dialog>

  <script>
    var LOGO_DATA_URI = "${SCHAEFFLER_LOGO_DATA_URI}";
    document.getElementById("ctrlLogo").src = LOGO_DATA_URI;

    var STORAGE_KEY = "schaeffler-wichteln.local-generator.v2";
    var LEGACY_STORAGE_KEY = "schaeffler-wichteln.local-generator.v1";
    var MOD = 1048576, MULT = 618033, XOR_KEY = 0x5A3C7;
    function encodeTicket(groupIdx, num) {
      var val = groupIdx * 5000 + num;
      var checksum = (val * 37 + 13) % 97;
      var packed = val * 100 + checksum;
      var mixed = ((packed * MULT) % MOD) ^ XOR_KEY;
      return mixed.toString(36).padStart(4, "0");
    }

    var QR = (function () {
      var TABLE_M = {
        1: [26,10,1,16,0,0,[]], 2: [44,16,1,28,0,0,[6,18]], 3: [70,26,1,44,0,0,[6,22]],
        4: [100,18,2,32,0,0,[6,26]], 5: [134,24,2,43,0,0,[6,30]], 6: [172,16,4,27,0,0,[6,34]],
        7: [196,18,4,31,0,0,[6,22,38]], 8: [242,22,2,38,2,39,[6,24,42]],
        9: [292,22,3,36,2,37,[6,26,46]], 10: [346,26,4,43,1,44,[6,28,50]]
      };
      var VERSION_BITS = { 7: 0x07C94, 8: 0x085BC, 9: 0x09A99, 10: 0x0A4D3 };
      var FORMAT_BITS_M = [0x5412,0x5125,0x5E7C,0x5B4B,0x45F9,0x40CE,0x4F97,0x4AA0];
      var GF_EXP = new Uint8Array(512), GF_LOG = new Uint8Array(256), x = 1;
      for (var i = 0; i < 255; i++) { GF_EXP[i] = x; GF_LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11D; }
      for (var j = 255; j < 512; j++) GF_EXP[j] = GF_EXP[j - 255];
      function gfMul(a, b) { return (a === 0 || b === 0) ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]]; }
      function rsRemainder(data, ecLen) {
        var poly = [1];
        for (var i = 0; i < ecLen; i++) {
          var nxt = new Array(poly.length + 1).fill(0);
          for (var j = 0; j < poly.length; j++) { nxt[j] ^= poly[j]; nxt[j + 1] ^= gfMul(poly[j], GF_EXP[i]); }
          poly = nxt;
        }
        var rem = data.concat(new Array(ecLen).fill(0));
        for (var k = 0; k < data.length; k++) {
          var coef = rem[k];
          if (coef !== 0) for (var m = 1; m < poly.length; m++) rem[k + m] ^= gfMul(poly[m], coef);
        }
        return rem.slice(data.length);
      }
      function maskFn(m, r, c) {
        switch (m) {
          case 0: return (r + c) % 2 === 0; case 1: return r % 2 === 0; case 2: return c % 3 === 0;
          case 3: return (r + c) % 3 === 0; case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
          case 5: return ((r * c) % 2 + (r * c) % 3) === 0; case 6: return (((r * c) % 2 + (r * c) % 3) % 2) === 0;
          default: return (((r + c) % 2 + (r * c) % 3) % 2) === 0;
        }
      }
      function minVersion(text) {
        var raw = new TextEncoder().encode(text);
        for (var v = 1; v <= 10; v++) {
          var row = TABLE_M[v], cap = row[2] * row[3] + row[4] * row[5], cb = v <= 9 ? 8 : 16;
          if (4 + cb + raw.length * 8 <= cap * 8) return v;
        }
        throw new Error("Die URL ist zu lang für einen QR-Code (maximal 213 Zeichen).");
      }
      function encode(text, forcedMinVer) {
        var raw = new TextEncoder().encode(text), ver = Math.max(minVersion(text), forcedMinVer || 1);
        var spec = TABLE_M[ver], ecLen = spec[1], g1b = spec[2], g1d = spec[3], g2b = spec[4], g2d = spec[5], aligns = spec[6];
        var dataCap = g1b * g1d + g2b * g2d, countBits = ver <= 9 ? 8 : 16, bits = [];
        function pushBits(val, n) { for (var b = n - 1; b >= 0; b--) bits.push((val >> b) & 1); }
        pushBits(4, 4); pushBits(raw.length, countBits);
        for (var i = 0; i < raw.length; i++) pushBits(raw[i], 8);
        pushBits(0, Math.min(4, dataCap * 8 - bits.length));
        while (bits.length % 8 !== 0) bits.push(0);
        var dataCw = [];
        for (var i2 = 0; i2 < bits.length; i2 += 8) {
          var byteVal = 0; for (var b2 = 0; b2 < 8; b2++) byteVal = (byteVal << 1) | bits[i2 + b2];
          dataCw.push(byteVal);
        }
        var pad = [0xEC, 0x11], pi = 0; while (dataCw.length < dataCap) dataCw.push(pad[pi++ & 1]);
        var blocksData = [], blocksEc = [], idx = 0;
        for (var a = 0; a < g1b; a++) { var blk1 = dataCw.slice(idx, idx + g1d); idx += g1d; blocksData.push(blk1); blocksEc.push(rsRemainder(blk1, ecLen)); }
        for (var b = 0; b < g2b; b++) { var blk2 = dataCw.slice(idx, idx + g2d); idx += g2d; blocksData.push(blk2); blocksEc.push(rsRemainder(blk2, ecLen)); }
        var finalCw = [], maxD = Math.max(g1d, g2d);
        for (var d = 0; d < maxD; d++) for (var bi = 0; bi < blocksData.length; bi++) if (d < blocksData[bi].length) finalCw.push(blocksData[bi][d]);
        for (var e = 0; e < ecLen; e++) for (var bi2 = 0; bi2 < blocksEc.length; bi2++) finalCw.push(blocksEc[bi2][e]);
        var size = ver * 4 + 17;
        var mat = Array.from({ length: size }, function () { return new Uint8Array(size); });
        var isFunc = Array.from({ length: size }, function () { return new Uint8Array(size); });
        function setFunc(r, c, val) { if (r >= 0 && r < size && c >= 0 && c < size) { mat[r][c] = val ? 1 : 0; isFunc[r][c] = 1; } }
        [[0,0],[0,size-7],[size-7,0]].forEach(function (pos) {
          for (var dr = -1; dr <= 7; dr++) for (var dc = -1; dc <= 7; dc++) {
            var inO = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
            setFunc(pos[0] + dr, pos[1] + dc, inO && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)));
          }
        });
        for (var t = 8; t < size - 8; t++) { setFunc(6, t, t % 2 === 0); setFunc(t, 6, t % 2 === 0); }
        for (var ia = 0; ia < aligns.length; ia++) for (var ja = 0; ja < aligns.length; ja++) {
          if ((ia === 0 && ja === 0) || (ia === 0 && ja === aligns.length - 1) || (ia === aligns.length - 1 && ja === 0)) continue;
          for (var adr = -2; adr <= 2; adr++) for (var adc = -2; adc <= 2; adc++) setFunc(aligns[ia] + adr, aligns[ja] + adc, Math.max(Math.abs(adr), Math.abs(adc)) !== 1);
        }
        for (var fi = 0; fi < 9; fi++) if (fi !== 6) { setFunc(8, fi, 0); setFunc(fi, 8, 0); }
        for (var fi2 = 0; fi2 < 8; fi2++) { setFunc(8, size - 1 - fi2, 0); setFunc(size - 1 - fi2, 8, 0); }
        setFunc(size - 8, 8, 1);
        if (ver >= 7) {
          var vbits = VERSION_BITS[ver];
          for (var vi = 0; vi < 18; vi++) { var vbit = (vbits >> vi) & 1, vr = Math.floor(vi / 3), vc = size - 11 + (vi % 3); setFunc(vr, vc, vbit); setFunc(vc, vr, vbit); }
        }
        var dataBits = [];
        for (var cw = 0; cw < finalCw.length; cw++) for (var kb = 7; kb >= 0; kb--) dataBits.push((finalCw[cw] >> kb) & 1);
        var bitIdx = 0, up = true;
        for (var col = size - 1; col > 0; col -= 2) {
          if (col === 6) col--;
          for (var step = 0; step < size; step++) {
            var r = up ? (size - 1 - step) : step;
            for (var dcol = 0; dcol < 2; dcol++) {
              var c = col - dcol;
              if (!isFunc[r][c]) { mat[r][c] = bitIdx < dataBits.length ? dataBits[bitIdx] : 0; bitIdx++; }
            }
          }
          up = !up;
        }
        var coords1 = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
        var coords2 = [[size-1,8],[size-2,8],[size-3,8],[size-4,8],[size-5,8],[size-6,8],[size-7,8],[8,size-8],[8,size-7],[8,size-6],[8,size-5],[8,size-4],[8,size-3],[8,size-2],[8,size-1]];
        var pat1 = [1,0,1,1,1,0,1,0,0,0,0], pat2 = [0,0,0,0,1,0,1,1,1,0,1];
        function penalty(g) {
          var sc = 0, darkCount = 0;
          for (var r = 0; r < size; r++) {
            var run = 1;
            for (var c = 0; c < size; c++) {
              darkCount += g[r][c];
              if (c > 0) { if (g[r][c] === g[r][c - 1]) { run++; if (run === 5) sc += 3; else if (run > 5) sc += 1; } else run = 1; }
              if (r < size - 1 && c < size - 1 && g[r][c] === g[r][c+1] && g[r][c] === g[r+1][c] && g[r][c] === g[r+1][c+1]) sc += 3;
            }
            for (var c2 = 0; c2 <= size - 11; c2++) {
              var m1 = true, m2 = true;
              for (var k = 0; k < 11; k++) { if (g[r][c2+k] !== pat1[k]) m1 = false; if (g[r][c2+k] !== pat2[k]) m2 = false; }
              if (m1 || m2) sc += 40;
            }
          }
          for (var cc = 0; cc < size; cc++) {
            var runC = 1;
            for (var rr = 1; rr < size; rr++) { if (g[rr][cc] === g[rr-1][cc]) { runC++; if (runC === 5) sc += 3; else if (runC > 5) sc += 1; } else runC = 1; }
            for (var rr2 = 0; rr2 <= size - 11; rr2++) {
              var m3 = true, m4 = true;
              for (var k2 = 0; k2 < 11; k2++) { if (g[rr2+k2][cc] !== pat1[k2]) m3 = false; if (g[rr2+k2][cc] !== pat2[k2]) m4 = false; }
              if (m3 || m4) sc += 40;
            }
          }
          return sc + Math.floor(Math.abs(darkCount * 100 / (size * size) - 50) / 5) * 10;
        }
        var bestGrid = null, bestScore = 1e9;
        for (var m = 0; m < 8; m++) {
          var g = Array.from({ length: size }, function (_, rr) {
            var rowOut = new Uint8Array(size);
            for (var cc = 0; cc < size; cc++) rowOut[cc] = mat[rr][cc] ^ ((!isFunc[rr][cc] && maskFn(m, rr, cc)) ? 1 : 0);
            return rowOut;
          });
          var fb = FORMAT_BITS_M[m];
          for (var p = 0; p < 15; p++) { var bit = (fb >> (14 - p)) & 1; g[coords1[p][0]][coords1[p][1]] = bit; g[coords2[p][0]][coords2[p][1]] = bit; }
          var s = penalty(g);
          if (s < bestScore) { bestScore = s; bestGrid = g; }
        }
        return bestGrid;
      }
      function toSvg(grid, quiet) {
        var q = quiet || 4, sz = grid.length, full = sz + q * 2, parts = [];
        for (var r = 0; r < sz; r++) for (var c = 0; c < sz; c++) if (grid[r][c]) parts.push("M" + (c + q) + "," + (r + q) + "h1v1h-1z");
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + full + ' ' + full + '" shape-rendering="crispEdges" role="img" aria-label="QR-Code"><rect width="' + full + '" height="' + full + '" fill="#FFFFFF"/><path d="' + parts.join("") + '" fill="#000000"/></svg>';
      }
      function downloadPng(grid, filename) {
        var q = 4, sz = grid.length, full = sz + q * 2, scale = Math.max(8, Math.floor(600 / full));
        var canvas = document.createElement("canvas");
        canvas.width = full * scale; canvas.height = full * scale;
        var ctx = canvas.getContext("2d");
        ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#000000";
        for (var r = 0; r < sz; r++) for (var c = 0; c < sz; c++) if (grid[r][c]) ctx.fillRect((c + q) * scale, (r + q) * scale, scale, scale);
        var a = document.createElement("a"); a.href = canvas.toDataURL("image/png"); a.download = filename; a.click();
      }
      return { minVersion: minVersion, encode: encode, toSvg: toSvg, downloadPng: downloadPng };
    })();

    var damenArtLarge = '<svg class="t-art" viewBox="0 0 46 48" fill="none" aria-hidden="true"><circle cx="23" cy="24" r="17" stroke="#C98AA9" stroke-width="1.3" stroke-dasharray="3 2.5"/><polygon points="23,8 26.8,19.2 38,24 26.8,28.8 23,40 19.2,28.8 8,24 19.2,19.2" fill="#F5E6EE" stroke="#8E245C" stroke-width="1.4" stroke-linejoin="round"/><path d="M14 15l18 18M32 15L14 33" stroke="#C98AA9" stroke-width="1.3" stroke-linecap="round"/><circle cx="23" cy="24" r="2.8" fill="#B8862D"/><circle cx="23" cy="5.5" r="1.5" fill="#B8862D"/><circle cx="23" cy="42.5" r="1.5" fill="#B8862D"/><circle cx="4.5" cy="24" r="1.5" fill="#00893D"/><circle cx="41.5" cy="24" r="1.5" fill="#00893D"/></svg>';
    var damenIconMini = '<svg class="t-icon-mini" viewBox="0 0 24 24" fill="none" aria-hidden="true"><polygon points="12,2.5 14.3,9.5 21.5,12 14.3,14.5 12,21.5 9.7,14.5 2.5,12 9.7,9.5" fill="#F5E6EE" stroke="#8E245C" stroke-width="1.3" stroke-linejoin="round"/><path d="M6.8 6.8l10.4 10.4M17.2 6.8L6.8 17.2" stroke="#C98AA9" stroke-width="1.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2.1" fill="#B8862D"/></svg>';
    var herrenArtLarge = '<svg class="t-art" viewBox="0 0 46 48" fill="none" aria-hidden="true"><polygon points="23,9 33,22 23,22" fill="#E4EDF5"/><polygon points="23,17 37,32 23,32" fill="#E4EDF5"/><polygon points="23,25 41,41 23,41" fill="#E4EDF5"/><polygon points="23,9 13,22 33,22" stroke="#1C3F5E" stroke-width="1.4" stroke-linejoin="round"/><polyline points="16,22 9,32 37,32 30,22" stroke="#1C3F5E" stroke-width="1.4" stroke-linejoin="round"/><polyline points="13,32 5,41 41,41 33,32" stroke="#1C3F5E" stroke-width="1.4" stroke-linejoin="round"/><rect x="20" y="41" width="6" height="5.5" stroke="#1C3F5E" stroke-width="1.4"/><path d="M23 2.5v5M20.5 5h5" stroke="#B8862D" stroke-width="1.5" stroke-linecap="round"/><circle cx="18" cy="28" r="1.6" fill="#B4232C"/><circle cx="29" cy="36.5" r="1.6" fill="#B8862D"/><circle cx="16" cy="37" r="1.5" fill="#00893D"/></svg>';
    var herrenIconMini = '<svg class="t-icon-mini" viewBox="0 0 24 24" fill="none" aria-hidden="true"><polygon points="12,5 17.5,12.5 12,12.5" fill="#E4EDF5"/><polygon points="12,10.5 20,19 12,19" fill="#E4EDF5"/><polygon points="12,5 6.5,12.5 17.5,12.5" stroke="#1C3F5E" stroke-width="1.3" stroke-linejoin="round"/><polyline points="8.5,12.5 4,19 20,19 15.5,12.5" stroke="#1C3F5E" stroke-width="1.3" stroke-linejoin="round"/><rect x="10.4" y="19" width="3.2" height="3" stroke="#1C3F5E" stroke-width="1.2"/><path d="M12 1.5v2.4M10.8 2.7h2.4" stroke="#B8862D" stroke-width="1.2" stroke-linecap="round"/><circle cx="9.8" cy="16.2" r="1.2" fill="#B4232C"/></svg>';

    var qrPreviewDialog = document.getElementById("qrPreviewDialog");
    var activePreview = null;
    var lastPages = [];

    function escapeHtml(str) {
      return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
    function showError(msg) {
      var banner = document.getElementById("errorBanner");
      var hasErr = Boolean(msg);
      document.getElementById("errorText").textContent = msg || "";
      banner.classList.toggle("visible", hasErr);
      document.getElementById("qrPrintBtn").disabled = hasErr;
      document.getElementById("qrCsvBtn").disabled = hasErr;
      if (hasErr) {
        lastPages = [];
        document.getElementById("summaryBar").style.display = "none";
        document.getElementById("sheets").innerHTML = "";
      } else {
        document.getElementById("summaryBar").style.display = "flex";
      }
    }
    function syncDisabledInputs() {
      var fOn = document.getElementById("fEnabled").checked;
      document.getElementById("damenCard").classList.toggle("is-off", !fOn);
      ["fStart", "fEnd", "fLabel"].forEach(function (id) { document.getElementById(id).disabled = !fOn; });
      var fStart = parseInt(document.getElementById("fStart").value, 10);
      var fEnd = parseInt(document.getElementById("fEnd").value, 10);
      var fBadge = !fOn ? "Aus" : (!isNaN(fStart) && !isNaN(fEnd) && fStart >= 1 && fEnd >= fStart && fEnd <= 4999) ? ((fEnd - fStart + 1) + (fEnd - fStart === 0 ? " Los" : " Lose")) : "Bereich prüfen";
      document.getElementById("fCount").textContent = fBadge;

      var mOn = document.getElementById("mEnabled").checked;
      document.getElementById("herrenCard").classList.toggle("is-off", !mOn);
      ["mStart", "mEnd", "mLabel"].forEach(function (id) { document.getElementById(id).disabled = !mOn; });
      var mStart = parseInt(document.getElementById("mStart").value, 10);
      var mEnd = parseInt(document.getElementById("mEnd").value, 10);
      var mBadge = !mOn ? "Aus" : (!isNaN(mStart) && !isNaN(mEnd) && mStart >= 1 && mEnd >= mStart && mEnd <= 4999) ? ((mEnd - mStart + 1) + (mEnd - mStart === 0 ? " Los" : " Lose")) : "Bereich prüfen";
      document.getElementById("mCount").textContent = mBadge;
    }
    document.getElementById("themeToggle").addEventListener("click", function () {
      var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("schaeffler-wichteln.theme", next); } catch (e) {}
    });
    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          baseUrl: document.getElementById("baseUrl").value,
          qrLayout: document.getElementById("qrLayout").value,
          fEnabled: document.getElementById("fEnabled").checked,
          fStart: document.getElementById("fStart").value,
          fEnd: document.getElementById("fEnd").value,
          fLabel: document.getElementById("fLabel").value,
          mEnabled: document.getElementById("mEnabled").checked,
          mStart: document.getElementById("mStart").value,
          mEnd: document.getElementById("mEnd").value,
          mLabel: document.getElementById("mLabel").value,
          qrCardTitle: document.getElementById("qrCardTitle").value,
          qrEventLine: document.getElementById("qrEventLine").value,
          qrShuffle: document.getElementById("qrShuffle").checked,
          qrShowRef: document.getElementById("qrShowRef").checked,
          qrSplitGender: document.getElementById("qrSplitGender").checked,
          qrGiftTags: document.getElementById("qrGiftTags").checked
        }));
      } catch (e) {}
    }
    function loadState() {
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        var fromLegacy = false;
        if (!raw) {
          raw = localStorage.getItem(LEGACY_STORAGE_KEY);
          fromLegacy = Boolean(raw);
        }
        if (!raw) return;
        var st = JSON.parse(raw);
        ["baseUrl","qrLayout","fStart","fEnd","fLabel","mStart","mEnd","mLabel","qrCardTitle","qrEventLine"].forEach(function (id) {
          if (id === "qrLayout" && fromLegacy) {
            document.getElementById(id).value = "herma97x42";
            return;
          }
          if (typeof st[id] === "string") document.getElementById(id).value = st[id];
        });
        ["fEnabled","mEnabled","qrShuffle","qrShowRef","qrSplitGender","qrGiftTags"].forEach(function (id) {
          if (typeof st[id] === "boolean") document.getElementById(id).checked = st[id];
        });
      } catch (e) {}
    }

    function openPreview(item, url, token, grid) {
      activePreview = { item: item, url: url, grid: grid };
      qrPreviewDialog.classList.toggle("is-herren", item.group === "herren");
      document.getElementById("qrDlgEyebrow").textContent = "Los-Vorschau · Code " + token;
      document.getElementById("qrDlgTitle").textContent = "Los Nr. " + item.num + " (" + item.label + ")";
      document.getElementById("qrDlgSvg").innerHTML = QR.toSvg(grid, 4);
      document.getElementById("qrDlgUrl").textContent = url;
      document.getElementById("qrDlgCopy").textContent = "Kopieren";
      document.getElementById("qrDlgLocalTest").href = "index.html?l=" + token;
      document.getElementById("qrDlgLiveTest").href = url;
      qrPreviewDialog.showModal();
    }

    document.getElementById("qrDlgClose").addEventListener("click", function () { qrPreviewDialog.close(); });
    qrPreviewDialog.addEventListener("click", function (ev) { if (ev.target === qrPreviewDialog) qrPreviewDialog.close(); });
    document.getElementById("qrDlgCopy").addEventListener("click", function () {
      if (!activePreview || !navigator.clipboard) return;
      navigator.clipboard.writeText(activePreview.url).then(function () {
        var btn = document.getElementById("qrDlgCopy");
        btn.textContent = "Kopiert";
        setTimeout(function () { btn.textContent = "Kopieren"; }, 1800);
      }).catch(function () {});
    });
    document.getElementById("qrDlgDownload").addEventListener("click", function () {
      if (activePreview) {
        var slug = activePreview.item.label.toLowerCase().replace(/[^a-z0-9]+/gi, "-");
        QR.downloadPng(activePreview.grid, "Wichtel-Los-" + slug + "-" + String(activePreview.item.num).padStart(2, "0") + ".png");
      }
    });
    document.getElementById("qrCsvBtn").addEventListener("click", function () {
      if (!lastPages.length) return;
      var rows = ["Seite;Variante;Losnummer;Code;URL"];
      lastPages.forEach(function (slice, pIdx) {
        slice.forEach(function (item) {
          rows.push((pIdx + 1) + ";" + item.label.replace(/;/g, ",") + ";" + item.num + ";" + item.token + ";" + item.url);
        });
      });
      var blob = new Blob(["\\uFEFF" + rows.join("\\r\\n") + "\\r\\n"], { type: "text/csv;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a"); a.href = url; a.download = "Wichtel-Kontrollliste.csv"; a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });

    function shuffleArray(arr) {
      for (var k = arr.length - 1; k > 0; k--) {
        var r = Math.floor(Math.random() * (k + 1));
        var tmp = arr[k]; arr[k] = arr[r]; arr[r] = tmp;
      }
    }
    function chunkArray(arr, size) {
      var pages = [];
      for (var i = 0; i < arr.length; i += size) pages.push(arr.slice(i, i + size));
      return pages;
    }

    function generateSheets() {
      syncDisabledInputs();
      saveState();
      showError("");

      var baseUrlRaw = document.getElementById("baseUrl").value.trim();
      document.getElementById("urlWarn").classList.toggle("visible", /DEIN-NAME/i.test(baseUrlRaw));

      var baseUrlObj;
      try {
        baseUrlObj = new URL(baseUrlRaw);
        if (baseUrlObj.protocol !== "http:" && baseUrlObj.protocol !== "https:") throw new Error();
      } catch (e) {
        showError("Bitte eine gültige URL inklusive https:// eingeben.");
        return;
      }

      var fEnabled = document.getElementById("fEnabled").checked;
      var mEnabled = document.getElementById("mEnabled").checked;
      var fStart = parseInt(document.getElementById("fStart").value, 10);
      var fEnd = parseInt(document.getElementById("fEnd").value, 10);
      var fLabel = document.getElementById("fLabel").value.trim() || "Damen";
      var mStart = parseInt(document.getElementById("mStart").value, 10);
      var mEnd = parseInt(document.getElementById("mEnd").value, 10);
      var mLabel = document.getElementById("mLabel").value.trim() || "Herren";
      var layout = document.getElementById("qrLayout").value;
      var cardTitle = document.getElementById("qrCardTitle").value.trim() || "Wichtel-Los";
      var eventLine = document.getElementById("qrEventLine").value.trim() || "Weihnachtsfeier 2026";
      var shouldShuffle = document.getElementById("qrShuffle").checked;
      var showRef = document.getElementById("qrShowRef").checked;
      var splitGender = document.getElementById("qrSplitGender").checked;
      var includeGiftTags = document.getElementById("qrGiftTags").checked;

      if (!fEnabled && !mEnabled) {
        showError("Bitte mindestens eine Variante (Damen oder Herren) aktivieren.");
        return;
      }

      var damenItems = [];
      var damenTags = [];
      if (fEnabled) {
        if (isNaN(fStart) || isNaN(fEnd) || fStart < 1 || fEnd < fStart || fEnd > 4999) {
          showError("Bitte gültigen Zahlenbereich für Damen (1 bis 4999) eingeben.");
          return;
        }
        for (var i = fStart; i <= fEnd; i++) {
          damenItems.push({ group: "damen", groupIdx: 0, label: fLabel, num: i });
          damenTags.push({ group: "damen", label: fLabel, num: i });
        }
        if (shouldShuffle) shuffleArray(damenItems);
      }

      var herrenItems = [];
      var herrenTags = [];
      if (mEnabled) {
        if (isNaN(mStart) || isNaN(mEnd) || mStart < 1 || mEnd < mStart || mEnd > 4999) {
          showError("Bitte gültigen Zahlenbereich für Herren (1 bis 4999) eingeben.");
          return;
        }
        for (var j = mStart; j <= mEnd; j++) {
          herrenItems.push({ group: "herren", groupIdx: 1, label: mLabel, num: j });
          herrenTags.push({ group: "herren", label: mLabel, num: j });
        }
        if (shouldShuffle) shuffleArray(herrenItems);
      }

      var allItems = damenItems.concat(herrenItems);
      if (allItems.length > 300) {
        showError("Bitte maximal 300 Lose gleichzeitig erzeugen.");
        return;
      }

      try {
        var syncVer = 1;
        allItems.forEach(function (item) {
          item.token = encodeTicket(item.groupIdx, item.num);
          var u = new URL(baseUrlObj.toString());
          u.search = ""; u.hash = ""; u.searchParams.set("l", item.token);
          item.url = u.toString();
          var v = QR.minVersion(item.url);
          if (v > syncVer) syncVer = v;
        });
        var modules = syncVer * 4 + 17;
        var isHerma = layout === "herma97x42";
        var perPage = isHerma ? 12 : layout === "2x3" ? 6 : 9;
        var gridClass = isHerma ? "cols-herma" : layout === "2x3" ? "cols-2" : "cols-3";
        var pages = [];
        if (splitGender) {
          if (damenItems.length > 0) pages = pages.concat(chunkArray(damenItems, perPage));
          if (herrenItems.length > 0) pages = pages.concat(chunkArray(herrenItems, perPage));
        } else {
          pages = chunkArray(allItems, perPage);
        }
        var giftTagPages = [];
        if (includeGiftTags) {
          if (splitGender) {
            if (damenTags.length > 0) giftTagPages = giftTagPages.concat(chunkArray(damenTags, perPage));
            if (herrenTags.length > 0) giftTagPages = giftTagPages.concat(chunkArray(herrenTags, perPage));
          } else {
            giftTagPages = chunkArray(damenTags.concat(herrenTags), perPage);
          }
        }
        var totalPages = pages.length + giftTagPages.length;
        lastPages = pages;

        var qrMm = isHerma ? "27 × 27 mm" : layout === "2x3" ? "44 × 44 mm" : "37 × 37 mm";
        var partsTxt = [];
        if (damenItems.length) partsTxt.push(damenItems.length + " " + fLabel);
        if (herrenItems.length) partsTxt.push(herrenItems.length + " " + mLabel);
        var giftSummary = includeGiftTags ? (' + <strong>' + allItems.length + ' Geschenk-Etiketten</strong>') : '';
        document.getElementById("summaryBar").innerHTML =
          '<span><strong>' + allItems.length + ' Lose</strong>' + giftSummary + ' (' + escapeHtml(partsTxt.join(" · ")) + ') auf <strong>' + totalPages + ' A4-' + (totalPages === 1 ? 'Seite' : 'Seiten') + '</strong></span>' +
          '<span>Alle QR-Codes identisch: <strong>' + qrMm + '</strong> · Raster ' + modules + ' × ' + modules + ' Module (Version ' + syncVer + ')</span>';

        var sheetsEl = document.getElementById("sheets");
        sheetsEl.innerHTML = "";

        function buildBandHtml(groupLabel, tagText, isHerren) {
          var bandFill = isHerren ? "#E4EDF5" : "#F5E6EE";
          var markerFill = isHerren ? "#1C3F5E" : "#8E245C";
          return (
            '<svg class="t-fill-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="100" fill="' + bandFill + '"/></svg>' +
            '<div class="t-band-inner"><span class="t-band-group">» ' + escapeHtml(groupLabel.toUpperCase()) + '</span><span class="t-band-tag"><svg class="t-band-star" viewBox="0 0 12 12" fill="none" aria-hidden="true"><polygon points="6,0.8 7.5,4.5 11.2,6 7.5,7.5 6,11.2 4.5,7.5 0.8,6 4.5,4.5" fill="#B8862D"/></svg><span>' + tagText + '</span></span></div>' +
            '<svg class="t-marker" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="10" fill="' + markerFill + '"/></svg>'
          );
        }

        pages.forEach(function (slice, pIndex) {
          var sheet = document.createElement("section");
          sheet.className = "sheet";

          if (isHerma) {
            var guide = document.createElement("div");
            guide.className = "t-herma-guide";
            guide.innerHTML =
              '<span><strong>HERMA 97 × 42,3 mm</strong> · 2 × 6 Etiketten · Rand oben 21,5 mm / links 10,3 mm</span>' +
              '<span>Seite ' + (pIndex + 1) + ' / ' + totalPages + ' (Hilfslinien werden nicht gedruckt)</span>';
            sheet.appendChild(guide);
          } else {
            var header = document.createElement("header");
            header.className = "sheet-header";
            header.innerHTML =
              '<div class="sheet-eyebrow"><strong>2026</strong>WEIHNACHTSFEIER · WICHTELN</div>' +
              '<img src="' + LOGO_DATA_URI + '" alt="Schaeffler" class="sheet-logo" width="560" height="64" />';
            sheet.appendChild(header);
          }

          var gridEl = document.createElement("div");
          gridEl.className = "ticket-grid " + gridClass;

          slice.forEach(function (item) {
            var qrGrid = QR.encode(item.url, syncVer);
            var isHerren = item.group === "herren";

            var ticket = document.createElement("button");
            ticket.type = "button";
            ticket.className = "ticket" + (isHerren ? " is-herren" : "");
            ticket.title = "Klicken für Vorschau, Live-Link & PNG-Export";
            ticket.setAttribute("aria-label", "Los Nr. " + item.num + " (" + item.label + ") öffnen");
            ticket.addEventListener("click", function () { openPreview(item, item.url, item.token, qrGrid); });

            var band = document.createElement("div");
            band.className = "t-band";
            band.innerHTML = buildBandHtml(item.label, "WICHTELN", isHerren);

            var body = document.createElement("div");
            body.className = "t-body";

            var qrDiv = document.createElement("div");
            qrDiv.className = "t-qr";
            qrDiv.innerHTML = QR.toSvg(qrGrid, 4);

            var eyebrow = document.createElement("div");
            eyebrow.className = "t-eyebrow";
            eyebrow.textContent = eventLine;

            var title = document.createElement("div");
            title.className = "t-title";
            title.textContent = cardTitle;

            if (isHerma) {
              var hermaMeta = document.createElement("div");
              hermaMeta.className = "t-herma-meta";
              hermaMeta.append(eyebrow, title);
              var emblemWrap = document.createElement("div");
              emblemWrap.className = "t-herma-emblem";
              emblemWrap.innerHTML = isHerren ? herrenIconMini : damenIconMini;
              body.append(qrDiv, hermaMeta, emblemWrap);
            } else if (layout === "2x3") {
              var meta = document.createElement("div");
              meta.className = "t-meta";
              meta.innerHTML = isHerren ? herrenArtLarge : damenArtLarge;
              meta.append(eyebrow, title);
              body.append(qrDiv, meta);
            } else {
              var headRow = document.createElement("div");
              headRow.className = "t-head-row";
              var headText = document.createElement("div");
              headText.className = "t-head-text";
              headText.append(eyebrow, title);
              var iconWrap = document.createElement("div");
              iconWrap.innerHTML = isHerren ? herrenIconMini : damenIconMini;
              headRow.append(headText, iconWrap.firstElementChild);
              body.append(headRow, qrDiv);
            }

            ticket.append(band, body);

            if (showRef) {
              var ref = document.createElement("div");
              ref.className = "t-ref";
              ref.textContent = (isHerren ? "H" : "D") + " · Nr. " + item.num;
              ticket.appendChild(ref);
            }

            if (isHerma) {
              var cell = document.createElement("div");
              cell.className = "t-herma-cell";
              cell.appendChild(ticket);
              gridEl.appendChild(cell);
            } else {
              gridEl.appendChild(ticket);
            }
          });

          sheet.appendChild(gridEl);

          if (!isHerma) {
            var footer = document.createElement("footer");
            footer.className = "sheet-footer";
            footer.innerHTML =
              '<span>Weihnachtsfeier · Wichteln</span>' +
              '<span class="sheet-page"><strong>' + (pIndex + 1) + '</strong> / ' + totalPages + '</span>';

            var legal = document.createElement("div");
            legal.className = "sheet-legal";
            legal.textContent = "Copyright Schaeffler Technologies AG & Co. KG, 2026 – All rights reserved.";

            sheet.append(footer, legal);
          }

          sheetsEl.appendChild(sheet);
        });

        giftTagPages.forEach(function (slice, gIndex) {
          var sheet = document.createElement("section");
          sheet.className = "sheet";

          if (isHerma) {
            var guide = document.createElement("div");
            guide.className = "t-herma-guide";
            guide.innerHTML =
              '<span><strong>HERMA 97 × 42,3 mm</strong> · Geschenk-Etiketten · 2 × 6 Etiketten</span>' +
              '<span>Seite ' + (pages.length + gIndex + 1) + ' / ' + totalPages + ' (Hilfslinien werden nicht gedruckt)</span>';
            sheet.appendChild(guide);
          } else {
            var header = document.createElement("header");
            header.className = "sheet-header";
            header.innerHTML =
              '<div class="sheet-eyebrow"><strong>2026</strong>GESCHENK-ETIKETTEN · WICHTELN</div>' +
              '<img src="' + LOGO_DATA_URI + '" alt="Schaeffler" class="sheet-logo" width="560" height="64" />';
            sheet.appendChild(header);
          }

          var gridEl = document.createElement("div");
          gridEl.className = "ticket-grid " + gridClass;

          slice.forEach(function (tag) {
            var isHerren = tag.group === "herren";
            var plateFill = isHerren ? "#E4EDF5" : "#F5E6EE";
            var card = document.createElement("div");
            card.className = "ticket is-gift-tag" + (isHerren ? " is-herren" : "");

            var band = document.createElement("div");
            band.className = "t-band";
            band.innerHTML = buildBandHtml(tag.label, "GESCHENK", isHerren);

            var body = document.createElement("div");
            body.className = "t-gift-body";

            var headRow = document.createElement("div");
            headRow.className = "t-gift-head";

            var headText = document.createElement("div");
            headText.className = "t-head-text";
            var eyebrow = document.createElement("div");
            eyebrow.className = "t-eyebrow";
            eyebrow.textContent = eventLine;
            var title = document.createElement("div");
            title.className = "t-title";
            title.textContent = "Geschenk-Etikett";
            headText.append(eyebrow, title);

            var iconWrap = document.createElement("div");
            iconWrap.className = isHerma ? "t-herma-emblem" : "";
            iconWrap.innerHTML = isHerren ? herrenIconMini : damenIconMini;
            if (isHerma) {
              headRow.append(iconWrap, headText);
            } else {
              headRow.append(headText, iconWrap.firstElementChild);
            }

            var plate = document.createElement("div");
            plate.className = "t-gift-plate";
            plate.innerHTML =
              '<svg class="t-fill-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="100" fill="' + plateFill + '"/></svg>' +
              '<div class="t-gift-caption">Geschenk Nr.</div>' +
              '<div class="t-gift-num">' + tag.num + '</div>';

            var sub = document.createElement("div");
            sub.className = "t-gift-sub";
            sub.textContent = "Auf das passende Geschenk kleben";

            body.append(headRow, plate, sub);
            card.append(band, body);

            if (isHerma) {
              var cell = document.createElement("div");
              cell.className = "t-herma-cell";
              cell.appendChild(card);
              gridEl.appendChild(cell);
            } else {
              gridEl.appendChild(card);
            }
          });

          sheet.appendChild(gridEl);

          if (!isHerma) {
            var footer = document.createElement("footer");
            footer.className = "sheet-footer";
            footer.innerHTML =
              '<span>Weihnachtsfeier · Geschenk-Etiketten</span>' +
              '<span class="sheet-page"><strong>' + (pages.length + gIndex + 1) + '</strong> / ' + totalPages + '</span>';

            var legal = document.createElement("div");
            legal.className = "sheet-legal";
            legal.textContent = "Copyright Schaeffler Technologies AG & Co. KG, 2026 – All rights reserved.";

            sheet.append(footer, legal);
          }

          sheetsEl.appendChild(sheet);
        });
      } catch (err) {
        showError(err.message);
      }
    }

    document.getElementById("qrGenBtn").addEventListener("click", generateSheets);
    document.getElementById("qrPrintBtn").addEventListener("click", function () { window.print(); });
    ["qrLayout","qrShuffle","qrShowRef","qrSplitGender","qrGiftTags","fEnabled","mEnabled","baseUrl","fStart","fEnd","fLabel","mStart","mEnd","mLabel","qrCardTitle","qrEventLine"].forEach(function (id) {
      document.getElementById(id).addEventListener("change", generateSheets);
    });
    ["fStart","fEnd","mStart","mEnd"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", syncDisabledInputs);
    });
    loadState();
    generateSheets();
  </script>
</body>
</html>`;
}

export function triggerTextDownload(
  content: string,
  filename: string,
  mimeType = 'text/html;charset=utf-8'
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

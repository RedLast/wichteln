import { SCHAEFFLER_LOGO_DATA_URI } from './schaefflerLogo';

/**
 * Generates the completely self-contained static index.html for GitHub Pages
 * (embedded #00893D Schaeffler logo, Damen/Herren themes, one-shot motion, Light/Dark mode).
 */
export function buildStandaloneIndexHtml(): string {
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Weihnachtsfeier · Wichtel-Los</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;700;900&display=swap" rel="stylesheet" />
  <script>
    (function () {
      try {
        var saved = localStorage.getItem("schaeffler-wichteln.theme");
        var dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
        document.documentElement.dataset.theme = dark ? "dark" : "light";
      } catch (e) {
        document.documentElement.dataset.theme = "light";
      }
    })();
  </script>
  <style>
    :root {
      --green: #00893D;
      --forest-100: #00603B;
      --forest-60: #66A089;
      --jade-100: #32AD99;
      --jade-60: #84CEC2;
      --jade-20: #D6EFEB;
      --navy-100: #1C3F5E;
      --pigeon-60: #8AAEC6;
      --pigeon-20: #DDE8F0;
      --chili-100: #CB1F27;
      --chili-50: #E58F93;
      --berry-100: #9E2A6B;
      --berry-50: #D485B0;
      --ink: #2C2C2C;
      --ink-muted: #646464;
      --carbon-80: #838383;
      --carbon-60: #A2A2A2;
      --carbon-40: #C1C1C1;
      --carbon-20: #E0E0E0;
      --page-bg: #FFFFFF;
      --surface: #FFFFFF;
      --topbar-bg: #FFFFFF;
      --zone-bg: var(--jade-20);
      --band-bg: var(--jade-20);
      --band-stroke: var(--jade-60);
      --band-highlight: var(--forest-100);
      --text: var(--ink);
      --text-muted: var(--ink-muted);
      --accent-text: var(--forest-100);
      --hairline: var(--carbon-20);
      --card-line: var(--carbon-40);
      --error-text: var(--chili-100);
      --ill-primary: var(--forest-100);
      --ill-accent: var(--green);
      --ill-fill: var(--jade-20);
      --ill-star: var(--forest-60);
      --ill-detail: var(--berry-100);
    }
    [data-variant="herren"] {
      --zone-bg: var(--pigeon-20);
      --band-bg: var(--pigeon-20);
      --band-stroke: var(--pigeon-60);
      --band-highlight: var(--navy-100);
      --accent-text: var(--navy-100);
      --ill-primary: var(--navy-100);
      --ill-fill: var(--pigeon-20);
      --ill-star: var(--pigeon-60);
      --ill-detail: var(--chili-100);
    }
    [data-theme="dark"] {
      --page-bg: #242424;
      --surface: #2C2C2C;
      --topbar-bg: #000000;
      --zone-bg: #22372F;
      --band-bg: #22372F;
      --band-stroke: rgba(132, 206, 194, 0.35);
      --band-highlight: var(--jade-100);
      --text: var(--carbon-20);
      --text-muted: var(--carbon-60);
      --accent-text: var(--jade-100);
      --hairline: #3E3E3E;
      --card-line: #4C4C4C;
      --error-text: var(--chili-50);
      --ill-primary: var(--jade-100);
      --ill-fill: #22372F;
      --ill-star: var(--jade-60);
      --ill-detail: var(--berry-50);
    }
    [data-theme="dark"][data-variant="herren"] {
      --zone-bg: #23303B;
      --band-bg: #23303B;
      --band-stroke: rgba(138, 174, 198, 0.35);
      --band-highlight: #85C1DE;
      --accent-text: #85C1DE;
      --ill-primary: #85C1DE;
      --ill-fill: #23303B;
      --ill-star: #8AAEC6;
      --ill-detail: var(--chili-50);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { min-height: 100dvh; font-family: "Noto Sans", system-ui, -apple-system, sans-serif; background: var(--page-bg); color: var(--text); line-height: 1.5; }
    body { display: flex; flex-direction: column; }
    .topbar { background: var(--topbar-bg); border-bottom: 1px solid var(--hairline); }
    .topbar-inner { max-width: 640px; margin: 0 auto; padding: 0 20px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .brand-group { display: flex; align-items: center; min-width: 0; }
    .logo-slot { display: flex; align-items: center; padding: 16px 16px 16px 0; flex-shrink: 0; }
    .brand-logo { display: block; width: 126px; height: auto; }
    .brand-divider { width: 1px; height: 28px; background: var(--hairline); flex-shrink: 0; }
    .app-identity { padding-left: 16px; line-height: 1.2; }
    .app-eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent-text); }
    .app-name { font-size: 15px; font-weight: 400; color: var(--text); }
    .theme-btn { width: 40px; height: 40px; display: inline-flex; align-items: center; justify-content: center; background: transparent; color: var(--text); border: 1px solid var(--card-line); border-radius: 4px; cursor: pointer; }
    .icon-sun { display: none; }
    [data-theme="dark"] .icon-moon { display: none; }
    [data-theme="dark"] .icon-sun { display: block; }
    .pattern-wrap { position: relative; background: var(--band-bg); }
    .pattern-band { overflow: hidden; padding: 14px 0 18px; user-select: none; }
    .pattern-row { white-space: nowrap; font-weight: 900; font-size: clamp(23px, 6.2vw, 36px); line-height: 1; letter-spacing: 0.02em; text-transform: uppercase; color: transparent; -webkit-text-stroke: 1.35px var(--band-stroke); paint-order: stroke fill; text-align: center; }
    .pattern-highlight { color: var(--band-highlight); -webkit-text-stroke: 0; }
    .marker-container { max-width: 640px; margin: 0 auto; padding: 0 20px; position: relative; height: 0; }
    .cd-marker { position: absolute; left: 20px; top: -7px; width: 126px; height: 14px; background: var(--green); }
    .main { flex: 1; width: 100%; max-width: 500px; margin: 0 auto; padding: 32px 20px 44px; }
    .eyebrow { font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 8px; }
    .eyebrow strong { color: var(--accent-text); font-weight: 700; margin-right: 6px; }
    h1 { font-size: clamp(28px, 6.8vw, 34px); font-weight: 400; line-height: 1.2; margin-bottom: 8px; }
    .lead { font-size: 15px; color: var(--text-muted); margin-bottom: 24px; }
    .card { background: var(--surface); border: 1px solid var(--card-line); border-radius: 8px; padding: 24px 20px; position: relative; overflow: hidden; }
    .scene-wrap { display: flex; justify-content: center; margin-bottom: 20px; }
    .gift-btn { background: none; border: none; padding: 0; cursor: pointer; width: 100%; max-width: 320px; display: block; }
    .christmas-svg { width: 100%; height: auto; display: block; }
    .gift-lid { transform-box: fill-box; transform-origin: center bottom; }
    .gift-ribbon-v { transform-box: fill-box; transform-origin: center center; }
    .burst-stars { opacity: 0; transform-box: fill-box; transform-origin: center center; }
    .is-opening .gift-lid { animation: lidSpring 0.48s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .is-opening .gift-ribbon-v { animation: ribbonRelease 0.36s ease-out forwards; }
    .is-opening .burst-stars { animation: starBurst 0.68s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    @keyframes lidSpring { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 35% { transform: translateY(-20px) rotate(-5deg); opacity: 1; } 100% { transform: translateY(-42px) rotate(-11deg); opacity: 0; } }
    @keyframes ribbonRelease { 0% { transform: scaleX(1); opacity: 1; } 100% { transform: scaleX(1.35); opacity: 0; } }
    @keyframes starBurst { 0% { opacity: 0; transform: scale(0.45); } 30% { opacity: 1; } 100% { opacity: 0; transform: scale(1.42) translateY(-12px); } }
    .revealed { display: none; text-align: center; }
    .revealed.visible { display: block; animation: focusIn 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    @keyframes focusIn { from { opacity: 0; filter: blur(6px); transform: translateY(8px); } to { opacity: 1; filter: blur(0); transform: translateY(0); } }
    .ornament-divider { width: 220px; height: 24px; margin: 0 auto 16px; display: block; }
    .draw-line { stroke-dasharray: 90; stroke-dashoffset: 90; }
    .revealed.visible .draw-line { animation: strokeDraw 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.08s forwards; }
    @keyframes strokeDraw { to { stroke-dashoffset: 0; } }
    .number-zone { position: relative; background: var(--zone-bg); border-radius: 8px; padding: 24px 16px 26px; margin-bottom: 20px; overflow: hidden; }
    .number-caption { font-size: 12px; font-weight: 700; letter-spacing: 0.13em; text-transform: uppercase; color: var(--accent-text); margin-bottom: 10px; }
    .big-number { font-size: clamp(84px, 24vw, 120px); font-weight: 900; line-height: 1; color: var(--accent-text); letter-spacing: -0.02em; display: inline-block; }
    .big-number.is-rolling { opacity: 0.65; filter: blur(1px); }
    .big-number.pop-land { animation: springPop 0.38s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards; }
    @keyframes springPop { 0% { transform: scale(0.84); opacity: 0.7; } 65% { transform: scale(1.06); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
    .zone-sparks { position: absolute; inset: 0; pointer-events: none; }
    .spark { position: absolute; width: 10px; height: 10px; opacity: 0; }
    .number-zone.spark-go .spark { animation: sparkPop 0.85s cubic-bezier(0.16, 1, 0.3, 1) var(--d, 0s) forwards; }
    @keyframes sparkPop { 0% { opacity: 0; transform: translate(0, 0) scale(0.3) rotate(0deg); } 35% { opacity: 1; transform: translate(var(--tx), var(--ty)) scale(1) rotate(45deg); } 100% { opacity: 0; transform: translate(calc(var(--tx) * 1.45), calc(var(--ty) * 1.45)) scale(0.6) rotate(90deg); } }
    .gift-meta { margin-top: 14px; font-size: 13px; font-weight: 700; color: var(--text); }
    .result-text { font-size: 15px; color: var(--text); margin-bottom: 4px; }
    .result-sub { font-size: 14px; color: var(--text-muted); margin-bottom: 20px; }
    .rule { border: none; border-top: 1px solid var(--hairline); margin: 20px 0; }
    .btn { display: inline-flex; align-items: center; justify-content: center; width: 100%; min-height: 44px; padding: 10px 20px; font-family: inherit; font-size: 15px; font-weight: 700; border-radius: 4px; cursor: pointer; }
    .btn-primary { background: var(--green); color: #FFFFFF; border: 1px solid var(--green); }
    .btn-secondary { background: var(--surface); color: var(--text); border: 1px solid var(--card-line); font-weight: 400; }
    .msg-head { font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--error-text); margin-bottom: 8px; }
    .msg-body { font-size: 15px; color: var(--text); }
    .footer { border-top: 1px solid var(--hairline); padding: 16px 20px 24px; font-size: 12px; color: var(--text-muted); }
    .footer-inner { max-width: 640px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 8px 16px; }
    .copyright { color: var(--carbon-80); font-size: 11px; }
    @media (prefers-reduced-motion: reduce) {
      .is-opening .gift-lid, .is-opening .gift-ribbon-v, .is-opening .burst-stars, .revealed.visible, .revealed.visible .draw-line, .big-number.pop-land, .number-zone.spark-go .spark { animation: none !important; }
      .draw-line { stroke-dashoffset: 0 !important; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand-group">
        <div class="logo-slot"><img src="${SCHAEFFLER_LOGO_DATA_URI}" alt="Schaeffler" class="brand-logo" width="560" height="64" /></div>
        <div class="brand-divider" aria-hidden="true"></div>
        <div class="app-identity"><div class="app-eyebrow">Weihnachtsfeier</div><div class="app-name">Wichteln</div></div>
      </div>
      <button class="theme-btn" id="themeToggle" type="button" aria-label="Farbschema wechseln">
        <svg class="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
        <svg class="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
      </button>
    </div>
  </header>
  <div class="pattern-wrap" aria-hidden="true">
    <div class="pattern-band">
      <div class="pattern-row">WEIHNACHTEN » WICHTELN » ADVENTSZEIT » WEIHNACHTEN » WICHTELN »</div>
      <div class="pattern-row">WICHTELN » <span class="pattern-highlight" id="bandHighlight">» WEIHNACHTSFEIER</span> » WICHTELN » ADVENTSZEIT »</div>
      <div class="pattern-row">ADVENTSZEIT » WEIHNACHTEN » WICHTELN » ADVENTSZEIT » WEIHNACHTEN »</div>
    </div>
    <div class="marker-container"><div class="cd-marker"></div></div>
  </div>
  <main class="main">
    <div class="eyebrow" id="pageEyebrow"><strong>2026</strong>WEIHNACHTSFEIER · WICHTELN</div>
    <h1>Dein Wichtel-Los</h1>
    <p class="lead" id="leadText">Tippe auf das Geschenk, um deine Losnummer aufzudecken.</p>
    <section class="card" id="ticketCard"></section>
  </main>
  <footer class="footer">
    <div class="footer-inner">
      <span>Weihnachtsfeier · Wichteln</span>
      <span class="copyright">Copyright Schaeffler Technologies AG &amp; Co. KG, 2026 – All rights reserved.</span>
    </div>
  </footer>
  <script>
    document.getElementById("themeToggle").addEventListener("click", function () {
      var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("schaeffler-wichteln.theme", next); } catch (e) {}
    });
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
    var card = document.getElementById("ticketCard");
    var lead = document.getElementById("leadText");
    if (!ticket) {
      lead.textContent = "Für diese Seite wurde kein gültiger Loscode übergeben.";
      card.innerHTML = '<div class="msg-head">Hinweis</div><p class="msg-body">Scanne dein Wichtel-Los mit der Smartphone-Kamera, um deine Losnummer zu öffnen.</p>';
    } else {
      var isHerren = ticket.group === "herren";
      document.documentElement.dataset.variant = ticket.group;
      document.title = "Wichtel-Los (" + ticket.label + ") · Weihnachtsfeier";
      document.getElementById("bandHighlight").textContent = "» " + ticket.label.toUpperCase() + " · WICHTELN";
      document.getElementById("pageEyebrow").innerHTML = "<strong>2026</strong>WEIHNACHTSFEIER · " + ticket.label.toUpperCase();
      var giftBox = '<g class="burst-stars"><path d="M160 40v12M154 46h12" stroke="var(--ill-accent)" stroke-width="2" stroke-linecap="round"/><path d="M122 52v10M117 57h10M198 52v10M193 57h10" stroke="var(--ill-primary)" stroke-width="1.6" stroke-linecap="round"/><circle cx="137" cy="44" r="3" fill="var(--ill-detail)"/><circle cx="183" cy="44" r="3" fill="var(--ill-detail)"/></g><g><rect x="122" y="96" width="76" height="58" rx="3" fill="var(--surface)" stroke="var(--ill-primary)" stroke-width="2"/><rect class="gift-ribbon-v" x="153" y="96" width="14" height="58" fill="var(--ill-accent)"/><rect x="122" y="119" width="76" height="12" fill="var(--ill-accent)"/><rect x="122" y="96" width="76" height="58" rx="3" stroke="var(--ill-primary)" stroke-width="2"/><g class="gift-lid"><rect x="116" y="80" width="88" height="16" rx="3" fill="var(--surface)" stroke="var(--ill-primary)" stroke-width="2"/><rect x="153" y="80" width="14" height="16" fill="var(--ill-accent)"/><rect x="116" y="80" width="88" height="16" rx="3" stroke="var(--ill-primary)" stroke-width="2"/><path d="M160 79 C148 58, 126 62, 134 75 C138 79, 151 79, 160 79 Z" fill="var(--ill-fill)" stroke="var(--ill-accent)" stroke-width="2.2" stroke-linejoin="round"/><path d="M160 79 C172 58, 194 62, 186 75 C182 79, 169 79, 160 79 Z" fill="var(--ill-fill)" stroke="var(--ill-accent)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="160" cy="78" r="4.2" fill="var(--ill-detail)"/></g></g>';
      var scene = isHerren
        ? '<svg class="christmas-svg" viewBox="0 0 320 174" fill="none"><line x1="20" y1="154" x2="300" y2="154" stroke="var(--hairline)" stroke-width="1.5" stroke-linecap="round"/><polygon points="68,54 86,84 68,84" fill="var(--ill-fill)"/><polygon points="68,72 94,110 68,110" fill="var(--ill-fill)"/><polygon points="68,94 102,138 68,138" fill="var(--ill-fill)"/><polygon points="68,54 50,84 86,84" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><polyline points="56,84 42,110 94,110 80,84" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><polyline points="49,110 34,138 102,138 87,110" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><rect x="63" y="138" width="10" height="16" stroke="var(--ill-primary)" stroke-width="1.8"/><circle cx="58" cy="101" r="3" fill="var(--ill-detail)"/><circle cx="79" cy="125" r="3" fill="var(--ill-detail)"/><polygon points="256,72 271,98 256,98" fill="var(--ill-fill)"/><polygon points="256,88 278,120 256,120" fill="var(--ill-fill)"/><polygon points="256,108 284,140 256,140" fill="var(--ill-fill)"/><polygon points="256,72 241,98 271,98" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><polyline points="246,98 234,120 278,120 266,98" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><polyline points="240,120 228,140 284,140 272,120" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><rect x="252" y="140" width="8" height="14" stroke="var(--ill-primary)" stroke-width="1.8"/>' + giftBox + '</svg>'
        : '<svg class="christmas-svg" viewBox="0 0 320 174" fill="none"><line x1="20" y1="154" x2="300" y2="154" stroke="var(--hairline)" stroke-width="1.5" stroke-linecap="round"/><circle cx="64" cy="108" r="28" stroke="var(--ill-star)" stroke-width="1.6" stroke-dasharray="4 3.5"/><polygon points="64,84 70,101 88,108 70,115 64,132 58,115 40,108 58,101" fill="var(--ill-fill)" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="64" cy="108" r="4" fill="var(--ill-detail)"/><circle cx="256" cy="114" r="22" stroke="var(--ill-star)" stroke-width="1.6" stroke-dasharray="3.5 3"/><polygon points="256,95 261,108 275,114 261,120 256,133 251,120 237,114 251,108" fill="var(--ill-fill)" stroke="var(--ill-primary)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="256" cy="114" r="3.4" fill="var(--ill-detail)"/>' + giftBox + '</svg>';
      card.innerHTML = '<div id="closedView"><div class="scene-wrap" id="sceneWrap"><button id="giftBtn" class="gift-btn" type="button" aria-label="Geschenk öffnen">' + scene + '</button></div><button id="revealBtn" class="btn btn-primary" type="button">Geschenk öffnen</button></div><div id="revealedView" class="revealed"><div class="number-zone" id="numberZone"><div class="number-caption">Deine Losnummer · ' + ticket.label + '</div><div class="big-number" id="bigNumber">' + ticket.num + '</div><div class="gift-meta">Geschenk Nr. ' + ticket.num + ' · ' + ticket.label + '</div></div><p class="result-text">Frohe Weihnachten und viel Freude beim Wichteln.</p><p class="result-sub">Suche das Geschenk mit der Nummer ' + ticket.num + ' auf dem ' + ticket.label + '-Tisch.</p><hr class="rule" /><button id="hideBtn" class="btn btn-secondary" type="button">Los wieder verdecken</button></div>';
      var closedView = document.getElementById("closedView"), revealedView = document.getElementById("revealedView"), sceneWrap = document.getElementById("sceneWrap"), revealBtn = document.getElementById("revealBtn"), bigNumber = document.getElementById("bigNumber"), numberZone = document.getElementById("numberZone"), opening = false;
      function openTicket() {
        if (opening) return;
        opening = true;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          closedView.style.display = "none"; revealedView.classList.add("visible"); bigNumber.textContent = ticket.num; lead.textContent = "Dein Geschenk für die Weihnachtsfeier steht fest."; return;
        }
        sceneWrap.classList.add("is-opening"); revealBtn.disabled = true;
        setTimeout(function () {
          closedView.style.display = "none"; revealedView.classList.add("visible"); lead.textContent = "Dein Geschenk für die Weihnachtsfeier steht fest.";
          var steps = 6, count = 0, maxRoll = Math.max(25, ticket.num + 12);
          bigNumber.classList.add("is-rolling");
          var timer = setInterval(function () {
            count++;
            if (count < steps) {
              var fake = ((ticket.num + count * 7) % maxRoll) + 1;
              if (fake === ticket.num) fake = (fake % maxRoll) + 1;
              bigNumber.textContent = fake;
            } else {
              clearInterval(timer); bigNumber.classList.remove("is-rolling"); bigNumber.textContent = ticket.num; void bigNumber.offsetWidth; bigNumber.classList.add("pop-land"); numberZone.classList.add("spark-go");
            }
          }, 55);
        }, 420);
      }
      function closeTicket() {
        opening = false; sceneWrap.classList.remove("is-opening"); revealBtn.disabled = false; revealedView.classList.remove("visible"); numberZone.classList.remove("spark-go"); bigNumber.classList.remove("pop-land", "is-rolling"); closedView.style.display = "block"; lead.textContent = "Tippe auf das Geschenk, um deine Losnummer aufzudecken.";
      }
      revealBtn.addEventListener("click", openTicket);
      document.getElementById("giftBtn").addEventListener("click", openTicket);
      document.getElementById("hideBtn").addEventListener("click", closeTicket);
    }
  </script>
</body>
</html>`;
}

export function triggerTextDownload(content: string, filename: string, mimeType = 'text/html;charset=utf-8'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

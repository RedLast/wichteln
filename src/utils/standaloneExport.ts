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
 * mapping every generated ticket to its checksummed 4-character code and URL.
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

/** Wrap the same ticket markup, styles and controller used in the organiser preview. */
export function buildStandaloneIndexHtml(assets: {
  shell: string;
  templates: string;
  css: string;
  script: string;
  license: string;
}): string {
  return `<!DOCTYPE html>
<html lang="de" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0b1815" />
  <title>Weihnachtsfeier · Wichtel-Los</title>
  <!-- Generated with npm run pages. Noto Sans font license:
${assets.license.replaceAll('--', '—')} -->
  <style>${assets.css}</style>
</head>
<body class="guest-document">
  <a class="skip-link" href="#inhalt">Zum Inhalt</a>
  ${assets.shell}
  <noscript>Bitte aktiviere JavaScript, um dein Wichtel-Los zu öffnen.</noscript>
  ${assets.templates}
  <script>${assets.script}</script>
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
    button[hidden] { display: none; }
    .btn-primary:disabled { opacity: .5; cursor: not-allowed; }
    .field, .field select, .field input, .variant-card { min-width: 0; max-width: 100%; }
    @media screen and (max-width: 520px) {
      .controls { padding: 14px; }
      .controls-logo { width: 96px; }
      .controls-brand { gap: 8px; }
      .controls-eyebrow { font-size: 10px; }
      .variant-inputs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .variant-inputs label:last-child { grid-column: 1 / -1; }
      .row .field { width: 100%; }
      .variant-head,.variant-right,.variant-title-group { gap: 6px; }
      .variant-count { font-size: 11px; }
      .btn-row > button { width: 100%; }
    }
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
        <div class="controls-eyebrow">QR-Druckbogen</div>
        <span class="controls-meta">A4 Hochformat · Lokale Einstellungen</span>
      </div>

      <h1>Wichtel-Lose erstellen</h1>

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
          Link zur Losseite (GitHub Pages)
          <input id="baseUrl" type="url" value="${baseUrl}" />
        </label>
        <label class="field">
          Format pro A4-Seite
          <select id="qrLayout">
            <option value="herma97x42"${config.layout === 'herma97x42' ? ' selected' : ''}>HERMA 97 × 42,3 mm · 12 Lose</option>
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
          Lose je Gruppe mischen
        </label>
        <label class="inline">
          <input id="qrShowRef" type="checkbox"${config.showRef ? ' checked' : ''} />
          Losnummer aufdrucken (nur für die Orga)
        </label>
        <label class="inline">
          <input id="qrSplitGender" type="checkbox"${config.splitGender ? ' checked' : ''} />
          Herren auf neuer Seite beginnen
        </label>
        <label class="inline">
          <input id="qrGiftTags" type="checkbox"${config.includeGiftTags ? ' checked' : ''} />
          Passende Geschenk-Etiketten mitdrucken
        </label>
      </div>

      <div class="btn-row">
        <button class="btn-primary" id="qrGenBtn" type="button">QR-Codes erstellen</button>
        <button class="btn-secondary" id="discard" type="button" hidden>Änderungen verwerfen</button>
        <button class="btn-secondary" id="qrPrintBtn" type="button">Drucken / Als PDF speichern</button>
        <button class="btn-secondary" id="qrCsvBtn" type="button">Orga-Kontrollliste (.csv)</button>
        <span class="print-note" role="status" id="printNote">Im Druckdialog „Skalierung: 100 %“ und „Ränder: Keine“ wählen — Farben werden automatisch mitgedruckt.</span>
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
        printNote.textContent = "Bitte prüfe deine Eingaben.";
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
      var fStart = document.getElementById("fStart").valueAsNumber;
      var fEnd = document.getElementById("fEnd").valueAsNumber;
      var fBadge = !fOn ? "Aus" : (Number.isInteger(fStart) && Number.isInteger(fEnd) && fStart >= 1 && fEnd >= fStart && fEnd <= 4999) ? ((fEnd - fStart + 1) + (fEnd - fStart === 0 ? " Los" : " Lose")) : "Bereich prüfen";
      document.getElementById("fCount").textContent = fBadge;

      var mOn = document.getElementById("mEnabled").checked;
      document.getElementById("herrenCard").classList.toggle("is-off", !mOn);
      ["mStart", "mEnd", "mLabel"].forEach(function (id) { document.getElementById(id).disabled = !mOn; });
      var mStart = document.getElementById("mStart").valueAsNumber;
      var mEnd = document.getElementById("mEnd").valueAsNumber;
      var mBadge = !mOn ? "Aus" : (Number.isInteger(mStart) && Number.isInteger(mEnd) && mStart >= 1 && mEnd >= mStart && mEnd <= 4999) ? ((mEnd - mStart + 1) + (mEnd - mStart === 0 ? " Los" : " Lose")) : "Bereich prüfen";
      document.getElementById("mCount").textContent = mBadge;
    }
    document.getElementById("themeToggle").addEventListener("click", function () {
      var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("schaeffler-wichteln.theme", next); } catch (e) {}
    });
    var approved = null;
    var genButton = document.getElementById("qrGenBtn");
    var discard = document.getElementById("discard");
    var printNote = document.getElementById("printNote");
    function saveState(key, seed) {
      approved = {
          key: key,
          seed: seed,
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
      };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(approved)); } catch (e) {}
    }
    function restoreFields(st, fromLegacy) {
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
        restoreFields(st, fromLegacy);
        if (!fromLegacy && Number.isInteger(st.seed) && typeof st.key === "string") approved = st;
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
      if (!activePreview) return;
      function selectLink() {
        var selection = window.getSelection();
        selection.selectAllChildren(document.getElementById("qrDlgUrl"));
        document.getElementById("qrDlgCopy").textContent = "Link markiert";
      }
      if (!navigator.clipboard) return selectLink();
      navigator.clipboard.writeText(activePreview.url).then(function () {
        var btn = document.getElementById("qrDlgCopy");
        btn.textContent = "Kopiert";
        setTimeout(function () { btn.textContent = "Kopieren"; }, 1800);
      }).catch(selectLink);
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

    function shuffleArray(arr, random) {
      for (var k = arr.length - 1; k > 0; k--) {
        var r = Math.floor(random() * (k + 1));
        var tmp = arr[k]; arr[k] = arr[r]; arr[r] = tmp;
      }
    }
    function chunkArray(arr, size) {
      var pages = [];
      for (var i = 0; i < arr.length; i += size) pages.push(arr.slice(i, i + size));
      return pages;
    }

    function restoreApproved() {
      if (approved) restoreFields(approved, false);
      generateSheets(false);
    }
    function generateSheets(requested) {
      syncDisabledInputs();
      genButton.disabled = true;
      discard.hidden = !approved;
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
      var fStart = document.getElementById("fStart").valueAsNumber;
      var fEnd = document.getElementById("fEnd").valueAsNumber;
      var fLabel = document.getElementById("fLabel").value.trim() || "Damen";
      var mStart = document.getElementById("mStart").valueAsNumber;
      var mEnd = document.getElementById("mEnd").valueAsNumber;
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
        if (!Number.isInteger(fStart) || !Number.isInteger(fEnd) || fStart < 1 || fEnd < fStart || fEnd > 4999) {
          showError("Bitte gültigen Zahlenbereich für Damen (1 bis 4999) eingeben.");
          return;
        }
        for (var i = fStart; i <= fEnd; i++) {
          damenItems.push({ group: "damen", groupIdx: 0, label: fLabel, num: i });
          damenTags.push({ group: "damen", label: fLabel, num: i });
        }

      }

      var herrenItems = [];
      var herrenTags = [];
      if (mEnabled) {
        if (!Number.isInteger(mStart) || !Number.isInteger(mEnd) || mStart < 1 || mEnd < mStart || mEnd > 4999) {
          showError("Bitte gültigen Zahlenbereich für Herren (1 bis 4999) eingeben.");
          return;
        }
        for (var j = mStart; j <= mEnd; j++) {
          herrenItems.push({ group: "herren", groupIdx: 1, label: mLabel, num: j });
          herrenTags.push({ group: "herren", label: mLabel, num: j });
        }

      }

      var allItems = damenItems.concat(herrenItems);
      if (allItems.length > 300) {
        showError("Bitte maximal 300 Lose gleichzeitig erzeugen.");
        return;
      }

      try {
        baseUrlObj.search = ""; baseUrlObj.hash = "";
        QR.minVersion(baseUrlObj.toString() + "?l=0000");
        var key = JSON.stringify([baseUrlRaw, fEnabled ? [fStart,fEnd] : null, mEnabled ? [mStart,mEnd] : null, shouldShuffle]);
        var pending = !approved || approved.key !== key;
        genButton.textContent = pending ? "QR-Codes erstellen" : shouldShuffle ? "Neu mischen" : "QR-Codes erstellt";
        genButton.disabled = !pending && !shouldShuffle;
        discard.hidden = !pending || !approved;
        if (pending && !requested) {
          document.getElementById("qrPrintBtn").disabled = true;
          document.getElementById("qrCsvBtn").disabled = true;
          document.getElementById("summaryBar").style.display = "none";
          document.getElementById("sheets").replaceChildren();
          printNote.textContent = approved ? "Änderungen bestätigen oder verwerfen, um wieder zu drucken." : "Erstelle die QR-Codes für die Druckvorschau.";
          return;
        }
        if (requested) {
          var count = allItems.length;
          var question = pending ? count + (count === 1 ? " QR-Los erstellen?" : " QR-Lose erstellen?") : count + " Lose neu mischen?";
          var detail = !approved ? "Die Druckbögen und die Kontrollliste werden erstellt."
            : pending ? "Die bisherigen Druckbögen und die Kontrollliste werden ersetzt. Bereits gedruckte Codes bleiben gültig."
            : "Nur die Reihenfolge auf den Druckbögen und in der Kontrollliste ändert sich. Die Losnummern bleiben gleich.";
          if (!window.confirm(question + "\\n\\n" + detail)) {
            restoreApproved();
            return;
          }
        }
        var seed = requested ? Math.floor(Math.random() * 4294967296) : approved.seed;
        var state = seed;
        function random() {
          state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
          return state / 4294967296;
        }
        if (shouldShuffle) {
          shuffleArray(damenItems, random);
          shuffleArray(herrenItems, random);
          allItems = damenItems.concat(herrenItems);
        }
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
          '<span>Einheitliche QR-Größe <strong>' + qrMm + '</strong> · Raster ' + modules + ' × ' + modules + ' Module (Version ' + syncVer + ')</span>';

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
        saveState(key, seed);
        discard.hidden = true;
        genButton.disabled = !shouldShuffle;
        genButton.textContent = shouldShuffle ? "Neu mischen" : "QR-Codes erstellt";
        printNote.textContent = "Drucke die Bögen in Originalgröße (100 %) ohne Seitenränder.";
      } catch (err) {
        showError(err.message);
      }
    }

    discard.addEventListener("click", restoreApproved);
    genButton.addEventListener("click", function () { generateSheets(true); });
    document.getElementById("qrPrintBtn").addEventListener("click", function () { window.print(); });
    document.querySelector(".controls").addEventListener("input", function () { generateSheets(false); });
    loadState();
    generateSheets(false);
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

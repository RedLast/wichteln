import { readFileSync } from 'node:fs';
import { layoutFigures } from '../guest/numerals';
import { paperPose, swingStep } from '../guest/sceneMotion';
import { pendulumAt } from '../guest/pendulum';
import { frameArtwork } from '../guest/framing';
import { SCHAEFFLER_LOGO_DATA_URI } from './schaefflerLogo';
import { renderGuestPage } from '../../scripts/renderGuestPage';
import test from 'node:test';
import assert from 'node:assert/strict';
import { decodeTicket, encodeTicket } from './ticketCodec';
import { qrEncode, qrMinVersion, qrToSvgPath } from './qrEncoder';
import { buildSheets, DEFAULT_GENERATOR_CONFIG, validateSheets, shuffleRng, ticketSetKey } from './sheetBuilder';
import {
  buildOrgaCsv,
  buildStandaloneGeneratorHtml,
} from './standaloneExport';
import {
  clampProgress, dragProgress, getTapProgress, TAP_UNLOCK_COUNT,
  computeUnboxMotion,
  getUnboxStage,
  UNBOX_FINISH_THRESHOLD,
} from './unboxSlider';
import { faces, faceLines, logoHeight, ticketArt, ticketArtwork, scanHint } from './printTicket';
import { buildSheetsPdf } from './pdfExporter';

test('ticketCodec encodes and decodes Damen and Herren bijectively in 4 Base36 chars', () => {
  const seen = new Set<string>();

  for (let num = 1; num <= 4999; num++) {
    const damenCode = encodeTicket(0, num);
    assert.equal(damenCode.length, 4);
    if (damenCode.startsWith('0')) assert.equal(decodeTicket(damenCode.slice(1)), null);
    assert.match(damenCode, /^[0-9a-z]{4}$/);
    assert.equal(seen.has(damenCode), false);
    seen.add(damenCode);

    const decodedDamen = decodeTicket(damenCode);
    assert.deepEqual(decodedDamen, { group: 'damen', label: 'Damen', num });
    // Case-insensitive decoding
    assert.deepEqual(decodeTicket(damenCode.toUpperCase()), { group: 'damen', label: 'Damen', num });

    const herrenCode = encodeTicket(1, num);
    assert.equal(herrenCode.length, 4);
    assert.match(herrenCode, /^[0-9a-z]{4}$/);
    assert.equal(seen.has(herrenCode), false);
    seen.add(herrenCode);

    const decodedHerren = decodeTicket(herrenCode);
    assert.deepEqual(decodedHerren, { group: 'herren', label: 'Herren', num });
  }
});

test('ticketCodec rejects malformed, out-of-range, and tampered codes', () => {
  assert.equal(decodeTicket(null), null);
  assert.equal(decodeTicket(undefined), null);
  assert.equal(decodeTicket(''), null);
  assert.equal(decodeTicket('abcde'), null);
  assert.equal(decodeTicket('ab-1'), null);
  assert.equal(decodeTicket('zzzz'), null);

  // Tamper single character of valid code -> checksum must reject almost all mutations
  const valid = encodeTicket(0, 15);
  let rejectedMutations = 0;
  const alphabet = '0123456789abcdefghijklmnopqrstuvwxyz';
  for (const ch of alphabet) {
    if (ch === valid[3]) continue;
    const tampered = valid.slice(0, 3) + ch;
    if (decodeTicket(tampered) === null) rejectedMutations++;
  }
  assert.ok(rejectedMutations >= 30, `Expected checksum to reject tampered codes, rejected ${rejectedMutations}/35`);

  assert.throws(() => encodeTicket(0, 0), RangeError);
  assert.throws(() => encodeTicket(1, 5000), RangeError);
});

test('qrEncoder produces valid ISO/IEC 18004 grids with forced version sync', () => {
  const url = 'https://firma.github.io/wichteln/?l=' + encodeTicket(0, 1);
  const v = qrMinVersion(url);
  assert.ok(v >= 1 && v <= 10);

  const grid = qrEncode(url, v);
  const expectedSize = v * 4 + 17;
  assert.equal(grid.length, expectedSize);
  assert.equal(grid[0].length, expectedSize);

  // Check top-left 7x7 finder pattern corners and center
  assert.equal(grid[0][0], 1);
  assert.equal(grid[0][6], 1);
  assert.equal(grid[6][0], 1);
  assert.equal(grid[3][3], 1);
  assert.equal(grid[1][1], 0);

  // Forced higher version synchronizes module dimensions
  const forcedVer = Math.min(10, v + 2);
  const syncedGrid = qrEncode(url, forcedVer);
  assert.equal(syncedGrid.length, forcedVer * 4 + 17);

  const svg = qrToSvgPath(grid, 4);
  assert.equal(svg.full, expectedSize + 8);
  assert.equal(svg.viewBox, `0 0 ${expectedSize + 8} ${expectedSize + 8}`);
  assert.ok(svg.path.length > 100);

  assert.throws(() => qrMinVersion('https://example.com/' + 'a'.repeat(250)));
});

test('sheetBuilder paginates combined and split-gender A4 sheets with identical QR versions', () => {
  const combined = buildSheets(
    {
      ...DEFAULT_GENERATOR_CONFIG,
      baseUrl: 'https://firma.github.io/wichteln/',
      layout: '3x3',
      damen: { enabled: true, start: 1, end: 6, label: 'Damen' },
      herren: { enabled: true, start: 1, end: 6, label: 'Herren' },
      shuffle: false,
      splitGender: false,
    },
    () => 0.5
  );

  assert.equal(combined.ok, true);
  if (!combined.ok) return;
  assert.equal(combined.isPlaceholderUrl, false);
  assert.equal(combined.totalCount, 12);
  assert.equal(combined.pages.length, 2);
  assert.equal(combined.pages[0].length, 9);
  assert.equal(combined.pages[1].length, 3);
  assert.equal(combined.qrSizeMm, '37 × 37 mm');

  // Every QR grid must have the exact same synchronized dimensions
  const allGrids = combined.pages.flat().map((t) => t.grid.length);
  assert.ok(allGrids.every((sz) => sz === combined.modules));

  // Split gender places Damen (6) on page 1 and Herren (6) on page 2
  const split = buildSheets({
    ...DEFAULT_GENERATOR_CONFIG,
    baseUrl: 'https://firma.github.io/wichteln/',
    layout: '3x3',
    damen: { enabled: true, start: 1, end: 6, label: 'Damen' },
    herren: { enabled: true, start: 1, end: 6, label: 'Herren' },
    shuffle: false,
    splitGender: true,
  });
  assert.equal(split.ok, true);
  if (!split.ok) return;
  assert.equal(split.pages.length, 2);
  assert.ok(split.pages[0].every((t) => t.group === 'damen'));
  assert.ok(split.pages[1].every((t) => t.group === 'herren'));

  // 2x3 layout yields 6 per page and 44x44 mm
  const cards2x3 = buildSheets({
    ...DEFAULT_GENERATOR_CONFIG,
    baseUrl: 'https://firma.github.io/wichteln/',
    layout: '2x3',
    damen: { enabled: true, start: 1, end: 7, label: 'Damen' },
    herren: { enabled: false, start: 1, end: 6, label: 'Herren' },
    shuffle: false,
  });
  assert.equal(cards2x3.ok, true);
  if (!cards2x3.ok) return;
  assert.equal(cards2x3.pages.length, 2);
  assert.equal(cards2x3.pages[0].length, 6);
  assert.equal(cards2x3.pages[1].length, 1);
  assert.equal(cards2x3.qrSizeMm, '44 × 44 mm');

  // HERMA 97 x 42.3 mm default layout yields 12 per page (2x6) and 27x27 mm QR
  assert.equal(DEFAULT_GENERATOR_CONFIG.layout, 'herma97x42');
  const herma = buildSheets({
    ...DEFAULT_GENERATOR_CONFIG,
    baseUrl: 'https://firma.github.io/wichteln/',
    damen: { enabled: true, start: 1, end: 6, label: 'Damen' },
    herren: { enabled: true, start: 1, end: 6, label: 'Herren' },
    shuffle: false,
    splitGender: false,
  });
  assert.equal(herma.ok, true);
  if (!herma.ok) return;
  assert.equal(herma.pages.length, 1);
  assert.equal(herma.pages[0].length, 12);
  assert.equal(herma.qrSizeMm, '27 × 27 mm');
});

test('sheetBuilder returns inline errors for invalid configuration', () => {
  const badUrl = buildSheets({ ...DEFAULT_GENERATOR_CONFIG, baseUrl: 'not-a-url' });
  assert.equal(badUrl.ok, false);

  const noneEnabled = buildSheets({
    ...DEFAULT_GENERATOR_CONFIG,
    damen: { ...DEFAULT_GENERATOR_CONFIG.damen, enabled: false },
    herren: { ...DEFAULT_GENERATOR_CONFIG.herren, enabled: false },
  });
  assert.equal(noneEnabled.ok, false);

  const badRange = buildSheets({
    ...DEFAULT_GENERATOR_CONFIG,
    damen: { enabled: true, start: 10, end: 5, label: 'Damen' },
  });
  assert.equal(badRange.ok, false);

  const tooMany = buildSheets({
    ...DEFAULT_GENERATOR_CONFIG,
    damen: { enabled: true, start: 1, end: 200, label: 'Damen' },
    herren: { enabled: true, start: 1, end: 150, label: 'Herren' },
  });
  assert.equal(tooMany.ok, false);
});

test('sheetBuilder builds sequential unshuffled giftTagPages when includeGiftTags is enabled', () => {
  const built = buildSheets(
    {
      ...DEFAULT_GENERATOR_CONFIG,
      layout: '3x3',
      damen: { enabled: true, start: 1, end: 5, label: 'Damen' },
      herren: { enabled: true, start: 1, end: 5, label: 'Herren' },
      shuffle: true,
      splitGender: true,
      includeGiftTags: true,
    },
    () => 0.25
  );

  assert.equal(built.ok, true);
  if (!built.ok) return;
  assert.equal(built.giftTagPages.length, 2);
  assert.deepEqual(
    built.giftTagPages[0].map((t) => t.num),
    [1, 2, 3, 4, 5]
  );
  assert.ok(built.giftTagPages[0].every((t) => t.group === 'damen'));
  assert.deepEqual(
    built.giftTagPages[1].map((t) => t.num),
    [1, 2, 3, 4, 5]
  );
  assert.ok(built.giftTagPages[1].every((t) => t.group === 'herren'));

  const disabled = buildSheets({ ...DEFAULT_GENERATOR_CONFIG, includeGiftTags: false });
  assert.equal(disabled.ok, true);
  if (!disabled.ok) return;
  assert.equal(disabled.giftTagPages.length, 0);
});

test('unboxSlider stages and motion curves escalate smoothly from rest to finish line', () => {
  assert.equal(clampProgress(-0.5), 0);
  assert.equal(clampProgress(1.4), 1);
  assert.equal(clampProgress(Number.NaN), 0);

  assert.equal(getUnboxStage(0), 0);
  assert.equal(getUnboxStage(0.07), 0);
  assert.equal(getUnboxStage(0.08), 1);
  assert.equal(getUnboxStage(0.41), 1);
  assert.equal(getUnboxStage(0.42), 2);
  assert.equal(getUnboxStage(0.77), 2);
  assert.equal(getUnboxStage(0.78), 3);
  assert.equal(getUnboxStage(1), 3);

  const m0 = computeUnboxMotion(0);
  const m1 = computeUnboxMotion(0.25);
  const m2 = computeUnboxMotion(0.6);
  const m3 = computeUnboxMotion(0.86);
  const mDone = computeUnboxMotion(UNBOX_FINISH_THRESHOLD);

  assert.equal(m0.shakeIntensity, 0);
  assert.equal(m0.lidPeekY, 0);
  assert.equal(m0.starPeekOpacity, 0);
  assert.equal(m0.isFinishReached, false);

  assert.ok(m1.shakeIntensity > m0.shakeIntensity);
  assert.ok(m2.shakeIntensity > m1.shakeIntensity);
  assert.ok(m3.shakeIntensity > m2.shakeIntensity);
  assert.ok(m3.lidPeekY < m2.lidPeekY && m2.lidPeekY < m1.lidPeekY);
  assert.ok(m3.starPeekOpacity > 0 && m1.starPeekOpacity === 0);
  assert.equal(m3.isFinishReached, false);
  assert.equal(mDone.isFinishReached, true);
  assert.equal(computeUnboxMotion(getTapProgress(9)).endCap, 0);
  assert.equal(computeUnboxMotion(.91).endCap, .5);
  assert.equal(mDone.endCap, 1);
  assert.equal(computeUnboxMotion(1).endCap, 1);

  for (const state of [m0, m1, m2, m3, mDone]) {
    assert.equal(state.label, 'Schieben zum Öffnen');
  }
});

test('taps accumulate without decay, partial drags cannot undo them', () => {
  assert.equal(TAP_UNLOCK_COUNT, 10);
  assert.equal(getTapProgress(-1), 0);
  assert.equal(getTapProgress(10), 1);
  assert.equal(getTapProgress(11), 1);
  for (let i = 1; i < TAP_UNLOCK_COUNT; i++) {
    const baseline = getTapProgress(i);
    assert.equal(baseline, i / 10);
    assert.ok(baseline < UNBOX_FINISH_THRESHOLD);
    assert.equal(dragProgress(baseline, -180, 240, baseline), baseline);
    assert.equal(dragProgress(baseline, 240, 240, baseline), 1);
  }
  assert.equal(dragProgress(0, 0, 240, 0), 0);
  assert.equal(dragProgress(0, 230, 250, 0), UNBOX_FINISH_THRESHOLD);
});

test('same approved order survives styling, new layout, labels and gift tags', () => {
  const cfg = DEFAULT_GENERATOR_CONFIG;
  const modified = { ...cfg, cardTitle: 'Advent', layout: '2x3' as const, showRef: true, includeGiftTags: true };
  const urls = (config: typeof cfg) => {
    const result = buildSheets(config, shuffleRng(7213));
    assert.ok(result.ok);
    return result.pages.flat().map(item => item.url);
  };
  assert.deepEqual(urls(cfg), urls(modified));
  assert.equal(ticketSetKey(cfg), ticketSetKey(modified));
  for (const patch of [{ shuffle: false }, { baseUrl: 'https://example.com' },
    { damen: { ...cfg.damen, end: 9 } }, { herren: { ...cfg.herren, enabled: false } }]) {
    assert.notEqual(ticketSetKey(cfg), ticketSetKey({ ...cfg, ...patch }));
  }
  assert.equal(validateSheets({ ...cfg, damen: { ...cfg.damen, end: 1.2 } }).ok, false);
  assert.equal(validateSheets({ ...cfg, baseUrl: 'https://example.com/' + 'a'.repeat(240) }).ok, false);
});

test('turning the paper stars tracks the slider and unwinds on a reversal', () => {
  for (const progress of [0, .1, .6, .9, .4, 1, 0]) {
    const rest = paperPose(progress, .8, 0);
    assert.equal(rest.rotation, 67.5 * progress);
    assert.equal(Math.abs(rest.rock) + Math.abs(rest.lag) + rest.hop, 0);
    for (let step = 0; step < 100; step++) {
      const pose = paperPose(progress, step / 10, 1);
      assert.ok(Math.abs(pose.rotation - rest.rotation) <= 7.001);
      assert.ok(Math.abs(pose.rock) <= 1 && Math.abs(pose.lag) <= 1);
      assert.ok(pose.hop >= 0 && pose.hop <= 1);
    }
  }
});

test('the drawn figures are centered, distinct and legible for every printable number', () => {
  const digits = Array.from('0123456789', n => layoutFigures(n)[0].path);
  assert.equal(new Set(digits).size, 10);
  for (let n = 1; n <= 4999; n++) {
    const value = String(n);
    const glyphs = layoutFigures(value);
    assert.deepEqual(glyphs.map(g => g.path), Array.from(value, d => digits[Number(d)]));
    const last = glyphs[glyphs.length - 1];
    assert.ok(Math.abs(glyphs[0].x + last.x + last.width - 300) < .001);
    for (const [i, g] of glyphs.entries()) {
      if (i) assert.ok(g.x > glyphs[i - 1].x + glyphs[i - 1].width + 6);
      assert.ok(g.scale >= .73 && g.x >= 32 - .001 && g.y >= 100);
      assert.ok(g.x + g.width <= 268.001 && g.y + g.scale * 100 < 209);
    }
  }
});

test('the gift and drawn ticket stay inside the frame above the controls', () => {
  for (const width of [280, 320, 390, 430, 768, 1280, 1920]) {
    for (const height of [320, 390, 568, 812, 915, 1024, 1440]) {
      const { scale, top, ground } = frameArtwork(width, height);
      assert.ok(Math.abs(top + 382 * scale - ground) < .001);
      // Side stars span x=2..470. The ticket stays within a 350-unit
      // envelope even at the maximum tilt allowed by balanceCard.
      assert.ok(476 * scale < width && 350 * scale < width);
      const short = height < 500;
      const titleEnd = short ? .19 : (width / height > .59 ? .24 : .304);
      assert.ok(top + 20 * scale > height * titleEnd);
      const controls = short ? .97 * height - 46 : .91 * height - Math.min(66, Math.max(52, height * .076));
      assert.ok(ground + 11 * scale < controls);
    }
  }
});

test('star swing survives a reversal and is consistent at 60 and 120 Hz', () => {
  const run = (hz: number) => {
    let a = { angle: 0, speed: 0 };
    for (let i = 0; i < hz / 2; i++) {
      const impulse = i === 0 ? 1.6 : i === hz / 4 ? -1.6 : 0;
      a = swingStep(a.angle, a.speed, impulse, 1 / hz);
    }
    return a;
  };
  const a = run(60), b = run(120);
  assert.ok(Math.abs(a.angle - b.angle) < 1e-8);
  assert.ok(Math.abs(a.speed - b.speed) < 1e-8);
  assert.ok(a.angle < -.01);
  assert.ok(Math.abs(swingStep(a.angle, a.speed, 0, 2).angle) < .001);
});

test('ticket continues at its release angle and velocity, then comes to rest', () => {
  for (const angle of [-.19, 0, .19]) {
    for (const speed of [-1.6, 0, 1.6]) {
      assert.equal(pendulumAt(angle, speed, 0), angle);
      const velocity = (pendulumAt(angle, speed, 1e-6) - angle) * 1e6;
      assert.ok(Math.abs(velocity - speed) < .00003);
      assert.ok(Math.abs(pendulumAt(angle, speed, 2.1)) < .001);
    }
  }
  assert.ok(pendulumAt(.15, 0, .3) < 0);
});

test('published guest page matches the shared controller, markup, artwork and offline font', () => {
  const html = renderGuestPage();
  assert.equal(readFileSync('docs/index.html', 'utf8'), html, 'Run npm run pages');
  assert.ok(html.includes('src="' + SCHAEFFLER_LOGO_DATA_URI + '"'));
  assert.doesNotMatch(html, /\.guest-header img\s*\{[^}]*filter:|listening-room|projectParcel|room\.webp|rotateY\(/);
  assert.ok(html.includes('function decodeTicket'));
  assert.ok(html.includes('<html lang="de" data-theme="dark">'));
  assert.equal(html.includes('id="themeToggle"'), false);
  for (const group of ['Damen', 'Herren']) {
    assert.ok(html.includes(`<h1><em>Dein</em> Wichtel-Los<span class="ticket-sr"> · ${group}</span></h1>`));
  }
  assert.doesNotMatch(html, /Loslassen|Wird geöffnet|numberReel|reelRun/i);
  assert.ok(html.includes('id="unboxTrack"'));
  assert.doesNotMatch(html, /navigator\.vibrate|touch-switch|triggerHaptic|fir-branches/);
  for (const marker of ['pointerup', 'pointercancel',
    'lostpointercapture', 'tap-burst', 'requestAnimationFrame', 'cancelAnimationFrame',
    'paper-ornaments', 'hanger-left', 'hanger-right', 'folded-star', 'block-print', 'swingStep',
    'tapHop', 'liftLid', 'gift-tag-swing', 'swing-handle', 'prefers-reduced-motion',
    'selvage', 'ticket-paper', 'id="bigNumber"', 'takeTicket', 'Fraunces']) {
    assert.ok(html.includes(marker), marker);
  }
  assert.doesNotMatch(html, /scene-flake|Schneekristall|fonts\.googleapis|fonts\.gstatic|10× antippen|\.click\(\)/);
  assert.equal(html.includes('roll-progress'), false);
  assert.equal(html.includes('unbox-tick'), false);
  assert.equal(html.includes('unbox-bars'), false);
  assert.equal(html.includes('filter: blur('), false);
  assert.equal(html.includes('Weiter ziehen'), false);
  assert.equal(html.includes('Das Geschenk bewegt sich bereits'), false);
  assert.equal(html.includes('Ziehe den Regler nach rechts'), false);
  assert.equal(html.includes('id="leadText"'), false);
  assert.equal(html.includes('Copyright Schaeffler Technologies'), false);
  assert.equal(html.includes('Suche das Geschenk mit der Nummer'), false);

  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length >= 1, 'Expected inline reveal script block');
  for (const m of scripts) {
    assert.doesNotThrow(() => new Function(m[1]));
  }
});

test('standaloneGeneratorHtml embeds valid script, dark default, gift tags, offline QR, CSV export, and zero removed labels', () => {
  const html = buildStandaloneGeneratorHtml(DEFAULT_GENERATOR_CONFIG);
  assert.equal(readFileSync('public/generator.html', 'utf8'), html, 'Run npm run pages');
  assert.ok(html.includes('window.confirm('));
  assert.doesNotMatch(html, /print-group|Beschriftung auf Los/);
  assert.doesNotMatch(html, /fonts\.googleapis|fonts\.gstatic/);
  assert.ok(html.includes('data:image/png;base64,'));
  assert.ok(html.includes('https://redlast.github.io/wichteln/'));
  assert.ok(html.includes('Wichtel-Kontrollliste.csv'));
  assert.ok(html.includes('saved ? saved === "dark" : true'));
  assert.ok(html.includes('id="qrGiftTags"'));
  assert.ok(html.includes('t-gift-plate'));
  assert.ok(html.includes('t-band-group'));
  assert.ok(html.includes('t-band-tag'));
  assert.ok(html.includes('value="herma97x42" selected'));
  assert.ok(html.includes('96.52mm'));
  assert.ok(html.includes('42.33mm'));
  assert.ok(html.includes('t-fill-svg'));
  assert.ok(html.includes('color-scheme: light !important'));
  assert.equal(html.includes('t-pattern'), false);
  assert.equal(html.includes('QR-Code mit der Kamera scannen'), false);
  assert.equal(html.includes('Jade · Weihnachtsstern'), false);
  assert.equal(html.includes('Eisblau · Winter-Tanne'), false);
  assert.equal(/\balert\s*\(/.test(html), false, 'Standalone generator must not call window.alert');

  // Verify the embedded <script> blocks parse with zero JavaScript syntax errors
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length >= 2, 'Expected inline theme + generator script blocks');
  for (const m of scripts) {
    assert.doesNotThrow(() => new Function(m[1]));
  }
});

test('buildOrgaCsv outputs UTF-8 BOM semicolon checklist matching all tickets', () => {
  const built = buildSheets({
    ...DEFAULT_GENERATOR_CONFIG,
    damen: { enabled: true, start: 1, end: 2, label: 'Damen' },
    herren: { enabled: true, start: 1, end: 1, label: 'Herren' },
    shuffle: false,
  });
  assert.equal(built.ok, true);
  if (!built.ok) return;

  const csv = buildOrgaCsv(built);
  assert.equal(csv.startsWith('\uFEFFSeite;Variante;Losnummer;Code;URL\r\n'), true);
  const lines = csv.slice(1).trim().split('\r\n');
  assert.equal(lines.length, 4); // header + 3 tickets
  assert.ok(lines[1].startsWith('1;Damen;1;'));
  assert.ok(lines[3].startsWith('1;Herren;1;'));
});

test('all printed faces keep the QR including its quiet zone free of text and artwork', () => {
  for (const layout of ['herma97x42', '3x3', '2x3'] as const) {
    const { width, height, qr: [left, top, size], logo: [lx,ly,lw] } = faces[layout];
    assert.equal(size, { herma97x42: 27, '3x3': 37, '2x3': 44 }[layout]);
    assert.ok(left > 0 && top > 0 && left + size < width && top + size < height);
    assert.ok(lx + lw <= left || ly + logoHeight(lw) <= top);
    assert.ok(lx >= 2 && ly >= 2 && lx + lw <= width - 2);
    for (const { y, pt } of Object.values(faceLines(layout))) {
      assert.ok(y - pt * .6 * 25.4 / 72 > ly + logoHeight(lw));
    }
    // A Bézier lies inside its control points' convex hull. Check the bounds
    // of each shape, including its control points, against the entire QR area.
    for (const blue of [false, true]) {
      for (const shape of ticketArt(layout, blue)) {
        const points = shape.path.flatMap(s => s.c);
        const xs = points.filter((_, i) => i % 2 === 0);
        const ys = points.filter((_, i) => i % 2 === 1);
        assert.ok(Math.min(...xs) > 0 && Math.max(...xs) < width);
        assert.ok(Math.min(...ys) > 0 && Math.max(...ys) < height);
        assert.ok(Math.min(...xs) >= left + size || Math.max(...xs) <= left ||
          Math.max(...ys) <= top || Math.min(...ys) >= top + size, layout);
      }
    }
    assert.deepEqual(Object.keys(faceLines(layout)), ['title', 'event', 'hint']);
    for (const { x, y, w, pt } of Object.values(faceLines(layout))) {
      const halfHeight = pt * 25.4 / 72 * .6;
      assert.ok(x >= left + size || x + w <= left || y + halfHeight < top || y - halfHeight > top + size);
    }
    const cfg = { ...DEFAULT_GENERATOR_CONFIG, layout, shuffle: false };
    const generated = buildSheets(cfg);
    assert.ok(generated.ok);
    const doc = buildSheetsPdf(generated, cfg);
    assert.equal(doc.getNumberOfPages(), generated.pages.length);
    assert.notEqual(ticketArtwork[layout].herren, ticketArtwork[layout].damen);
  }
  assert.ok(buildStandaloneGeneratorHtml(DEFAULT_GENERATOR_CONFIG).includes(scanHint));
});

test('pdfExporter builds valid colored A4 vector PDFs for HERMA 97x42.3 mm and gift tags', () => {
  const cfg = {
    ...DEFAULT_GENERATOR_CONFIG,
    layout: 'herma97x42' as const,
    damen: { enabled: true, start: 1, end: 6, label: 'Damen' },
    herren: { enabled: true, start: 1, end: 6, label: 'Herren' },
    includeGiftTags: true,
    showRef: true,
    shuffle: false,
  };
  const built = buildSheets(cfg);
  assert.equal(built.ok, true);
  if (!built.ok) return;

  const doc = buildSheetsPdf(built, cfg);
  assert.equal(doc.getNumberOfPages(), 2); // 12 tickets on page 1 + 12 gift tags on page 2
  const pdfBytes = new Uint8Array(doc.output('arraybuffer'));
  const header = new TextDecoder('latin1').decode(pdfBytes.slice(0, 8));
  assert.ok(header.startsWith('%PDF-'), `Expected PDF header, got ${header}`);
  assert.ok(pdfBytes.length > 5000, 'Expected substantial vector PDF payload');
});

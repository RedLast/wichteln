import test from 'node:test';
import assert from 'node:assert/strict';
import { decodeTicket, encodeTicket } from './ticketCodec';
import { qrEncode, qrMinVersion, qrToSvgPath } from './qrEncoder';
import { buildSheets, DEFAULT_GENERATOR_CONFIG } from './sheetBuilder';
import { buildStandaloneIndexHtml } from './standaloneExport';

test('ticketCodec encodes and decodes Damen and Herren bijectively in 4 Base36 chars', () => {
  const seen = new Set<string>();

  for (const num of [1, 2, 7, 42, 250, 1234, 4999]) {
    const damenCode = encodeTicket(0, num);
    assert.equal(damenCode.length, 4);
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

test('standaloneExport embeds Schaeffler logo and decoder cleanly', () => {
  const html = buildStandaloneIndexHtml();
  assert.ok(html.includes('data:image/png;base64,'));
  assert.ok(html.includes('Copyright Schaeffler Technologies AG &amp; Co. KG, 2026'));
  assert.ok(html.includes('function decodeTicket'));
});

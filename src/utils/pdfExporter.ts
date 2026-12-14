import { jsPDF } from 'jspdf';
import type {
  GeneratedTicket,
  GeneratorConfig,
  GiftTagItem,
  SheetBuildSuccess,
} from './sheetBuilder';
import { SCHAEFFLER_LOGO_DATA_URI } from './schaefflerLogo';

type Rgb = readonly [number, number, number];

const COLORS = {
  white: [255, 255, 255] as Rgb,
  black: [0, 0, 0] as Rgb,
  ink: [34, 41, 38] as Rgb,
  text: [44, 44, 44] as Rgb,
  muted: [100, 100, 100] as Rgb,
  subtle: [131, 131, 131] as Rgb,
  forest: [0, 96, 59] as Rgb,
  green: [0, 137, 61] as Rgb,
  gold: [184, 134, 45] as Rgb,
  chili: [180, 35, 44] as Rgb,
  damen: {
    bandFill: [245, 230, 238] as Rgb,
    bandBorder: [223, 183, 203] as Rgb,
    cardBorder: [201, 138, 169] as Rgb,
    hermaBorder: [223, 183, 203] as Rgb,
    accent: [142, 36, 92] as Rgb,
    tagText: [122, 75, 99] as Rgb,
    strokeLight: [201, 138, 169] as Rgb,
  },
  herren: {
    bandFill: [228, 237, 245] as Rgb,
    bandBorder: [180, 203, 224] as Rgb,
    cardBorder: [138, 174, 198] as Rgb,
    hermaBorder: [180, 203, 224] as Rgb,
    accent: [28, 63, 94] as Rgb,
    tagText: [72, 100, 125] as Rgb,
    strokeLight: [138, 174, 198] as Rgb,
  },
};

function sanitizeWinAnsi(input: string): string {
  return input
    .replace(/\u2026/g, '...')
    .replace(/\u2013|\u2014/g, '-')
    .replace(/\u201E|\u201C|\u201D/g, '"')
    .replace(/\u2018|\u2019/g, "'")
    .replace(/[^\x20-\xFF]/g, '');
}

function setFill(doc: jsPDF, rgb: Rgb): void {
  doc.setFillColor(rgb[0], rgb[1], rgb[2]);
}

function setDraw(doc: jsPDF, rgb: Rgb): void {
  doc.setDrawColor(rgb[0], rgb[1], rgb[2]);
}

function setText(doc: jsPDF, rgb: Rgb): void {
  doc.setTextColor(rgb[0], rgb[1], rgb[2]);
}

function drawPolygon(
  doc: jsPDF,
  points: ReadonlyArray<readonly [number, number]>,
  style: 'F' | 'S' | 'FD' = 'F',
  closed = true
): void {
  if (points.length < 2) return;
  const deltas: number[][] = [];
  for (let i = 1; i < points.length; i++) {
    deltas.push([points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]]);
  }
  doc.lines(deltas, points[0][0], points[0][1], [1, 1], style, closed);
}

function drawFourPointStar(doc: jsPDF, cx: number, cy: number, rOuter: number, rgb: Rgb): void {
  const rInner = rOuter * 0.34;
  const pts: Array<[number, number]> = [
    [cx, cy - rOuter],
    [cx + rInner, cy - rInner],
    [cx + rOuter, cy],
    [cx + rInner, cy + rInner],
    [cx, cy + rOuter],
    [cx - rInner, cy + rInner],
    [cx - rOuter, cy],
    [cx - rInner, cy - rInner],
  ];
  setFill(doc, rgb);
  drawPolygon(doc, pts, 'F', true);
}

function drawDamenEmblem(doc: jsPDF, x: number, y: number, size: number): void {
  const s = size / 24;
  const mapPt = (px: number, py: number): [number, number] => [x + px * s, y + py * s];

  // Diagonal rays behind star
  setDraw(doc, COLORS.damen.strokeLight);
  doc.setLineWidth(Math.max(0.22, 1.1 * s));
  doc.line(x + 6.8 * s, y + 6.8 * s, x + 17.2 * s, y + 17.2 * s);
  doc.line(x + 17.2 * s, y + 6.8 * s, x + 6.8 * s, y + 17.2 * s);

  // 8-point poinsettia star
  const starPts = [
    mapPt(12, 2.5),
    mapPt(14.3, 9.5),
    mapPt(21.5, 12),
    mapPt(14.3, 14.5),
    mapPt(12, 21.5),
    mapPt(9.7, 14.5),
    mapPt(2.5, 12),
    mapPt(9.7, 9.5),
  ];
  setFill(doc, COLORS.damen.bandFill);
  setDraw(doc, COLORS.damen.accent);
  doc.setLineWidth(Math.max(0.25, 1.3 * s));
  drawPolygon(doc, starPts, 'FD', true);

  // Champagne gold center dot
  setFill(doc, COLORS.gold);
  doc.circle(x + 12 * s, y + 12 * s, 2.1 * s, 'F');
}

function drawHerrenEmblem(doc: jsPDF, x: number, y: number, size: number): void {
  const s = size / 24;
  const mapPt = (px: number, py: number): [number, number] => [x + px * s, y + py * s];

  // Right-half ice tint
  setFill(doc, COLORS.herren.bandFill);
  drawPolygon(doc, [mapPt(12, 5), mapPt(17.5, 12.5), mapPt(12, 12.5)], 'F', true);
  drawPolygon(doc, [mapPt(12, 10.5), mapPt(20, 19), mapPt(12, 19)], 'F', true);

  // Tree outline & trunk
  setDraw(doc, COLORS.herren.accent);
  doc.setLineWidth(Math.max(0.25, 1.3 * s));
  drawPolygon(doc, [mapPt(12, 5), mapPt(6.5, 12.5), mapPt(17.5, 12.5)], 'S', true);
  drawPolygon(
    doc,
    [mapPt(8.5, 12.5), mapPt(4, 19), mapPt(20, 19), mapPt(15.5, 12.5)],
    'S',
    false
  );
  doc.rect(x + 10.4 * s, y + 19 * s, 3.2 * s, 3 * s, 'S');

  // Top gold cross-star
  setDraw(doc, COLORS.gold);
  doc.setLineWidth(Math.max(0.24, 1.25 * s));
  doc.line(x + 12 * s, y + 1.5 * s, x + 12 * s, y + 3.9 * s);
  doc.line(x + 10.8 * s, y + 2.7 * s, x + 13.2 * s, y + 2.7 * s);

  // Red bauble dot
  setFill(doc, COLORS.chili);
  doc.circle(x + 9.8 * s, y + 16.2 * s, 1.25 * s, 'F');
}

function drawQrVector(doc: jsPDF, grid: Uint8Array[], x: number, y: number, sizeMm: number): void {
  const quiet = 4;
  const count = grid.length;
  const full = count + quiet * 2;
  const mod = sizeMm / full;

  setFill(doc, COLORS.white);
  doc.rect(x, y, sizeMm, sizeMm, 'F');

  // Slight overlap avoids hairline anti-aliasing gaps between adjacent QR squares
  const eps = 0.015;
  setFill(doc, COLORS.black);
  for (let r = 0; r < count; r++) {
    let runStart = -1;
    for (let c = 0; c <= count; c++) {
      const dark = c < count && grid[r][c] === 1;
      if (dark && runStart === -1) {
        runStart = c;
      } else if (!dark && runStart !== -1) {
        const runLen = c - runStart;
        doc.rect(
          x + (runStart + quiet) * mod,
          y + (r + quiet) * mod,
          runLen * mod + eps,
          mod + eps,
          'F'
        );
        runStart = -1;
      }
    }
  }
}

function fitTextSingleLine(doc: jsPDF, rawText: string, maxWidthMm: number): string {
  const text = sanitizeWinAnsi(rawText);
  if (doc.getTextWidth(text) <= maxWidthMm) return text;
  let trimmed = text;
  while (trimmed.length > 1 && doc.getTextWidth(trimmed + '...') > maxWidthMm) {
    trimmed = trimmed.slice(0, -1);
  }
  return trimmed + '...';
}

function drawCardFrameAndBand(
  doc: jsPDF,
  opts: {
    x: number;
    y: number;
    w: number;
    h: number;
    bandH: number;
    padX: number;
    markerW: number;
    markerH: number;
    groupFontPt: number;
    tagFontPt: number;
    starR: number;
    isHerma: boolean;
    isHerren: boolean;
    groupLabel: string;
    tagLabel: string;
  }
): void {
  const palette = opts.isHerren ? COLORS.herren : COLORS.damen;
  const radius = opts.isHerma ? 1.4 : 1.2;

  // Card white background
  setFill(doc, COLORS.white);
  doc.roundedRect(opts.x, opts.y, opts.w, opts.h, radius, radius, 'F');

  // Top colored band (rounded top corners, square bottom edge)
  setFill(doc, palette.bandFill);
  doc.roundedRect(opts.x, opts.y, opts.w, opts.bandH, radius, radius, 'F');
  doc.rect(opts.x, opts.y + opts.bandH - radius, opts.w, radius, 'F');

  // Bottom border of band
  setDraw(doc, palette.bandBorder);
  doc.setLineWidth(0.28);
  doc.setLineDashPattern([], 0);
  doc.line(opts.x, opts.y + opts.bandH, opts.x + opts.w, opts.y + opts.bandH);

  // Solid accent marker bar on bottom-left of band
  setFill(doc, palette.accent);
  doc.rect(
    opts.x + opts.padX,
    opts.y + opts.bandH - opts.markerH,
    opts.markerW,
    opts.markerH,
    'F'
  );

  // Band text (left group label + right star + tag)
  const centerY = opts.y + opts.bandH * 0.5 + opts.groupFontPt * 0.11;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(opts.tagFontPt);
  setText(doc, palette.tagText);
  const tagTxt = sanitizeWinAnsi(opts.tagLabel.toUpperCase());
  const tagWidth = doc.getTextWidth(tagTxt);
  const tagX = opts.x + opts.w - opts.padX - tagWidth;
  doc.text(tagTxt, tagX, centerY);

  drawFourPointStar(
    doc,
    tagX - 1.2 - opts.starR,
    opts.y + opts.bandH * 0.5,
    opts.starR,
    COLORS.gold
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(opts.groupFontPt);
  setText(doc, palette.accent);
  const maxGroupW = tagX - 3.6 - opts.starR * 2 - (opts.x + opts.padX);
  const groupTxt = fitTextSingleLine(doc, `» ${opts.groupLabel.toUpperCase()}`, Math.max(12, maxGroupW));
  doc.text(groupTxt, opts.x + opts.padX, centerY);

  // Outer card border (solid on HERMA stickers, dashed cut-line on 3x3 / 2x3)
  setDraw(doc, opts.isHerma ? palette.hermaBorder : palette.cardBorder);
  doc.setLineWidth(0.3);
  if (opts.isHerma) {
    doc.setLineDashPattern([], 0);
  } else {
    doc.setLineDashPattern([1.2, 1.0], 0);
  }
  doc.roundedRect(opts.x, opts.y, opts.w, opts.h, radius, radius, 'S');
  doc.setLineDashPattern([], 0);
}

function drawStandardSheetChrome(
  doc: jsPDF,
  eyebrowSuffix: string,
  footerLeft: string,
  pageNumber: number,
  totalPages: number
): void {
  // Header eyebrow
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.6);
  setText(doc, COLORS.forest);
  doc.text('2026', 20, 16.5);
  const yWidth = doc.getTextWidth('2026');
  doc.setFont('helvetica', 'normal');
  setText(doc, COLORS.muted);
  doc.text(`  ${sanitizeWinAnsi(eyebrowSuffix)}`, 20 + yWidth, 16.5);

  // Schaeffler logo top-right (560x64 -> 30mm x 3.43mm)
  try {
    doc.addImage(SCHAEFFLER_LOGO_DATA_URI, 'PNG', 160, 13.2, 30, 3.43);
  } catch {
    // Ignore image load failures in non-DOM test runtimes
  }

  // Footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  setText(doc, COLORS.muted);
  doc.text(sanitizeWinAnsi(footerLeft), 20, 275.5);

  const totalTxt = ` / ${totalPages}`;
  const numTxt = String(pageNumber);
  const totalW = doc.getTextWidth(totalTxt);
  doc.setFont('helvetica', 'bold');
  const numW = doc.getTextWidth(numTxt);
  setText(doc, COLORS.text);
  doc.text(numTxt, 190 - totalW - numW, 275.5);
  doc.setFont('helvetica', 'normal');
  setText(doc, COLORS.muted);
  doc.text(totalTxt, 190 - totalW, 275.5);

  // Legal line
  doc.setFontSize(7);
  setText(doc, COLORS.subtle);
  const legal = 'Copyright Schaeffler Technologies AG & Co. KG, 2026 - All rights reserved.';
  doc.text(legal, 190 - doc.getTextWidth(legal), 283);
}

function drawTicketCard(
  doc: jsPDF,
  item: GeneratedTicket,
  layout: GeneratorConfig['layout'],
  eventLine: string,
  cardTitle: string,
  showRef: boolean,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  const isHerren = item.group === 'herren';
  const isHerma = layout === 'herma97x42';
  const palette = isHerren ? COLORS.herren : COLORS.damen;

  const bandH = isHerma ? 7.4 : layout === '2x3' ? 11.4 : 10.2;
  const padX = isHerma ? 3 : layout === '2x3' ? 4.5 : 3.2;

  drawCardFrameAndBand(doc, {
    x,
    y,
    w,
    h,
    bandH,
    padX,
    markerW: isHerma ? 13 : layout === '2x3' ? 16 : 12,
    markerH: isHerma ? 1.0 : layout === '2x3' ? 1.3 : 1.2,
    groupFontPt: isHerma ? 6.8 : layout === '2x3' ? 8.2 : 7.4,
    tagFontPt: isHerma ? 5.4 : layout === '2x3' ? 6.4 : 5.8,
    starR: isHerma ? 0.95 : 1.1,
    isHerma,
    isHerren,
    groupLabel: item.label,
    tagLabel: 'WICHTELN',
  });

  const bodyY = y + bandH;
  const bodyH = h - bandH;

  if (isHerma) {
    const qrSize = 27;
    const qrX = x + 3;
    const qrY = bodyY + (bodyH - qrSize) / 2;
    drawQrVector(doc, item.grid, qrX, qrY, qrSize);

    const emblemSize = 11.5;
    const emblemX = x + w - 3 - emblemSize;
    const emblemY = bodyY + (bodyH - emblemSize) / 2;
    if (isHerren) {
      drawHerrenEmblem(doc, emblemX, emblemY, emblemSize);
    } else {
      drawDamenEmblem(doc, emblemX, emblemY, emblemSize);
    }

    const metaX = qrX + qrSize + 3.2;
    const metaMaxW = Math.max(16, emblemX - 2.5 - metaX);
    const midY = bodyY + bodyH / 2;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.6);
    setText(doc, palette.accent);
    doc.text(fitTextSingleLine(doc, eventLine.toUpperCase(), metaMaxW), metaX, midY - 1.6);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    setText(doc, COLORS.ink);
    doc.text(fitTextSingleLine(doc, cardTitle, metaMaxW), metaX, midY + 3.2);
  } else if (layout === '2x3') {
    const qrSize = 44;
    const qrX = x + 4.5;
    const qrY = bodyY + (bodyH - qrSize) / 2;
    drawQrVector(doc, item.grid, qrX, qrY, qrSize);

    const metaX = qrX + qrSize + 4.5;
    const metaMaxW = Math.max(18, x + w - 4 - metaX);
    const emblemSize = 14.5;
    const emblemY = bodyY + 12;
    if (isHerren) {
      drawHerrenEmblem(doc, metaX, emblemY, emblemSize);
    } else {
      drawDamenEmblem(doc, metaX, emblemY, emblemSize);
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.1);
    setText(doc, palette.accent);
    doc.text(
      fitTextSingleLine(doc, eventLine.toUpperCase(), metaMaxW),
      metaX,
      emblemY + emblemSize + 5.5
    );

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11.8);
    setText(doc, COLORS.text);
    doc.text(
      fitTextSingleLine(doc, cardTitle, metaMaxW),
      metaX,
      emblemY + emblemSize + 11.2
    );
  } else {
    // 3x3 layout
    const headX = x + 3.6;
    const emblemSize = 7.5;
    const emblemX = x + w - 3.6 - emblemSize;
    const headMaxW = Math.max(18, emblemX - 1.5 - headX);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.8);
    setText(doc, palette.accent);
    doc.text(fitTextSingleLine(doc, eventLine.toUpperCase(), headMaxW), headX, bodyY + 5.4);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    setText(doc, COLORS.text);
    doc.text(fitTextSingleLine(doc, cardTitle, headMaxW), headX, bodyY + 9.8);

    if (isHerren) {
      drawHerrenEmblem(doc, emblemX, bodyY + 3.1, emblemSize);
    } else {
      drawDamenEmblem(doc, emblemX, bodyY + 3.1, emblemSize);
    }

    const qrSize = 37;
    const qrX = x + (w - qrSize) / 2;
    const qrY = bodyY + 15.5;
    drawQrVector(doc, item.grid, qrX, qrY, qrSize);
  }

  if (showRef) {
    doc.setFont('courier', 'normal');
    doc.setFontSize(isHerma ? 5.8 : 6.4);
    setText(doc, COLORS.subtle);
    const refText = `${isHerren ? 'H' : 'D'} · Nr. ${item.num}`;
    doc.text(refText, x + w - 2.8 - doc.getTextWidth(refText), y + h - 1.5);
  }
}

function drawGiftTagCard(
  doc: jsPDF,
  tag: GiftTagItem,
  layout: GeneratorConfig['layout'],
  eventLine: string,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  const isHerren = tag.group === 'herren';
  const isHerma = layout === 'herma97x42';
  const palette = isHerren ? COLORS.herren : COLORS.damen;

  const bandH = isHerma ? 7.4 : layout === '2x3' ? 11.4 : 10.2;
  const padX = isHerma ? 3 : layout === '2x3' ? 4.5 : 3.2;

  drawCardFrameAndBand(doc, {
    x,
    y,
    w,
    h,
    bandH,
    padX,
    markerW: isHerma ? 13 : layout === '2x3' ? 16 : 12,
    markerH: isHerma ? 1.0 : layout === '2x3' ? 1.3 : 1.2,
    groupFontPt: isHerma ? 6.8 : layout === '2x3' ? 8.2 : 7.4,
    tagFontPt: isHerma ? 5.4 : layout === '2x3' ? 6.4 : 5.8,
    starR: isHerma ? 0.95 : 1.1,
    isHerma,
    isHerren,
    groupLabel: tag.label,
    tagLabel: 'GESCHENK',
  });

  const bodyY = y + bandH;
  const bodyH = h - bandH;

  if (isHerma) {
    const emblemSize = 11.5;
    const emblemX = x + 3.2;
    const emblemY = bodyY + (bodyH - emblemSize) / 2;
    if (isHerren) {
      drawHerrenEmblem(doc, emblemX, emblemY, emblemSize);
    } else {
      drawDamenEmblem(doc, emblemX, emblemY, emblemSize);
    }

    const plateW = 28;
    const plateH = 24;
    const plateX = x + w - 3.2 - plateW;
    const plateY = bodyY + (bodyH - plateH) / 2;

    const metaX = emblemX + emblemSize + 2.5;
    const metaMaxW = Math.max(16, plateX - 2.5 - metaX);
    const midY = bodyY + bodyH / 2;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.6);
    setText(doc, palette.accent);
    doc.text(fitTextSingleLine(doc, eventLine.toUpperCase(), metaMaxW), metaX, midY - 1.6);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    setText(doc, COLORS.ink);
    doc.text(fitTextSingleLine(doc, 'Geschenk-Etikett', metaMaxW), metaX, midY + 3.2);

    // Tinted number plate
    setFill(doc, palette.bandFill);
    setDraw(doc, palette.bandBorder);
    doc.setLineWidth(0.3);
    doc.roundedRect(plateX, plateY, plateW, plateH, 1.8, 1.8, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.5);
    setText(doc, palette.accent);
    const cap = 'GESCHENK NR.';
    doc.text(cap, plateX + (plateW - doc.getTextWidth(cap)) / 2, plateY + 6.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(24);
    const numStr = String(tag.num);
    doc.text(numStr, plateX + (plateW - doc.getTextWidth(numStr)) / 2, plateY + 17.8);
  } else {
    const headX = x + 3.6;
    const emblemSize = 7.5;
    const emblemX = x + w - 3.6 - emblemSize;
    const headMaxW = Math.max(18, emblemX - 1.5 - headX);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.8);
    setText(doc, palette.accent);
    doc.text(fitTextSingleLine(doc, eventLine.toUpperCase(), headMaxW), headX, bodyY + 5.4);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(layout === '2x3' ? 11.4 : 9.8);
    setText(doc, COLORS.text);
    doc.text('Geschenk-Etikett', headX, bodyY + 10.2);

    if (isHerren) {
      drawHerrenEmblem(doc, emblemX, bodyY + 3.1, emblemSize);
    } else {
      drawDamenEmblem(doc, emblemX, bodyY + 3.1, emblemSize);
    }

    const plateX = x + 3.6;
    const plateY = bodyY + 13.2;
    const plateW = w - 7.2;
    const plateH = bodyH - 22;
    setFill(doc, palette.bandFill);
    setDraw(doc, palette.bandBorder);
    doc.setLineWidth(0.3);
    doc.roundedRect(plateX, plateY, plateW, plateH, 1.8, 1.8, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.8);
    setText(doc, palette.accent);
    const cap = 'GESCHENK NR.';
    doc.text(cap, plateX + (plateW - doc.getTextWidth(cap)) / 2, plateY + plateH * 0.34);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(layout === '2x3' ? 44 : 38);
    const numStr = String(tag.num);
    doc.text(numStr, plateX + (plateW - doc.getTextWidth(numStr)) / 2, plateY + plateH * 0.78);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.2);
    setText(doc, COLORS.muted);
    const sub = 'Auf das passende Geschenk kleben';
    doc.text(sub, x + (w - doc.getTextWidth(sub)) / 2, y + h - 3.6);
  }
}

function getCardBox(
  layout: GeneratorConfig['layout'],
  indexOnPage: number
): { x: number; y: number; w: number; h: number } {
  if (layout === 'herma97x42') {
    const col = indexOnPage % 2;
    const row = Math.floor(indexOnPage / 2);
    const cellX = 10.3 + col * 96.52;
    const cellY = 21.5 + row * 42.33;
    return {
      x: cellX + 2.2,
      y: cellY + 1.8,
      w: 96.52 - 4.4,
      h: 42.33 - 3.6,
    };
  }
  const cols = layout === '2x3' ? 2 : 3;
  const gap = 5;
  const gridW = 170; // 210 - 20 - 20
  const cardW = (gridW - gap * (cols - 1)) / cols;
  const cardH = 76;
  const col = indexOnPage % cols;
  const row = Math.floor(indexOnPage / cols);
  return {
    x: 20 + col * (cardW + gap),
    y: 27 + row * (cardH + gap),
    w: cardW,
    h: cardH,
  };
}

export function buildSheetsPdf(result: SheetBuildSuccess, config: GeneratorConfig): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const isHerma = config.layout === 'herma97x42';
  const eventLine = config.eventLine.trim() || 'Weihnachtsfeier 2026';
  const cardTitle = config.cardTitle.trim() || 'Wichtel-Los';
  const totalPages = result.pages.length + result.giftTagPages.length;
  let isFirstPage = true;

  result.pages.forEach((slice, pageIdx) => {
    if (!isFirstPage) doc.addPage('a4', 'portrait');
    isFirstPage = false;

    if (!isHerma) {
      drawStandardSheetChrome(
        doc,
        'WEIHNACHTSFEIER · WICHTELN',
        'Weihnachtsfeier · Wichteln',
        pageIdx + 1,
        totalPages
      );
    }

    slice.forEach((item, idx) => {
      const box = getCardBox(config.layout, idx);
      drawTicketCard(
        doc,
        item,
        config.layout,
        eventLine,
        cardTitle,
        config.showRef,
        box.x,
        box.y,
        box.w,
        box.h
      );
    });
  });

  result.giftTagPages.forEach((slice, giftIdx) => {
    if (!isFirstPage) doc.addPage('a4', 'portrait');
    isFirstPage = false;

    if (!isHerma) {
      drawStandardSheetChrome(
        doc,
        'GESCHENK-ETIKETTEN · WICHTELN',
        'Weihnachtsfeier · Geschenk-Etiketten',
        result.pages.length + giftIdx + 1,
        totalPages
      );
    }

    slice.forEach((tag, idx) => {
      const box = getCardBox(config.layout, idx);
      drawGiftTagCard(
        doc,
        tag,
        config.layout,
        eventLine,
        box.x,
        box.y,
        box.w,
        box.h
      );
    });
  });

  return doc;
}

export function downloadSheetsPdf(result: SheetBuildSuccess, config: GeneratorConfig): void {
  const doc = buildSheetsPdf(result, config);
  const filename =
    config.layout === 'herma97x42'
      ? 'Wichtel-Lose-HERMA-97x42.pdf'
      : `Wichtel-Lose-${config.layout}.pdf`;
  doc.save(filename);
}

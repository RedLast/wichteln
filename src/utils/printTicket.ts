import type { SheetLayout } from './sheetBuilder';

// All distances are in millimetres. Text coordinates are the centres of the lines.
interface TicketFace {
  width: number;
  height: number;
  seam: number;
  qr: [left: number, top: number, size: number];
  gift: [centreX: number, centreY: number, size: number];
  copy: [left: number, width: number, groupY: number, titleY: number, eventY: number];
  hint: [left: number, width: number, centreY: number];
}
export const faces: Record<SheetLayout, TicketFace> = {
  herma97x42: {
    width: 92.12, height: 38.73, seam: 32, qr: [2.5, 5.865, 27],
    gift: [79, 19.1, 21], copy: [36.5, 32, 7.6, 15, 21], hint: [36.5, 32, 30.7],
  },
  '3x3': {
    width: 160 / 3, height: 76, seam: 23, qr: [(160 / 3 - 37) / 2, 26, 37],
    gift: [41.5, 11.4, 17.5], copy: [3.6, 29.5, 5.2, 11.6, 17.3], hint: [3, 160 / 3 - 6, 67.5],
  },
  '2x3': {
    width: 82.5, height: 76, seam: 49, qr: [2.5, 11, 44],
    gift: [65.75, 24.5, 25], copy: [51, 29.5, 43, 50.5, 57], hint: [2, 45, 62],
  },
};
export const scanHint = 'Scannen & auspacken';
export const inks = {
  damen: { tint: '#FCF1F5', edge: '#D799B2', accent: '#932C59', wrap: '#CE5681' },
  herren: { tint: '#EDF6FC', edge: '#92B8D5', accent: '#204D77', wrap: '#4087B9' },
};
export const textInk = '#192539';
export const eventInk = '#454F61';

export function faceLines(layout: SheetLayout) {
  const { copy: [x, w, groupY, titleY, eventY], hint } = faces[layout];
  const center = layout === '2x3';
  return {
    group: { x, w, y: groupY, pt: 8, center },
    title: { x, w, y: titleY, pt: layout === 'herma97x42' ? 14 : 12.5, center },
    event: { x, w, y: eventY, pt: 7.2, center },
    hint: { x: hint[0], w: hint[1], y: hint[2], pt: 8, center: layout !== 'herma97x42' },
  };
}

// A single set of filled paths for browser printing and the direct vector PDF.
type Segment = { op: 'm' | 'l' | 'c' | 'h'; c: number[] };
type Shape = { color: string; path: Segment[] };

export function ticketArt(layout: SheetLayout, herren: boolean) {
  const { width, height, seam, gift: [cx, cy, size] } = faces[layout];
  const { tint, edge, accent, wrap } = herren ? inks.herren : inks.damen;
  const gold = '#C58731';
  const silk = '#F6C470';
  const shapes: Shape[] = [];
  const point = (x: number, y: number): Segment => ({ op: 'm', c: [x, y] });
  const line = (x: number, y: number): Segment => ({ op: 'l', c: [x, y] });
  const curve = (...c: number[]): Segment => ({ op: 'c', c });
  function fill(color: string, ...segments: Segment[]) {
    shapes.push({ color, path: [...segments, { op: 'h', c: [] }] });
  }
  function rect(color: string, x: number, y: number, w: number, h: number) {
    fill(color, point(x,y), line(x+w,y), line(x+w,y+h), line(x,y+h));
  }
  function star(x: number, y: number, r: number, color = gold) {
    const k = r * .26;
    fill(color, point(x,y-r), line(x+k,y-k), line(x+r,y), line(x+k,y+k),
      line(x,y+r), line(x-k,y+k), line(x-r,y), line(x-k,y-k));
  }

  const horizontal = layout === '3x3';
  if (horizontal) rect(tint, 0, 0, width, seam);
  else rect(tint, seam, 0, width - seam, height);
  const length = horizontal ? width : height;
  for (let d = 3.6; d < length - 4; d += 2.4) {
    if (horizontal) rect(edge, d, seam - .12, 1.15, .24);
    else rect(edge, seam - .12, d, .24, 1.15);
  }
  for (const d of [1.65, length - 1.65]) {
    star(horizontal ? d : seam, horizontal ? seam : d, 1.1);
  }

  // Wrapped parcel with a folded bow, gold cross ribbon and surrounding stars.
  const s = size / 100;
  const x = (n: number) => cx + s * n;
  const y = (n: number) => cy + s * n;
  const box = (color: string, l: number, t: number, w: number, h: number) =>
    rect(color, x(l), y(t), w * s, h * s);
  star(x(-42), y(-27), 8*s);
  star(x(36), y(-39), 6*s, wrap);
  star(x(44), y(19), 5*s);
  star(x(-45), y(30), 4*s, edge);
  star(x(-12), y(-47), 3*s);
  box(wrap, -32, -6, 64, 45);
  box(accent, 0, -6, 32, 45);
  for (const stripe of [-24, -15, 15, 24]) box(stripe < 0 ? edge : wrap, stripe, 0, 1, 38);
  box(silk, -32, 13, 64, 9);
  box(silk, -6, -6, 12, 45);
  box(accent, -32, -6, 64, 6);
  box(wrap, -36, -18, 72, 15);
  box(accent, 0, -18, 36, 15);
  box(silk, -6, -18, 12, 15);
  for (const sign of [-1, 1]) {
    const a = (n: number) => x(n * sign);
    fill(gold, point(cx,y(-18)), curve(a(14),y(-49),a(35),y(-35),a(23),y(-22)),
      curve(a(20),y(-18),a(13),y(-18),cx,y(-18)));
    fill(tint, point(a(6),y(-22)), curve(a(18),y(-36),a(30),y(-23),a(6),y(-22)));
    fill(silk, point(cx,y(-18)), line(a(12),y(-7)), line(a(19),y(-7)), line(a(5),y(-18)));
  }
  box(silk, -4.5, -23, 9, 8);
  return shapes;
}

function artMarkup(layout: SheetLayout, herren: boolean) {
  const { width, height } = faces[layout];
  const paths = ticketArt(layout, herren).map(({ color, path }) => {
    const d = path.map(({ op, c }) => (op === 'h' ? 'Z' : op.toUpperCase()) +
      c.map(n => +n.toFixed(3)).join(' ')).join('');
    return `<path fill="${color}" d="${d}"/>`;
  });
  return `<svg aria-hidden="true" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">${paths.join('')}</svg>`;
}

// Static artwork only. Labels, custom text and QR data are inserted separately.
const layouts = Object.keys(faces) as SheetLayout[];
export const ticketArtwork = Object.fromEntries(layouts.map(layout => [layout, {
  damen: artMarkup(layout, false), herren: artMarkup(layout, true),
}]));

export const ticketFaceCss = `
  /* Measure from the cut line, compensating the button's 0.3 mm border. */
  .print-face { position: absolute; inset: -.3mm; color: ${inks.damen.accent}; font-family: Arial, sans-serif; }
  .is-herren .print-face { color: ${inks.herren.accent}; }
  .print-art, .print-qr, .print-face > span { position: absolute; }
  .print-art { inset: 0; }
  .print-face svg { display: block; width: 100%; height: 100%; }
  .print-face > span {
    display: block; line-height: 1.2; white-space: nowrap; overflow: hidden;
    text-overflow: ellipsis; font-weight: 700; transform: translateY(-50%);
  }
  .print-face .print-group { letter-spacing: .14em; text-transform: uppercase; }
  .print-face .print-title { letter-spacing: -.025em; color: ${textInk}; }
  .print-face .print-event { color: ${eventInk}; font-weight: 400; }
  ${layouts.map(layout => {
    const { qr: [x, y, side] } = faces[layout];
    const selector = '.print-face[data-layout="' + layout + '"]';
    return `${selector} .print-qr { left:${x}mm; top:${y}mm; width:${side}mm; height:${side}mm; }
      ${Object.entries(faceLines(layout)).map(([key, line]) =>
        `${selector} .print-${key} { left:${line.x}mm; top:${line.y}mm; width:${line.w}mm; font-size:${line.pt}pt; text-align:${line.center ? 'center' : 'left'}; }`
      ).join('\n')}`;
  }).join('\n')}
`;

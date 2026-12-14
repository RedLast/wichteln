import type { SheetLayout } from './sheetBuilder';

// Distances are millimetres from the upper left corner of the cut card.
// Each line is centred on its y coordinate, including the caption below the QR.
interface TicketFace {
  width: number;
  height: number;
  seam: number;
  qr: [left: number, top: number, size: number];
  copy: [left: number, width: number, ornamentY: number, titleY: number, eventY: number];
  hint: [left: number, width: number, centreY: number];
}
export const faces: Record<SheetLayout, TicketFace> = {
  herma97x42: {
    width: 92.12, height: 38.73, seam: 32, qr: [2.5, 2.1, 27],
    copy: [43.25, 37.62, 5.3, 11.6, 17.2], hint: [1.5, 29, 32.3],
  },
  '3x3': {
    width: 160 / 3, height: 76, seam: 29, qr: [(160 / 3 - 37) / 2, 30.3, 37],
    copy: [10.5, 160 / 3 - 21, 4.7, 9.85, 14.6], hint: [3, 160 / 3 - 6, 70.7],
  },
  '2x3': {
    width: 82.5, height: 76, seam: 49, qr: [2.5, 10.7, 44],
    copy: [51, 29.5, 13.5, 22.4, 29.4], hint: [2, 45, 59.5],
  },
};
export const scanHint = 'Scannen & auspacken';
export const inks = {
  damen: { snow: '#FCE9F0', edge: '#E8BCCF', rock: '#D880A5', accent: '#932C59', wall: '#C84174' },
  herren: { snow: '#E6F2FC', edge: '#B3CDE6', rock: '#6A9EC9', accent: '#174E7B', wall: '#3477A9' },
};
export const eventInk = '#384355';

export function faceLines(layout: SheetLayout) {
  const { copy: [x, w, , titleY, eventY], hint } = faces[layout];
  const tall = layout === '2x3';
  const compact = layout === '3x3';
  return {
    title: { x, w, y: titleY, pt: tall ? 14 : compact ? 16 : 18.5 },
    event: { x, w, y: eventY, pt: tall ? 7.5 : compact ? 7.8 : 8.6 },
    hint: { x: hint[0], w: hint[1], y: hint[2], pt: compact || tall ? 8.5 : 7 },
  };
}

// A single set of filled paths for browser printing and the direct vector PDF.
type Segment = { op: 'm' | 'l' | 'c' | 'h'; c: number[] };
type Shape = { color: string; path: Segment[] };

export function ticketArt(layout: SheetLayout, herren: boolean) {
  const { width, height, seam, copy } = faces[layout];
  const { snow, edge, accent, wall, rock } = herren ? inks.herren : inks.damen;
  const gold = '#BD7D26';
  const light = '#FFCE72';
  const ink = '#202F4B';
  const white = '#FFFFFF';
  const shapes: Shape[] = [];
  const point = (x: number, y: number): Segment => ({ op: 'm', c: [x, y] });
  const line = (x: number, y: number): Segment => ({ op: 'l', c: [x, y] });
  const curve = (...c: number[]): Segment => ({ op: 'c', c });
  function fill(color: string, ...segments: Segment[]) {
    shapes.push({ color, path: [...segments, { op: 'h', c: [] }] });
  }
  function poly(color: string, ...xy: number[]) {
    const path = [point(xy[0], xy[1])];
    for (let i = 2; i < xy.length; i += 2) path.push(line(xy[i], xy[i+1]));
    fill(color, ...path);
  }
  function rect(color: string, x: number, y: number, w: number, h: number) {
    poly(color, x,y, x+w,y, x+w,y+h, x,y+h);
  }
  function star(x: number, y: number, r: number, color = gold) {
    const k = r * .26;
    poly(color, x,y-r, x+k,y-k, x+r,y, x+k,y+k, x,y+r, x-k,y+k, x-r,y, x-k,y-k);
  }

  const compact = layout === '3x3';
  const tall = layout === '2x3';
  if (!compact) {
    for (let y = 2.5; y < height - 3; y += 1.95) rect(edge, seam - .11, y, .22, 1);
  }

  // The cut-paper star and fir are also used on the matching digital gift tag.
  const [left, span, top] = copy;
  const mid = left + span / 2;
  const wing = tall ? 8 : 11;
  rect(gold, mid - 4 - wing, top - .095, wing, .19);
  rect(gold, mid + 4, top - .095, wing, .19);
  if (herren) {
    poly(accent, mid,top-1.6, mid-1.25,top+.15, mid-.65,top+.15,
      mid-1.85,top+1.55, mid+1.85,top+1.55, mid+.65,top+.15, mid+1.25,top+.15);
    rect(accent, mid - .28, top + 1.5, .56, .65);
    star(mid, top - 2.15, .55);
  } else {
    star(mid, top, 2.25, accent);
    star(mid, top, .96, light);
  }

  // An unprinted sky and snow line leave room for ordinary printers to drift.
  // The landscape is composed separately for the wide and narrow cards.
  const w = compact ? width - 5 : width - seam - 5;
  const x = mid - w / 2;
  const end = x + w;
  const base = compact ? seam - 2.3 : height - (tall ? 10 : 4.1);
  const h = compact ? 9.35 : tall ? 18 : 13;
  function peak(p: number, altitude: number, l: number, r: number) {
    const a = x + p*w, b = base - h*altitude;
    const dx = a - l, dy = base - b, dr = r - a;
    poly(edge, l,base, a,b, r,base);
    poly(rock, a,b, a+dr*.21,b+dy*.43, a+dr*.14,b+dy*.42, a+dr*.32,b+dy*.69, a+dr*.21,b+dy*.66, a+dr*.46,base, r,base);
    poly(white, a,b+.56, a-dx*.42,b+dy*.46, a-dx*.21,b+dy*.33, a-dx*.22,b+dy*.49, a-dx*.095,b+dy*.32, a,b+dy*.37);
  }
  if (!tall) peak(.63, .73, x+w*.34, end);
  peak(.83, .91, x+w*.52, end);
  if (!tall) peak(.31, .75, x, x+w*.62);
  peak(tall ? .26 : .16, 1, x, x+w*.58);
  fill(wall, point(x,base), curve(x+w*.31,base-h*.45,mid,base-h*.05,end,base),
    line(end,base+.3), line(x,base+.3));
  fill(snow, point(x,base), curve(x+w*.34,base-h*.32,mid,base-h*.15,end,base),
    line(end,base+.55), line(x,base+.55));

  const unit = compact ? .8 : tall ? .88 : 1;
  function house(at: number, scale: number, roof: string, facade: string) {
    const u = unit * scale;
    const a = x + at*w, b = base - 3*u;
    rect(facade, a-2.7*u, b, 5.4*u, 3.28*u);
    poly(facade, a-2.7*u,b, a-.7*u,b-1.8*u, a+1.3*u,b);
    poly(roof, a-.7*u,b-1.8*u, a+1.6*u,b-1.8*u, a+3.1*u,b, a+1.1*u,b);
    rect(roof, a+1.1*u, b, 1.6*u, 3.25*u);
    rect(roof, a+1.34*u,b-2.45*u,.55*u,1.12*u);
    poly(white, a-3.1*u,b, a-.8*u,b-2.1*u, a+1.7*u,b-2.1*u, a+1.95*u,b-1.7*u,
      a-.62*u,b-1.7*u, a-2.75*u,b+.28*u);
    for (const pos of [-2, -.44, 1.6]) rect(light, a+pos*u, b+.58*u, .65*u, 1.04*u);
    rect(ink, a-1.15*u, b+1.95*u, .78*u, 1.16*u);
  }
  const u = unit * (tall ? 1.33 : 1);
  const tx = x + w*.58;
  const ty = base - 6.4*u;
  rect(ink, tx-1.46*u,ty,2.92*u,6.6*u);
  poly(accent, tx-1.83*u,ty, tx,ty-4.1*u, tx+1.83*u,ty);
  poly(ink, tx,ty-4.1*u, tx+.49*u,ty, tx+1.83*u,ty);
  rect(light,tx-.49*u,ty+1.16*u,.98*u,1.6*u);
  star(tx,ty-4.52*u,.67*u);
  if (!tall) {
    house(.125,.75,ink,accent);
    house(.24,1.23,accent,wall);
    house(.86,1.1,ink,wall);
    house(.77,.7,accent,rock);
  }
  house(.39,tall ? 1.15 : .84,ink,wall);
  house(.5,.8,accent,rock);
  house(.67,1.18,ink,accent);
  if (tall) house(.21,.76,ink,accent);
  fill(white, point(x,base-.82), curve(mid,base+1.7,mid,base-1.47,end,base-.45),
    line(end,base+1.2), line(x,base+1.2));
  fill(edge, point(x+w*.12,base+.2), curve(x+w*.35,base+1.22,mid,base+.53,x+w*.73,base+.25),
    curve(mid,base+1.08,x+w*.26,base+1.64,x+w*.12,base+.2));

  // Crescent moon and just a few points of light, kept clear of custom copy.
  const moonX = x + w*(tall ? .7 : .89);
  const moonY = tall ? 40 : compact ? 12.8 : 14.8;
  const r = tall ? 2.65 : compact ? 1.54 : 2;
  fill(gold, point(moonX,moonY-r),
    curve(moonX-r*1.35,moonY-r, moonX-r*1.35,moonY+r, moonX,moonY+r),
    curve(moonX+r*.57,moonY+r, moonX+r*.88,moonY+r*.58, moonX+r,moonY+r*.26),
    curve(moonX+r*.24,moonY+r*.42, moonX-r*.18,moonY-r*.35, moonX,moonY-r));
  star(x+w*.09, tall ? 40.3 : compact ? 13 : 15.3, 1.12);
  star(x+w*.23, tall ? 44.6 : compact ? 16.1 : 19.3, .56, wall);
  star(x+w*.95, moonY-2.6, .69, wall);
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
  .print-face .print-title { font-family: "Times New Roman", Times, serif; letter-spacing: -.018em; }
  .print-face .print-event { color: ${eventInk}; font-weight: 400; }
  ${layouts.map(layout => {
    const { qr: [x, y, side] } = faces[layout];
    const selector = '.print-face[data-layout="' + layout + '"]';
    return `${selector} .print-qr { left:${x}mm; top:${y}mm; width:${side}mm; height:${side}mm; }
      ${Object.entries(faceLines(layout)).map(([key, line]) =>
        `${selector} .print-${key} { left:${line.x}mm; top:${line.y}mm; width:${line.w}mm; font-size:${line.pt}pt; text-align:center; }`
      ).join('\n')}`;
  }).join('\n')}
`;

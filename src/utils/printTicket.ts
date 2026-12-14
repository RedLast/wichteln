import type { SheetLayout } from './sheetBuilder';

// All measurements are millimetres from the upper left of one cut card.
// The same geometry drives the organiser, offline printout and PDF.
interface TicketFace {
  width: number;
  height: number;
  qr: [left: number, top: number, size: number];
  logo: [left: number, top: number, width: number];
  mark: [cx: number, cy: number];
}

export const faces: Record<SheetLayout, TicketFace> = {
  herma97x42: {
    width: 92.12, height: 38.73, qr: [61.6, 5.865, 27],
    logo: [7.6, 5, 23], mark: [52.7, 6.35],
  },
  '3x3': {
    width: 160 / 3, height: 76, qr: [(160 / 3 - 37) / 2, 26.4, 37],
    logo: [7.6, 5.4, 22], mark: [45.6, 6.65],
  },
  '2x3': {
    width: 82.5, height: 76, qr: [19.25, 21.7, 44],
    logo: [7.6, 5.2, 23], mark: [74.6, 6.5],
  },
};
export const logoHeight = (width: number) => width * 64 / 560;
export const scanHint = 'Scannen & auspacken';
export const inks = {
  damen: { accent: '#A4285C', stripe: '#DF4F88' },
  herren: { accent: '#185485', stripe: '#3386C3' },
};
export const cutLine = '#AFBAB5';
export const titleInk = '#222926';
export const eventInk = '#4D5853';

export function faceLines(layout: SheetLayout) {
  const horizontal = layout === 'herma97x42';
  const compact = layout === '3x3';
  const { width } = faces[layout];
  const x = horizontal ? faces[layout].logo[0] : 5;
  const w = horizontal ? 49 : width - x * 2;
  const center = !horizontal;
  return {
    title: { x, w, center, y: horizontal ? 16.7 : compact ? 15.6 : 13.7, pt: horizontal ? 17 : 15.5 },
    event: { x, w, center, y: horizontal ? 22.7 : compact ? 21 : 18.9, pt: 8.5 },
    hint: { x, w, center, y: horizontal ? 31.7 : compact ? 68.3 : 69.5, pt: 8.5 },
  };
}

type Shape = { color: string; path: { op: 'm' | 'l' | 'h'; c: number[] }[] };

export function ticketArt(layout: SheetLayout, herren: boolean) {
  const { height, mark: [x, y] } = faces[layout];
  const { accent, stripe } = herren ? inks.herren : inks.damen;
  const shapes: Shape[] = [];
  function polygon(color: string, ...points: [number, number][]) {
    shapes.push({
      color,
      path: [...points.map((c, i) => ({ op: i ? 'l' as const : 'm' as const, c })),
        { op: 'h', c: [] }],
    });
  }

  // A single colour bar sits inside the trim area. The shape identifies the
  // group independently of the colour, including on monochrome office copies.
  polygon(stripe, [2.4,4.7], [3.8,4.7], [3.8,height-4.7], [2.4,height-4.7]);
  if (herren) {
    polygon(accent, [x,y-3], [x-1.83,y-.15], [x-1,y-.15], [x-2.65,y+1.98],
      [x-.43,y+1.98], [x-.43,y+2.94], [x+.43,y+2.94], [x+.43,y+1.98],
      [x+2.65,y+1.98], [x+1,y-.15], [x+1.83,y-.15]);
  } else {
    polygon(accent, [x,y-3.1], [x+.85,y-.85], [x+3.1,y], [x+.85,y+.85],
      [x,y+3.1], [x-.85,y+.85], [x-3.1,y], [x-.85,y-.85]);
  }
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

const layouts = Object.keys(faces) as SheetLayout[];
export const ticketArtwork = Object.fromEntries(layouts.map(layout => [layout, {
  damen: artMarkup(layout, false), herren: artMarkup(layout, true),
}]));

export const ticketFaceCss = `
  /* Measure from the cut line, compensating the button's 0.3 mm border. */
  .print-face { position:absolute; inset:-.3mm; color:${inks.damen.accent}; font-family:Arial,sans-serif; }
  .is-herren .print-face { color:${inks.herren.accent}; }
  .print-art, .print-qr, .print-brand, .print-face > span { position:absolute; }
  .print-art { inset:0; }
  .print-face svg { display:block; width:100%; height:100%; }
  .print-face > span {
    display:block; line-height:1.2; white-space:nowrap; overflow:hidden;
    text-overflow:ellipsis; font-weight:700; transform:translateY(-50%);
  }
  .print-face .print-title { color:${titleInk}; letter-spacing:-.025em; }
  .print-face .print-event { color:${eventInk}; font-weight:400; }
  @media print {
    .a4-ticket:has(.print-face), .ticket:has(.print-face) { border-color:${cutLine} !important; border-radius:0; }
  }
  ${layouts.map(layout => {
    const { qr: [x, y, side], logo: [lx, ly, lw] } = faces[layout];
    const selector = '.print-face[data-layout="' + layout + '"]';
    return `${selector} .print-qr { left:${x}mm; top:${y}mm; width:${side}mm; height:${side}mm; }
      ${selector} .print-brand { left:${lx}mm; top:${ly}mm; width:${lw}mm; height:${logoHeight(lw)}mm; }
      ${Object.entries(faceLines(layout)).map(([key, line]) =>
        `${selector} .print-${key} { left:${line.x}mm; top:${line.y}mm; width:${line.w}mm; font-size:${line.pt}pt; text-align:${line.center ? 'center' : 'left'}; }`
      ).join('\n')}`;
  }).join('\n')}
`;

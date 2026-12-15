/** Original lining figures drawn on a 100-unit cap height. */
const figures: [number, string][] = [
  [70, 'M35 0C59 0 70 21 70 50S59 100 35 100 0 79 0 50 11 0 35 0ZM35 11C24 11 21 26 21 50S24 89 35 89 49 74 49 50 46 11 35 11Z'],
  [51, 'M26 2H36V82Q36 89 51 90V98H0V90Q16 89 16 82V25L2 30 0 21Z'],
  [66, 'M4 28C5 12 17 0 35 0 54 0 64 10 64 26 64 45 45 56 19 80H48Q57 80 59 70H66L63 98H0V88C25 60 43 47 43 26Q43 11 31 11 18 11 16 31Z'],
  [66, 'M3 19Q11 0 35 0C53 0 63 9 63 22Q63 37 44 45C57 47 66 55 66 69 66 88 51 100 29 100Q9 100 0 84L8 76Q16 88 28 88 45 88 45 69 45 52 21 52V42Q43 39 43 24 43 12 31 12 19 12 11 25Z'],
  [74, 'M42 2H62V63H74V76H62V98H42V76H0V63ZM42 22 14 63H42Z'],
  [64, 'M10 2H62L59 19H20L18 37C44 30 64 43 64 66 64 88 48 100 27 100Q8 100 0 85L8 77Q16 88 27 88 43 88 43 68 43 43 13 51L5 49Z'],
  [68, 'M62 9Q29 15 22 46C41 29 68 42 68 67 68 86 55 100 34 100 12 100 0 84 0 60Q0 5 61 0ZM21 58Q19 89 35 89 48 89 48 69 48 40 21 58Z'],
  [66, 'M3 2H66V12C47 46 37 73 35 98H12Q18 67 51 19H20Q11 19 8 31H0Z'],
  [68, 'M34 0C53 0 65 9 65 23Q65 37 49 46 68 56 68 72C68 89 54 100 34 100S0 90 0 75Q0 60 18 50 3 41 3 26C3 10 16 0 34 0ZM39 41Q48 34 48 24 48 10 34 10 21 10 21 22 21 32 39 41ZM28 56Q18 63 18 75 18 90 34 90 49 90 49 77 49 67 28 56Z'],
  [68, 'M6 91Q39 85 46 54C27 71 0 58 0 33 0 14 13 0 34 0 56 0 68 16 68 40Q68 95 7 100ZM47 42Q49 11 33 11 20 11 20 31 20 60 47 42Z'],
];

export function layoutFigures(value: string) {
  const gap = 9;
  const shapes = Array.from(value, digit => figures[Number(digit)]);
  const width = shapes.reduce((w, [advance]) => w + advance + gap, -gap);
  const scale = Math.min(shapes.length === 1 ? 1.07 : 1, (shapes.length === 4 ? 236 : 224) / width);
  let x = (300 - width * scale) / 2;
  const y = 154 - 50 * scale;
  return shapes.map(([advance, path]) => {
    const glyph = { x, y, scale, width: advance * scale, path };
    x += (advance + gap) * scale;
    return glyph;
  });
}

const ns = 'http://www.w3.org/2000/svg';

export function setFigures(art: SVGGElement, value: string) {
  const shapes = layoutFigures(value);
  const paths = shapes.map(({ x, y, scale, path }) => {
    const glyph = document.createElementNS(ns, 'path');
    glyph.setAttribute('d', path);
    glyph.setAttribute('transform', `translate(${x} ${y}) scale(${scale})`);
    return glyph;
  });
  art.replaceChildren(...paths);
}

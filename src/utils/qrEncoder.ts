/**
 * Offline ISO/IEC 18004 QR Code Encoder (Version 1..10, Error Correction M).
 * Supports forced minimum version so all tickets in a print run share identical module density.
 */

type VersionSpec = [
  totalCodewords: number,
  ecPerBlock: number,
  g1Blocks: number,
  g1Data: number,
  g2Blocks: number,
  g2Data: number,
  alignments: number[],
];

const TABLE_M: Record<number, VersionSpec> = {
  1: [26, 10, 1, 16, 0, 0, []],
  2: [44, 16, 1, 28, 0, 0, [6, 18]],
  3: [70, 26, 1, 44, 0, 0, [6, 22]],
  4: [100, 18, 2, 32, 0, 0, [6, 26]],
  5: [134, 24, 2, 43, 0, 0, [6, 30]],
  6: [172, 16, 4, 27, 0, 0, [6, 34]],
  7: [196, 18, 4, 31, 0, 0, [6, 22, 38]],
  8: [242, 22, 2, 38, 2, 39, [6, 24, 42]],
  9: [292, 22, 3, 36, 2, 37, [6, 26, 46]],
  10: [346, 26, 4, 43, 1, 44, [6, 28, 50]],
};

const VERSION_BITS: Record<number, number> = {
  7: 0x07c94,
  8: 0x085bc,
  9: 0x09a99,
  10: 0x0a4d3,
};

const FORMAT_BITS_M = [0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0];

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
{
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let j = 255; j < 512; j++) {
    GF_EXP[j] = GF_EXP[j - 255];
  }
}

function gfMul(a: number, b: number): number {
  return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsRemainder(data: number[], ecLen: number): number[] {
  let poly = [1];
  for (let i = 0; i < ecLen; i++) {
    const nxt = new Array<number>(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      nxt[j] ^= poly[j];
      nxt[j + 1] ^= gfMul(poly[j], GF_EXP[i]);
    }
    poly = nxt;
  }
  const rem = data.concat(new Array<number>(ecLen).fill(0));
  for (let k = 0; k < data.length; k++) {
    const coef = rem[k];
    if (coef !== 0) {
      for (let m = 1; m < poly.length; m++) {
        rem[k + m] ^= gfMul(poly[m], coef);
      }
    }
  }
  return rem.slice(data.length);
}

function maskFn(m: number, r: number, c: number): boolean {
  switch (m) {
    case 0:
      return (r + c) % 2 === 0;
    case 1:
      return r % 2 === 0;
    case 2:
      return c % 3 === 0;
    case 3:
      return (r + c) % 3 === 0;
    case 4:
      return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5:
      return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6:
      return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    default:
      return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
  }
}

export type QrGrid = Uint8Array[];

export function qrMinVersion(text: string): number {
  const raw = new TextEncoder().encode(text);
  for (let v = 1; v <= 10; v++) {
    const row = TABLE_M[v];
    const cap = row[2] * row[3] + row[4] * row[5];
    const cb = v <= 9 ? 8 : 16;
    if (4 + cb + raw.length * 8 <= cap * 8) {
      return v;
    }
  }
  throw new Error('Die URL ist zu lang für einen QR-Code (maximal 213 Zeichen).');
}

export function qrEncode(text: string, forcedMinVer = 1): QrGrid {
  const raw = new TextEncoder().encode(text);
  const ver = Math.max(qrMinVersion(text), forcedMinVer);
  const spec = TABLE_M[ver];
  if (!spec) {
    throw new Error('Nicht unterstützte QR-Code-Version.');
  }
  const [, ecLen, g1b, g1d, g2b, g2d, aligns] = spec;
  const dataCap = g1b * g1d + g2b * g2d;
  const countBits = ver <= 9 ? 8 : 16;

  const bits: number[] = [];
  const pushBits = (val: number, n: number) => {
    for (let b = n - 1; b >= 0; b--) {
      bits.push((val >> b) & 1);
    }
  };

  pushBits(4, 4); // Byte mode
  pushBits(raw.length, countBits);
  for (let i = 0; i < raw.length; i++) {
    pushBits(raw[i], 8);
  }
  pushBits(0, Math.min(4, dataCap * 8 - bits.length));
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }

  const dataCw: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byteVal = 0;
    for (let b = 0; b < 8; b++) {
      byteVal = (byteVal << 1) | bits[i + b];
    }
    dataCw.push(byteVal);
  }

  const pad = [0xec, 0x11];
  let pi = 0;
  while (dataCw.length < dataCap) {
    dataCw.push(pad[pi++ & 1]);
  }

  const blocksData: number[][] = [];
  const blocksEc: number[][] = [];
  let idx = 0;
  for (let a = 0; a < g1b; a++) {
    const blk = dataCw.slice(idx, idx + g1d);
    idx += g1d;
    blocksData.push(blk);
    blocksEc.push(rsRemainder(blk, ecLen));
  }
  for (let b = 0; b < g2b; b++) {
    const blk = dataCw.slice(idx, idx + g2d);
    idx += g2d;
    blocksData.push(blk);
    blocksEc.push(rsRemainder(blk, ecLen));
  }

  const finalCw: number[] = [];
  const maxD = Math.max(g1d, g2d);
  for (let d = 0; d < maxD; d++) {
    for (let bi = 0; bi < blocksData.length; bi++) {
      if (d < blocksData[bi].length) finalCw.push(blocksData[bi][d]);
    }
  }
  for (let e = 0; e < ecLen; e++) {
    for (let bi = 0; bi < blocksEc.length; bi++) {
      finalCw.push(blocksEc[bi][e]);
    }
  }

  const size = ver * 4 + 17;
  const mat: QrGrid = Array.from({ length: size }, () => new Uint8Array(size));
  const isFunc: QrGrid = Array.from({ length: size }, () => new Uint8Array(size));

  const setFunc = (r: number, c: number, val: boolean | number) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      mat[r][c] = val ? 1 : 0;
      isFunc[r][c] = 1;
    }
  };

  // Finder patterns
  [
    [0, 0],
    [0, size - 7],
    [size - 7, 0],
  ].forEach(([pr, pc]) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const dark =
          inOuter &&
          (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setFunc(pr + dr, pc + dc, dark);
      }
    }
  });

  // Timing patterns
  for (let t = 8; t < size - 8; t++) {
    setFunc(6, t, t % 2 === 0);
    setFunc(t, 6, t % 2 === 0);
  }

  // Alignment patterns
  const nAl = aligns.length;
  for (let ia = 0; ia < nAl; ia++) {
    for (let ja = 0; ja < nAl; ja++) {
      if ((ia === 0 && ja === 0) || (ia === 0 && ja === nAl - 1) || (ia === nAl - 1 && ja === 0)) {
        continue;
      }
      for (let adr = -2; adr <= 2; adr++) {
        for (let adc = -2; adc <= 2; adc++) {
          setFunc(aligns[ia] + adr, aligns[ja] + adc, Math.max(Math.abs(adr), Math.abs(adc)) !== 1);
        }
      }
    }
  }

  // Format info placeholders + dark module
  for (let fi = 0; fi < 9; fi++) {
    if (fi !== 6) {
      setFunc(8, fi, 0);
      setFunc(fi, 8, 0);
    }
  }
  for (let fi = 0; fi < 8; fi++) {
    setFunc(8, size - 1 - fi, 0);
    setFunc(size - 1 - fi, 8, 0);
  }
  setFunc(size - 8, 8, 1);

  // Version info for >= 7
  if (ver >= 7) {
    const vbits = VERSION_BITS[ver];
    for (let vi = 0; vi < 18; vi++) {
      const vbit = (vbits >> vi) & 1;
      const vr = Math.floor(vi / 3);
      const vc = size - 11 + (vi % 3);
      setFunc(vr, vc, vbit);
      setFunc(vc, vr, vbit);
    }
  }

  // Place data bits
  const dataBits: number[] = [];
  for (let cw = 0; cw < finalCw.length; cw++) {
    for (let kb = 7; kb >= 0; kb--) {
      dataBits.push((finalCw[cw] >> kb) & 1);
    }
  }

  let bitIdx = 0;
  let up = true;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < size; step++) {
      const r = up ? size - 1 - step : step;
      for (let dcol = 0; dcol < 2; dcol++) {
        const c = col - dcol;
        if (!isFunc[r][c]) {
          mat[r][c] = bitIdx < dataBits.length ? dataBits[bitIdx] : 0;
          bitIdx++;
        }
      }
    }
    up = !up;
  }

  const coords1: [number, number][] = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
  ];
  const coords2: [number, number][] = [
    [size - 1, 8], [size - 2, 8], [size - 3, 8], [size - 4, 8],
    [size - 5, 8], [size - 6, 8], [size - 7, 8], [8, size - 8],
    [8, size - 7], [8, size - 6], [8, size - 5], [8, size - 4],
    [8, size - 3], [8, size - 2], [8, size - 1],
  ];
  const pat1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
  const pat2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];

  const penalty = (g: QrGrid): number => {
    let sc = 0;
    let darkCount = 0;
    for (let r = 0; r < size; r++) {
      let run = 1;
      for (let c = 0; c < size; c++) {
        darkCount += g[r][c];
        if (c > 0) {
          if (g[r][c] === g[r][c - 1]) {
            run++;
            if (run === 5) sc += 3;
            else if (run > 5) sc += 1;
          } else {
            run = 1;
          }
        }
        if (
          r < size - 1 &&
          c < size - 1 &&
          g[r][c] === g[r][c + 1] &&
          g[r][c] === g[r + 1][c] &&
          g[r][c] === g[r + 1][c + 1]
        ) {
          sc += 3;
        }
      }
      for (let c2 = 0; c2 <= size - 11; c2++) {
        let m1 = true;
        let m2 = true;
        for (let k = 0; k < 11; k++) {
          if (g[r][c2 + k] !== pat1[k]) m1 = false;
          if (g[r][c2 + k] !== pat2[k]) m2 = false;
        }
        if (m1 || m2) sc += 40;
      }
    }
    for (let cc = 0; cc < size; cc++) {
      let runC = 1;
      for (let rr = 1; rr < size; rr++) {
        if (g[rr][cc] === g[rr - 1][cc]) {
          runC++;
          if (runC === 5) sc += 3;
          else if (runC > 5) sc += 1;
        } else {
          runC = 1;
        }
      }
      for (let rr2 = 0; rr2 <= size - 11; rr2++) {
        let m3 = true;
        let m4 = true;
        for (let k2 = 0; k2 < 11; k2++) {
          if (g[rr2 + k2][cc] !== pat1[k2]) m3 = false;
          if (g[rr2 + k2][cc] !== pat2[k2]) m4 = false;
        }
        if (m3 || m4) sc += 40;
      }
    }
    return sc + Math.floor(Math.abs((darkCount * 100) / (size * size) - 50) / 5) * 10;
  };

  let bestGrid: QrGrid | null = null;
  let bestScore = Infinity;

  for (let m = 0; m < 8; m++) {
    const g: QrGrid = Array.from({ length: size }, (_, rr) => {
      const rowOut = new Uint8Array(size);
      for (let cc = 0; cc < size; cc++) {
        rowOut[cc] = mat[rr][cc] ^ (!isFunc[rr][cc] && maskFn(m, rr, cc) ? 1 : 0);
      }
      return rowOut;
    });
    const fb = FORMAT_BITS_M[m];
    for (let p = 0; p < 15; p++) {
      const bit = (fb >> (14 - p)) & 1;
      g[coords1[p][0]][coords1[p][1]] = bit;
      g[coords2[p][0]][coords2[p][1]] = bit;
    }
    const s = penalty(g);
    if (s < bestScore) {
      bestScore = s;
      bestGrid = g;
    }
  }

  return bestGrid!;
}

export function qrToSvgPath(grid: QrGrid, quiet = 4): { viewBox: string; full: number; path: string } {
  const sz = grid.length;
  const full = sz + quiet * 2;
  const parts: string[] = [];
  for (let r = 0; r < sz; r++) {
    for (let c = 0; c < sz; c++) {
      if (grid[r][c]) {
        parts.push(`M${c + quiet},${r + quiet}h1v1h-1z`);
      }
    }
  }
  return {
    viewBox: `0 0 ${full} ${full}`,
    full,
    path: parts.join(''),
  };
}

export function qrDownloadPng(grid: QrGrid, filename: string): void {
  const quiet = 4;
  const sz = grid.length;
  const full = sz + quiet * 2;
  const scale = Math.max(8, Math.floor(600 / full));
  const canvas = document.createElement('canvas');
  canvas.width = full * scale;
  canvas.height = full * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#000000';
  for (let r = 0; r < sz; r++) {
    for (let c = 0; c < sz; c++) {
      if (grid[r][c]) {
        ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
      }
    }
  }
  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = filename;
  a.click();
}

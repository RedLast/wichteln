/** Draw the fibres of the polar lights once. The browser then moves the two
 * translucent curtains independently, including while the slider is held. */
export function paintNightSky(sky: HTMLElement, blue: boolean) {
  const curtains = sky.querySelectorAll('canvas');
  curtains.forEach((canvas, layer) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { width, height } = canvas;
    const colors = layer
      ? (blue ? ['#9385ff', '#81adff', '#b6dfff'] : ['#9597ff', '#aa94ff', '#c4e7ff'])
      : (blue ? ['#4d73e7', '#38dcdd', '#93ffe1'] : ['#7e59c9', '#ec77bf', '#ffc8c2']);
    const { sin, cos } = Math;
    // A soft edge and uneven light shafts keep the sky continuous at any width.
    for (let i = 0; i < width; i++) {
      const t = i / width;
      const base = layer
        ? .71 + .125 * cos(t * 7.6 - .7) + .061 * sin(t * 16.4 - 1.15)
        : .67 - .125 * cos(t * 6.46 + .08) + .056 * sin(t * 14.6 + 2.8);
      const y = height * base;
      const wave = t * 9.3 + layer * 1.8;
      const span = height * (.51 + .086 * cos(wave) + .045 * sin(t * 36) + .019 * cos(i * .15));
      const grad = ctx.createLinearGradient(0, y - span, 0, y + height * .095);
      grad.addColorStop(0, colors[0] + '00');
      grad.addColorStop(.31, colors[0] + '3d');
      grad.addColorStop(.67, colors[1] + 'b2');
      grad.addColorStop(.805, colors[2] + 'dd');
      grad.addColorStop(.855, colors[1] + '83');
      grad.addColorStop(1, colors[1] + '00');
      const fibre = .84 + .045 * sin(i * 1.07) + .065 * cos(i * .25) + .045 * sin(i * .078);
      ctx.globalAlpha = fibre * (.53 + .24 * sin(wave) + .13 * cos(t * 21 - layer));
      ctx.fillStyle = grad;
      ctx.fillRect(i, 0, 1, height);
    }
    if (layer) return;
    // Deterministic star field, with a quiet space behind the heading.
    let seed = 1206;
    function next() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    ctx.fillStyle = '#fff9e2';
    for (let i = 0; i < 245; i++) {
      const u = next(), v = next();
      if (u > .18 && u < .82 && v > .21 && v < .46) continue;
      ctx.globalAlpha = .46 + .53 * next();
      ctx.beginPath();
      ctx.arc(u * width, height * v, .45 + next() ** 3 * 1.18, 0, 2 * Math.PI);
      ctx.fill();
    }
  });
}

/** A small transparent drawing surface in the same coordinates as the SVG.
 * Only active during an interaction. The draw still works without canvas. */
export function createStardust(canvas: HTMLCanvasElement, blue: boolean) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const ctx = context;
  const color = blue ? '#88ccff' : '#ff99bd';
  const dpr = Math.min(1.5, window.devicePixelRatio || 1);
  canvas.width = 600 * dpr;
  canvas.height = 600 * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 60 * dpr, 105 * dpr);
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  const sides = [-1, 1];
  const turn = 2 * Math.PI;
  const halo = document.createElement('canvas');
  halo.width = halo.height = 60;
  const brush = halo.getContext('2d');
  if (!brush) return;
  const glow = brush.createRadialGradient(30, 30, 0, 30, 30, 30);
  glow.addColorStop(0, '#fff3bb');
  glow.addColorStop(.24, '#ffad438c');
  glow.addColorStop(1, '#f97c2400');
  brush.fillStyle = glow;
  brush.fillRect(0, 0, 60, 60);

  const rays = Array.from({ length: 36 }, (_, i) => {
    const angle = (i + Math.random() * .45) * turn / 36;
    const length = i % 3 ? 38 + Math.random() * 24 : 20 + Math.random() * 11;
    return { x: Math.cos(angle) * length, y: Math.sin(angle) * length };
  });
  let current = 0, target = 0, changed = 0, last = 0, launch = 0, frame = 0;
  let sky = 0;

  function star(x: number, y: number, r: number) {
    ctx.drawImage(halo, x - 2*r, y - 2*r, 4*r, 4*r);
    ctx.fillStyle = '#fff6c2';
    ctx.beginPath();
    ctx.moveTo(x, y-r);
    ctx.lineTo(x+r*.18, y-r*.2);
    ctx.lineTo(x+r*.8, y);
    ctx.lineTo(x+r*.18, y+r*.2);
    ctx.lineTo(x, y+r);
    ctx.lineTo(x-r*.18, y+r*.2);
    ctx.lineTo(x-r*.8, y);
    ctx.lineTo(x-r*.18, y-r*.2);
    ctx.fill();
  }

  // Twin helices travel up the parcel. Hide the far half of each turn
  // where it would pass through the wrapping.
  function spiral(side: number, t: number, alpha: number, time: number) {
    let px = 0, py = 0;
    for (let i = 42; i >= 0; i--) {
      const p = t - i * .005;
      if (p < 0) continue;
      const a = turn * p + .28;
      const depth = side * Math.sin(a);
      const x = 240 + side * (133 + 20 * Math.sin(p * Math.PI)) * Math.cos(a);
      const y = 277 - 216 * p + 25 * depth;
      const hidden = depth < 0 && Math.abs(x - 240) < 102 && y > 141 - 23 * current;
      if (!hidden) {
        const strength = (1 - i / 43) * alpha * (.78 + .22 * depth);
        if (px) {
          ctx.globalAlpha = strength * .78;
          ctx.strokeStyle = '#ffd680';
          ctx.lineWidth = .55 + strength * 1.65;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(x, y);
          ctx.stroke();
        }
        ctx.globalAlpha = strength;
        if (i === 0) star(x, y, 11);
        else if (i % 7 === 0) star(x + 7*Math.cos(i), y + 9*Math.sin(i), 3.2);
        else {
          const spread = 3 + i * .44;
          const size = i % 2 ? 1.6 : 2.4;
          ctx.fillStyle = i % 3 ? '#ffda87' : '#fffcec';
          ctx.fillRect(x + Math.sin(i*7 + time*.004)*spread, y + Math.cos(i*3 + time*.003)*spread, size, size);
        }
      }
      px = hidden ? 0 : x;
      py = y;
    }
  }

  function fireworks(side: number, time: number) {
    if (time < 0 || time > 1450) return;
    const x = 240 + 147 * side;
    const y = sky + side * 8;
    if (time < 380) {
      const t = time / 380;
      for (let i = 0; i < 13; i++) {
        const p = t - i * .027;
        if (p < 0) break;
        ctx.globalAlpha = 1 - i / 13;
        star(240 + side * 147 * Math.sin(p * Math.PI / 2), 153 + (y - 153) * p, i ? 2.7 : 9);
      }
      return;
    }
    const p = (time - 380) / 1070;
    const reach = 1 - (1 - p) ** 4;
    const tail = 1 - (1 - Math.max(0, p - .11)) ** 4;
    ctx.globalAlpha = (1 - p) ** 6;
    star(x, y, 24);
    for (const [i, ray] of rays.entries()) {
      const dx = side * ray.x;
      const endX = x + dx * reach, endY = y + ray.y * reach + p * p * 51;
      ctx.globalAlpha = (1 - p*p) * (.74 + .26 * Math.sin(i + p*31));
      ctx.strokeStyle = i % 3 ? '#ffcd72' : color;
      ctx.lineWidth = i % 3 ? 1.4 : 2.3;
      ctx.beginPath();
      ctx.moveTo(x + dx * tail, y + ray.y * tail + 51 * Math.max(0,p - .07) ** 2);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      if (i % 4 === 1) star(endX, endY, 3.2);
      else {
        ctx.fillStyle = '#fffbd5';
        ctx.fillRect(endX - 1, endY - 1, 2.1, 2.1);
      }
    }
  }

  // Convert the thumb's travel to the same units as the parcel once per drag.
  // Emit by distance, so a held thumb doesn't produce a continuous stream.
  let rail: { start: number; travel: number; height: number } | undefined;
  const sparks: { start: number; x: number; y: number; side: number }[] = [];
  let previous = 0;
  let sent = 0;

  function grip(track: HTMLElement, progress: number) {
    const bounds = canvas.parentElement!.getBoundingClientRect();
    const rect = track.getBoundingClientRect();
    const scale = 480 / bounds.width;
    rail = {
      start: (rect.left + rect.height / 2 - bounds.left) * scale,
      travel: (rect.width - rect.height) * scale,
      height: (rect.top - bounds.top) * scale,
    };
    previous = progress;
    sent = 0;
  }

  function rise(progress: number, now: number) {
    if (!rail || rail.height < 314 || Math.abs(previous - progress) < .135 || now - sent < 90) return;
    if (sparks.length >= 5) sparks.shift();
    sparks.push({
      start: now, x: rail.start + progress * rail.travel, y: Math.min(484, rail.height),
      side: progress < .5 ? -1 : 1,
    });
    previous = progress;
    sent = now;
  }

  function trace(now: number) {
    while (sparks.length && now - sparks[0].start > 575) sparks.shift();
    for (const spark of sparks) {
      const t = (now - spark.start) / 445;
      const endX = 240 + 62 * spark.side;
      const bend = 74 * spark.side;
      for (let i = 0; i < 17; i++) {
        const p = t - i * .017;
        if (p < 0 || p >= 1) continue;
        const x = spark.x + (endX - spark.x) * p + bend * Math.sin(Math.PI * p);
        const y = spark.y - (spark.y - 251) * (1 - (1 - p) ** 1.64);
        ctx.globalAlpha = (1 - i/17) * Math.min(1, (1-p)*3, p*8);
        if (!i) star(x,y,7);
        else {
          ctx.fillStyle = i % 3 ? '#ffda80' : '#fffceb';
          ctx.beginPath();
          ctx.arc(x + i * .39 * Math.sin(i*3), y, 2.45 - i * .09, 0, turn);
          ctx.fill();
        }
      }
    }
  }

  // Light runs along the outside of the glass as the last digit lands. The
  // centre stays clear, even when a ticket has four digits on a short screen.
  let glassY = 0, radius = 0;
  function illuminate(time: number) {
    if (time < 0 || time > 1150) return;
    for (const side of sides) {
      for (let i = 0; i <= 42; i++) {
        const d = i / 42;
        const age = (time - 490 * d) / 660;
        if (age < 0) break;
        if (age >= 1) continue;
        const angle = .16 + d * (Math.PI - .16);
        const reach = radius + 7 + (9 + i * 19 % 29) * (1 - (1 - age) ** 2);
        const x = 240 + side * Math.sin(angle) * reach;
        const y = glassY - Math.cos(angle) * reach + age * age * 27;
        ctx.globalAlpha = (1 - age) ** 2;
        if (i % 6 === 0) star(x, y, (i % 12 ? 6 : 9) * (1 - age * .62));
        else {
          ctx.fillStyle = i % 3 ? '#ffdd83' : color;
          ctx.beginPath();
          ctx.arc(x, y, 1.15 + 1.25 * (1 - age), 0, turn);
          ctx.fill();
        }
      }
    }
  }

  let arrival = 0;
  function paint(now: number) {
    frame = 0;
    ctx.clearRect(-60, -105, 600, 600);
    trace(now);
    if (launch) {
      const age = now - launch;
      if (age > arrival + 1150) return;
      fireworks(-1, age - 125);
      fireworks(1, age - 445);
      illuminate(age - arrival);
    } else {
      const age = Math.max(0, now - changed);
      if (age > 640) return;
      current += (target - current) * (1 - Math.exp(-Math.max(0, now - last) / 65));
      const alpha = Math.min(1, (640 - age) / 380, current * 9);
      for (const side of sides) spiral(side, current, alpha, now);
    }
    last = now;
    frame = requestAnimationFrame(paint);
  }

  function wake() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(paint);
  }

  return {
    grip,
    move(progress: number, dragging: boolean) {
      if (!progress && !current) return;
      target = progress;
      changed = performance.now();
      if (dragging) rise(progress, changed);
      wake();
    },
    open(duration: number) {
      launch = performance.now();
      const bounds = canvas.parentElement!.getBoundingClientRect();
      const glass = canvas.parentElement!.querySelector('.ticket-result')!.getBoundingClientRect();
      radius = glass.width * 240 / bounds.width;
      glassY = (glass.top - bounds.top) * 480 / bounds.width + radius;
      arrival = duration - 285;
      const title = canvas.closest('.ticket-panel')!.querySelector('h1')!.getBoundingClientRect();
      sky = Math.min(62, Math.max(-28, (title.bottom - bounds.top) * 480 / bounds.width + 58));
      wake();
    },
    clear() {
      cancelAnimationFrame(frame);
      ctx.clearRect(-60, -105, 600, 600);
      launch = current = target = frame = 0;
      rail = undefined;
      sparks.length = 0;
    },
  };
}

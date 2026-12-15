import { bindParcel } from './parcelProjection';
import { scatter } from './tapBurst';
import { pendulumAt } from './pendulum';

/** Advance a damped hanging object from its current position and velocity.
 * Base acceleration is an impulse, so a reversal can interrupt a swing. */
export function swingStep(angle: number, speed: number, impulse: number, seconds: number) {
  const v = speed + impulse;
  const next = pendulumAt(angle, v, seconds);
  // A second solution with the differentiated initial conditions gives speed.
  const rate = pendulumAt(v, -5.7 * v - (10.2 ** 2 + 2.85 ** 2) * angle, seconds);
  return { angle: next, speed: rate };
}

export function createSceneMotion(panel: HTMLElement, reduced: MediaQueryList) {
  const find = (selector: string) => panel.querySelector<HTMLElement>(selector)!;
  const room = find('.listening-room');
  const gift = find('.gift-plane');
  const shadow = find('.parcel-shadow');
  const burst = find('.tap-burst');
  const turn = bindParcel(panel);
  const wood = find('.oak'), star = find('.star-cord'), stereo = find('.turntable');
  const tree = find('.fir-plane'), ruby = find('.ruby i'), amber = find('.amber i');
  const back = find('.curtain'), label = find('.vinyl'), dial = find('.needle');
  const embers = room.querySelectorAll<HTMLElement>('.embers');
  const lights = room.querySelectorAll<HTMLElement>('.fir-light');
  const elements = [wood, star, stereo, tree, ruby, amber, back, shadow, label, dial];
  let frame = 0, previous = 0, lastMove = 0;
  let strength = 0, intensity = 0, phase = 0;
  let progress = 0, zoom = 0, x = 0, y = 0, aimX = 0, aimY = 0;
  let starSwing = { angle: 0, speed: 0 }, bauble = { ...starSwing };
  let impulse = 0, distance = 0;

  function start() {
    if (frame || reduced.matches) return;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function tick(now: number) {
    frame = 0;
    if (reduced.matches) return clear();
    const dt = Math.min(50, Math.max(0, now - previous)) / 1000;
    previous = now;
    const ease = 1 - Math.exp(-dt * 12);
    const drive = intensity * Math.exp(-Math.max(0, now - lastMove - 180) / 300);
    strength += (drive - strength) * (1 - Math.exp(-dt * 17));
    phase += dt * (13 + strength * 15);
    const sway = Math.sin(phase) * strength;
    const follow = Math.sin(phase - 1.12) * strength;
    const bounce = Math.cos(phase) ** 2 * strength;
    const dx = (aimX - x) * ease;
    const dz = (progress - zoom) * ease;
    zoom += dz;
    x += dx;
    y += (aimY - y) * ease;

    // Three different pivots, inertia and lag. Never restart at a keyframe.
    const push = Math.max(-1.6, Math.min(1.6, impulse + dx * 4.4 + dz * 7.3));
    starSwing = swingStep(starSwing.angle, starSwing.speed, push, dt);
    bauble = swingStep(bauble.angle, bauble.speed, push * 1.85, dt * 1.43);
    impulse = 0;

    const settled = Math.abs(progress-zoom) + Math.abs(aimX-x) + Math.abs(aimY-y) +
      strength + drive + Math.abs(starSwing.angle) + Math.abs(bauble.angle)
      + .095 * (Math.abs(starSwing.speed) + Math.abs(bauble.speed)) < .002;
    if (settled) { x = aimX; y = aimY; zoom = progress; strength = 0; }

    turn(x + .055 * follow, y + .24 * bounce);
    gift.style.setProperty('--sway', sway.toFixed(4));
    gift.style.setProperty('--bounce', bounce.toFixed(4));
    gift.style.setProperty('--follow', follow.toFixed(4));
    gift.style.setProperty('--turn', x.toFixed(4));
    gift.style.setProperty('--push', zoom.toFixed(4));
    shadow.style.transform = `translateX(${x * 7}px) scale(${1 + .05 * zoom - .07 * bounce})`;

    const swing = starSwing.angle, lag = bauble.angle;
    back.style.transform = `translate3d(${-1.6*x}%,0,0) scale(${1 + .05*zoom})`;
    stereo.style.transform = `translate3d(${-3.5*x + .3*sway}%,${-1.6*zoom-y}%,0) scale(${1 + .09*zoom})`;
    label.style.transform = `rotate(${zoom * 650}deg)`;
    dial.style.transform = `translateX(${94 * zoom + 4 * follow}px)`;
    star.style.transform = `translateX(${-16*x}%) rotate(${swing + .058*follow}rad)`;
    tree.style.transform = `translate3d(${-5.8*x}%,${-zoom}%,0) rotate(${1.25*follow + 5.2*lag}deg) scale(${1 + .115*zoom})`;
    ruby.style.transform = `rotate(${lag + .1*follow}rad)`;
    amber.style.transform = `rotate(${-1.4*swing + .11*sway}rad)`;
    wood.style.transform = `translateX(${-4.5*x}%) scale(${1 + .135*zoom})`;
    lights.forEach((light, i) => {
      light.style.opacity = String(.1 + .38 * zoom + .34 * Math.sin(i * 2.1 + zoom * 10) ** 2 * zoom);
    });

    embers.forEach((plane, i) => {
      const depth = 1 + i * .7;
      plane.style.opacity = String((.16 + .52 * zoom + .19 * strength) / depth);
      plane.style.transform = `translate3d(${depth * (2 * x + 2.3 * zoom)}%,${depth * (-6 * zoom + .38 * follow)}%,0) scale(${1 + .084 * zoom * depth})`;
    });

    if (distance > .052 && progress > .17) {
      scatter(burst, 'lid', progress);
      distance = 0;
    }
    if (!settled) frame = requestAnimationFrame(tick);
  }

  function clear() {
    cancelAnimationFrame(frame);
    frame = progress = zoom = x = y = aimX = aimY = strength = intensity = phase = impulse = distance = 0;
    starSwing = { angle: 0, speed: 0 };
    bauble = { ...starSwing };
    turn(0, 0);
    for (const element of elements) element.style.removeProperty('transform');
    for (const name of ['--sway','--bounce','--follow','--turn','--push']) gift.style.removeProperty(name);
    lights.forEach(light => light.style.removeProperty('opacity'));
    embers.forEach(plane => plane.removeAttribute('style'));
    burst.replaceChildren();
  }

  return {
    clear,
    look(horizontal: number, vertical: number) {
      if (reduced.matches || (aimX === horizontal && aimY === vertical)) return;
      aimX = horizontal;
      aimY = vertical;
      start();
    },
    move(value: number, force: number) {
      if (reduced.matches) return;
      if (!force && !value && !progress && !aimX && !aimY) return;
      // The projection sweeps across the front corner then eases home on release.
      aimX = force ? (value - .5) * 1.65 * Math.min(1, value * 5) : 0;
      aimY = force ? -.65 * value : 0;
      distance = force ? distance + Math.abs(value - progress) : 0;
      progress = value;
      intensity = force;
      lastMove = performance.now();
      start();
    },
    celebrate(source: 'tap' | 'open') {
      if (reduced.matches) return;
      const side = Math.round(progress * 10) % 2 ? 1 : -1;
      impulse = side * (source === 'open' ? 1.6 : .65 + progress * .45);
      scatter(burst, source, progress);
      start();
    },
  };
}

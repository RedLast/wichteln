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

/** The artwork stays in one plane. All rotations are local to the pins,
 * the cord knots or the base of the gift. Limit motion for very fast swipes. */
export function paperPose(progress: number, phase: number, energy: number) {
  const rock = Math.sin(phase) * energy;
  const lag = Math.sin(phase - 1.12) * energy;
  const hop = Math.cos(phase) ** 2 * energy;
  return { rock, lag, hop, rotation: 67.5 * progress + 7 * lag };
}

export function createSceneMotion(panel: HTMLElement, reduced: MediaQueryList) {
  const get = (name: string) => panel.querySelector<HTMLElement>('.' + name)!;
  const gift = get('gift-plane'), burst = get('tap-burst');
  const left = get('hanger-left'), right = get('hanger-right');
  const first = get('left-star'), second = get('right-star'), foil = get('foil-spray');
  let frame = 0, previous = 0, lastMove = 0;
  let strength = 0, intensity = 0, phase = 0;
  let progress = 0, position = 0;
  let bob = { angle: 0, speed: 0 }, echo = { ...bob };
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
    const drive = intensity * Math.exp(-Math.max(0, now - lastMove - 185) / 280);
    strength += (drive - strength) * (1 - Math.exp(-dt * 18));
    phase += dt * (14 + strength * 12);
    const step = (progress - position) * (1 - Math.exp(-dt * 14));
    position += step;
    const push = Math.max(-1.45, Math.min(1.45, impulse + step * 6.2));
    bob = swingStep(bob.angle, bob.speed, push, dt);
    echo = swingStep(echo.angle, echo.speed, -push * .9, dt * 1.21);
    impulse = 0;

    const settled = Math.abs(progress-position) + strength + drive + Math.abs(bob.angle)
      + Math.abs(echo.angle) + .1 * (Math.abs(bob.speed) + Math.abs(echo.speed)) < .002;
    if (settled) { position = progress; strength = 0; }
    const { rock, lag, hop, rotation } = paperPose(position, phase, strength);
    gift.style.setProperty('--sway', rock.toFixed(4));
    gift.style.setProperty('--bounce', hop.toFixed(4));
    gift.style.setProperty('--follow', lag.toFixed(4));
    left.style.transform = `rotate(${Math.max(-.23, Math.min(.23, bob.angle + .065 * lag))}rad)`;
    right.style.transform = `rotate(${Math.max(-.23, Math.min(.23, echo.angle - .065 * rock))}rad)`;
    first.style.transform = `translateY(${-6 * hop}px) rotate(${rotation}deg)`;
    second.style.transform = `translateY(${-5 * Math.abs(lag)}px) rotate(${-rotation}deg)`;
    foil.style.transform = `translateY(${-7 * position - 4 * hop}px) rotate(${rock * 2.4}deg)`;

    if (distance > .05 && progress > .17) {
      scatter(burst, 'lid', progress);
      distance = 0;
    }
    if (!settled) frame = requestAnimationFrame(tick);
  }

  function clear() {
    cancelAnimationFrame(frame);
    frame = progress = position = strength = intensity = phase = impulse = distance = 0;
    bob = { angle: 0, speed: 0 };
    echo = { ...bob };
    for (const element of [left, right, first, second, foil]) element.style.removeProperty('transform');
    for (const name of ['--sway','--bounce','--follow']) gift.style.removeProperty(name);
    burst.replaceChildren();
  }

  return {
    clear,
    move(value: number, force: number) {
      if (reduced.matches || (!value && !progress && !force)) return;
      distance = force ? distance + Math.abs(value - progress) : 0;
      progress = value;
      intensity = force;
      lastMove = performance.now();
      start();
    },
    celebrate(source: 'tap' | 'open') {
      if (reduced.matches) return;
      const side = Math.round(progress * 10) % 2 ? 1 : -1;
      impulse = side * (source === 'open' ? 1.45 : .62 + progress * .38);
      scatter(burst, source, progress);
      start();
    },
  };
}

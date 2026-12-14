import { bindParcel } from './parcelProjection';
import { createStardust } from './stardust';
import { scatter } from './tapBurst';

/** One continuous phase keeps the scene in sync as the drag speeds up or reverses. */
export function createSceneMotion(scene: HTMLElement, track: HTMLElement, reduced: MediaQueryList) {
  const lights = scene.closest('.guest-main')?.querySelector<SVGElement>('.festive-lights');
  const burst = scene.closest('.ticket-stage')!.querySelector<HTMLElement>('.tap-burst')!;
  const trail = track.querySelector<HTMLElement>('.thumb-trail')!;
  const stage = scene.closest<HTMLElement>('.ticket-stage')!;
  const canvas = stage.querySelector<HTMLCanvasElement>('.stardust')!;
  const turn = bindParcel(scene);
  // Restrict inherited frame variables to the elements that actually move.
  // Updating the stage invalidates every SVG instance including distant windows.
  const moving = (selector: string) => Array.from(scene.querySelectorAll<SVGElement>(selector));
  const shaking = moving('.gift-plane,.village-left,.village-right,.scene-stars-top,.parcel-shadow');
  const panning = [...shaking, ...moving('.mountains,.village-far')];
  const blue = stage.closest('.ticket-panel')?.getAttribute('data-variant') === 'herren';
  let dust: ReturnType<typeof createStardust>;
  let frame = 0;
  let previousTime = 0;
  let phase = 0;
  let strength = 0;
  let target = 0;
  let lastMove = 0;
  let lastEmission = 0;
  let progress = 0;
  let distance = 0;

  function rest() {
    for (const { style } of shaking) {
      style.removeProperty('--sway');
      style.removeProperty('--bounce');
      style.removeProperty('--follow');
    }
    lights?.style.removeProperty('--swing');
  }

  function tick(now: number) {
    frame = 0;
    if (reduced.matches) return clear();
    const dt = Math.min(48, Math.max(0, now - previousTime)) / 1000;
    previousTime = now;
    // A held slider relaxes gently. Keyboard focus alone cannot start an endless loop.
    const drive = target * Math.exp(-Math.max(0, now - lastMove - 300) / 400);
    strength += (drive - strength) * (1 - Math.exp(-dt * (drive ? 18 : 13)));
    if (strength < .002 && drive < .002) {
      strength = 0;
      return rest();
    }
    phase += dt * (13 + strength * 17);
    const sway = Math.sin(phase) * strength;
    const bounce = Math.cos(phase) ** 2 * strength;
    const follow = Math.sin(phase - 1.1) * strength;
    for (const { style } of shaking) {
      style.setProperty('--sway', sway.toFixed(4));
      style.setProperty('--bounce', bounce.toFixed(4));
      style.setProperty('--follow', follow.toFixed(4));
    }
    lights?.style.setProperty('--swing', (Math.sin(phase * .37) * strength).toFixed(4));
    // Distance controls density. Coalesce fast input down to at most one pair per frame.
    if (target && distance >= .035 && now - lastEmission > 32) {
      scatter(trail, 'thumb', progress);
      if (progress > .18) scatter(burst, 'lid', progress);
      distance = 0;
      lastEmission = now;
    }
    frame = requestAnimationFrame(tick);
  }

  function move(value: number, intensity: number) {
    if (reduced.matches) return;
    lights?.style.setProperty('--glow', value.toFixed(3));
    if (value && !dust) dust = createStardust(canvas, blue);
    dust?.move(value, track.classList.contains('dragging'));
    // Ease into the initial turn instead of snapping left on first contact.
    if (intensity) look((value - .5) * 1.5 * Math.min(1, value * 5), -.28 * value);
    else look(0, 0);
    distance = intensity ? distance + Math.abs(value - progress) : 0;
    progress = value;
    target = intensity;
    lastMove = performance.now();
    if (target && !frame) {
      previousTime = lastMove;
      frame = requestAnimationFrame(tick);
    }
  }

  // Damped camera input. The foreground, roofline and distant sky use different
  // travel distances so they never read as one sliding picture.
  let panFrame = 0, lastPan = 0;
  let x = 0, y = 0, aimX = 0, aimY = 0;
  function pan(now: number) {
    const step = 1 - Math.exp(-Math.max(0, now - lastPan) / 118);
    lastPan = now;
    x += (aimX - x) * step;
    y += (aimY - y) * step;
    const settled = Math.abs(x-aimX) + Math.abs(y-aimY) < .003;
    if (settled) { x = aimX; y = aimY; }
    turn(x, y);
    for (const { style } of panning) {
      style.setProperty('--pan', x.toFixed(4));
      style.setProperty('--pitch', y.toFixed(4));
    }
    panFrame = settled ? 0 : requestAnimationFrame(pan);
  }

  function look(horizontal: number, vertical: number) {
    if (reduced.matches || (aimX === horizontal && aimY === vertical)) return;
    aimX = horizontal;
    aimY = vertical;
    if (!panFrame) {
      lastPan = performance.now();
      panFrame = requestAnimationFrame(pan);
    }
  }

  function clear() {
    dust?.clear();
    cancelAnimationFrame(panFrame);
    panFrame = aimX = aimY = x = y = 0;
    turn(x, y);
    for (const { style } of panning) {
      style.removeProperty('--pan');
      style.removeProperty('--pitch');
    }
    cancelAnimationFrame(frame);
    frame = strength = target = distance = phase = progress = 0;
    rest();
    lights?.style.removeProperty('--glow');
    burst.replaceChildren();
    trail.replaceChildren();
  }

  return {
    move, clear, look,
    grip(value: number) {
      if (reduced.matches) return;
      dust ??= createStardust(canvas, blue);
      dust?.grip(track, value);
    },
    celebrate(source: 'tap' | 'open', duration = 0) {
      if (reduced.matches) return;
      if (source === 'open') dust?.open(duration);
      scatter(burst, source, progress);
    },
  };
}

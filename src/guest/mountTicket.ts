import type { DecodedTicket } from '../utils/ticketCodec';
import {
  computeUnboxMotion, dragProgress,
  getTapProgress, TAP_UNLOCK_COUNT, UNBOX_FINISH_THRESHOLD,
} from '../utils/unboxSlider';
import { fitStage } from './framing';
import { gatherLight, setFigures } from './numerals';
import { hangOrnament } from './pendulum';
import { paintNightSky } from './nightSky';
import { createSceneMotion } from './sceneMotion';

const LIFT_MS = 610;
const DRAW_MS = 1100;
const SPARK_MS = 325;

export function mountTicket(root: HTMLElement, ticket: DecodedTicket) {
  const find = (selector: string) => root.querySelector<HTMLElement>(selector)!;
  const panel = find('.ticket-panel');
  const track = find('#unboxTrack');
  const sky = find('.sky-glow');
  paintNightSky(sky, ticket.group === 'herren');
  const windows = find('.window-lights');
  const mountains = find('.mountains');
  const parcel = find('.gift-plane');
  const thumb = find('.unbox-thumb');
  const scene = find('#sceneWrap');
  const gift = find('#giftTrigger') as HTMLButtonElement;
  const layer = find('.tap-layer');
  const result = find('#revealedView');
  const number = find('#bigNumber .ticket-sr');
  const figures = result.querySelector<SVGGElement>('#figure-ink')!;
  const dust = result.querySelector<HTMLCanvasElement>('.figure-dust')!;
  let stopDrawing: (() => void) | undefined;
  panel.style.setProperty('--lift-time', LIFT_MS + 'ms');
  panel.style.setProperty('--draw-time', DRAW_MS + 'ms');
  const hide = find('#hideBtn') as HTMLButtonElement;
  const live = find('#liveRegion');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const options = { signal: events.signal };

  fitStage(panel, events.signal);
  const ornament = hangOrnament(panel, reduced, events.signal);
  const effects = createSceneMotion(scene, track, reduced);
  reduced.addEventListener('change', effects.clear, options);

  let taps = 0;
  let progress = 0;
  type Gesture = { id: number; x: number; start: number; travel: number };
  let gesture: Gesture | null = null;
  let timer = 0;
  let lightTimer = 0;
  let opening = false;
  let keyboard = false;

  function setProgress(value: number, interactive = false) {
    const motion = computeUnboxMotion(Math.max(getTapProgress(taps), value));
    progress = motion.progress;
    // Use percentages relative to the track, so rotation and resizing work mid-draw.
    track.style.setProperty('--progress', String(progress));
    track.dataset.stage = String(motion.stage);
    track.dataset.ready = String(motion.isFinishReached);
    track.dataset.moving = String(progress > 0.035);
    track.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
    track.setAttribute('aria-valuetext', motion.isFinishReached
      ? 'Bereit zum Öffnen' : Math.round(progress * 100) + ' Prozent');
    // Progress is measured between thumb centres. Ease across the remaining end cap
    // only after nine taps, then keep the entire track filled at the unlock point.
    track.style.setProperty('--cap', String(motion.endCap));
    sky.style.setProperty('--light', String(progress));
    windows.style.setProperty('--k', String(progress));
    mountains.style.setProperty('--k', String(progress));

    const shake = interactive && progress > Math.max(0.05, getTapProgress(taps) + 0.01);
    scene.classList.toggle('is-shaking', shake);
    scene.classList.toggle('tap-armed', taps > 0 && !opening && !shake);
    const vars = parcel.style;
    vars.setProperty('--k', String(progress));
    vars.setProperty('--lid-y', motion.lidPeekY + 'px');
    vars.setProperty('--lid-r', motion.lidTiltDeg + 'deg');
    vars.setProperty('--rays-o', String(progress * 0.9));
    vars.setProperty('--stars-o', String(motion.starPeekOpacity));
    effects.move(progress, shake ? .12 + .88 * motion.shakeIntensity : 0);
  }

  function updateTapLabel() {
    gift.setAttribute('aria-label', `Geschenk antippen (noch ${TAP_UNLOCK_COUNT - taps}×)`);
    track.setAttribute('aria-valuemin', String(Math.round(getTapProgress(taps) * 100)));
  }

  function showResult() {
    window.clearTimeout(timer);
    window.clearTimeout(lightTimer);
    panel.dataset.state = 'revealed';
    stopDrawing?.();
    ornament.reset();
    number.textContent = String(ticket.num);
    track.hidden = true;
    result.hidden = hide.hidden = false;
    live.textContent = `Deine Losnummer ist ${ticket.num} für ${ticket.label}.`;
    if (keyboard && (document.activeElement === document.body || panel.contains(document.activeElement))) {
      hide.focus({ preventScroll: true });
    }
  }

  reduced.addEventListener('change', () => {
    if (reduced.matches && opening && panel.dataset.state !== 'revealed') showResult();
  }, options);

  function open(fromKeyboard = false) {
    if (opening) return;
    keyboard = fromKeyboard;
    opening = true;
    gesture = null;
    layer.removeAttribute('data-tap');
    track.classList.remove('dragging');
    track.setAttribute('aria-disabled', 'true');
    gift.disabled = true;
    result.hidden = false;
    panel.dataset.state = 'opening';
    setProgress(1);
    const contours = setFigures(figures, String(ticket.num));
    ornament.measure();
    if (reduced.matches) return showResult();
    effects.celebrate('open', LIFT_MS + DRAW_MS);
    lightTimer = window.setTimeout(() => {
      stopDrawing = gatherLight(dust, contours, LIFT_MS + DRAW_MS - SPARK_MS);
    }, SPARK_MS);
    timer = window.setTimeout(() => {
      if (reduced.matches) return showResult();
      panel.dataset.state = 'drawing';
      timer = window.setTimeout(showResult, DRAW_MS);
    }, LIFT_MS);
  }

  function reset() {
    window.clearTimeout(timer);
    window.clearTimeout(lightTimer);
    gesture = null;
    taps = 0;
    opening = false;
    panel.dataset.state = 'closed';
    layer.removeAttribute('data-tap');
    effects.clear();
    track.hidden = gift.disabled = false;
    track.removeAttribute('aria-disabled');
    result.hidden = hide.hidden = true;
    ornament.reset();
    stopDrawing?.();
    stopDrawing = undefined;
    figures.replaceChildren();
    number.textContent = '';
    updateTapLabel();
    setProgress(0);
  }

  panel.addEventListener('pointermove', event => {
    if (gesture || opening || !event.isPrimary || reduced.matches) return;
    effects.look(2 * event.clientX / window.innerWidth - 1, 2 * event.clientY / window.innerHeight - 1);
  }, options);
  for (const type of ['pointerleave', 'pointercancel', 'pointerup'] as const) {
    panel.addEventListener(type, () => { if (!gesture) effects.look(0, 0); }, options);
  }

  hide.addEventListener('click', event => {
    reset();
    live.textContent = 'Los wieder verdeckt.';
    if (!event.detail) track.focus({ preventScroll: true });
  }, options);

  gift.addEventListener('click', event => {
    if (opening || gesture) return;
    taps++;
    if (taps === TAP_UNLOCK_COUNT) return open(!event.detail);
    updateTapLabel();
    setProgress(getTapProgress(taps));
    effects.celebrate('tap');
    if (!reduced.matches) {
      layer.removeAttribute('data-tap');
      void layer.offsetWidth;
      layer.dataset.tap = ['left', 'right', 'jump'][(taps - 1) % 3];
    }
  }, options);
  layer.addEventListener('animationend', (event) => {
    if (event.animationName === 'tapHop') layer.removeAttribute('data-tap');
  }, options);

  track.addEventListener('pointerdown', event => {
    if (opening || gesture || !event.isPrimary || event.button !== 0) return;
    const inset = parseFloat(getComputedStyle(track).getPropertyValue('--inset'));
    const travel = track.clientWidth - thumb.offsetWidth - inset * 2;
    const center = track.getBoundingClientRect().left + track.clientLeft + inset + thumb.offsetWidth / 2;
    const handle = center + travel * progress;
    const grabRadius = thumb.offsetWidth / 2 + 12;
    if (event.clientX > handle + grabRadius) return;
    // Keep an off-centre grip, but don't credit a swipe starting far behind
    // the thumb with travel that was already earned by tapping.
    const x = Math.max(event.clientX, handle - grabRadius);
    const offset = Math.max(0, x - handle);
    gesture = { id: event.pointerId, x, start: progress, travel: Math.max(1, travel - offset) };
    layer.removeAttribute('data-tap');
    effects.grip(progress);
    track.classList.add('dragging');
    try { track.setPointerCapture(event.pointerId); } catch { /* capture unavailable */ }
  }, options);

  function position(drag: Gesture, x: number) {
    return dragProgress(drag.start, x - drag.x, drag.travel, getTapProgress(taps));
  }
  track.addEventListener('pointermove', event => {
    if (gesture?.id !== event.pointerId) return;
    const next = position(gesture, event.clientX);
    if (progress !== next) setProgress(next, true);
  }, options);

  function cancel() {
    if (!gesture) return;
    gesture = null;
    track.classList.remove('dragging');
    setProgress(getTapProgress(taps));
  }
  track.addEventListener('pointerup', event => {
    if (gesture?.id !== event.pointerId) return;
    const release = position(gesture, event.clientX);
    if (release >= UNBOX_FINISH_THRESHOLD && event.clientX - gesture.x >= 4) return open();
    cancel();
  }, options);
  for (const type of ['pointercancel', 'lostpointercapture'] as const) {
    track.addEventListener(type, event => {
      if (gesture?.id === event.pointerId) cancel();
    }, options);
  }
  window.addEventListener('blur', cancel, options);
  window.addEventListener('resize', cancel, options);
  track.addEventListener('blur', () => {
    if (!opening && !gesture) setProgress(getTapProgress(taps));
  }, options);

  track.addEventListener('keydown', event => {
    if (opening || gesture) return;
    switch (event.key) {
      case 'Enter': case ' ': open(true); break;
      case 'End': setProgress(1, true); break;
      case 'Home': case 'Escape': setProgress(0, true); break;
      case 'ArrowRight': case 'ArrowUp': setProgress(progress + 0.16, true); break;
      case 'ArrowLeft': case 'ArrowDown': setProgress(progress - 0.16, true); break;
      default: return;
    }
    event.preventDefault();
  }, options);
  reset();
  return () => {
    events.abort();
    stopDrawing?.();
    window.clearTimeout(timer);
    window.clearTimeout(lightTimer);
    effects.clear();
  };
}

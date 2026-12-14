import { addTouchSwitch, triggerHaptic } from '../utils/haptics';
import type { DecodedTicket } from '../utils/ticketCodec';
import {
  computeUnboxMotion, dragProgress, getSliderHapticDetent, getTapHapticPulse,
  getTapProgress, TAP_UNLOCK_COUNT, UNBOX_FINISH_THRESHOLD,
} from '../utils/unboxSlider';
import { spawnTapParticles } from './tapBurst';

const rollDelays = [85, 90, 95, 105, 115, 130, 150, 175, 210, 260];

export function mountTicket(root: HTMLElement, ticket: DecodedTicket) {
  const find = (selector: string) => root.querySelector<HTMLElement>(selector)!;
  const panel = find('.ticket-panel');
  const track = find('#unboxTrack');
  const thumb = find('.unbox-thumb');
  const label = find('.unbox-label');
  const scene = find('#sceneWrap');
  const gift = find('#giftTrigger') as HTMLButtonElement;
  const layer = find('.tap-layer');
  const burst = find('.tap-burst');
  const result = find('#revealedView');
  const number = find('#bigNumber');
  const caption = find('#numberCaption');
  const hide = find('#hideBtn') as HTMLButtonElement;
  const live = find('#liveRegion');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const options = { signal: events.signal };
  const slideSwitch = addTouchSwitch(track);
  const giftSwitch = addTouchSwitch(scene);

  let taps = 0;
  let progress = 0;
  type Gesture = { id: number; x: number; start: number; travel: number };
  let gesture: Gesture | null = null;
  let timer = 0;
  let lastPulse = -Infinity;
  let lastDetent = 0;
  let opening = false;
  let pendingPulse: number | number[] | null = null;

  function setProgress(value: number, interactive = false) {
    const motion = computeUnboxMotion(Math.max(getTapProgress(taps), value));
    progress = motion.progress;
    // Use percentages relative to the track, so rotation and resizing work mid-draw.
    track.style.setProperty('--progress', String(progress));
    track.dataset.stage = String(motion.stage);
    track.dataset.ready = String(motion.isFinishReached);
    track.dataset.moving = String(progress > 0.035 && !motion.isFinishReached);
    track.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
    track.setAttribute('aria-valuetext', motion.isFinishReached
      ? 'Bereit zum Öffnen' : Math.round(progress * 100) + ' Prozent');
    label.textContent = opening ? 'Wird geöffnet …' : motion.isFinishReached
      ? (gesture ? 'Loslassen' : 'Eingabetaste drücken') : motion.label;

    const shake = interactive && progress > Math.max(0.05, getTapProgress(taps) + 0.01);
    scene.classList.toggle('is-shaking', shake);
    scene.classList.toggle('tap-armed', taps > 0 && !opening && !shake);
    const vars = scene.style;
    vars.setProperty('--k', String(progress));
    vars.setProperty('--lid-y', motion.lidPeekY + 'px');
    vars.setProperty('--lid-r', motion.lidTiltDeg + 'deg');
    vars.setProperty('--rays-o', String(progress * 0.9));
    vars.setProperty('--stars-o', String(motion.starPeekOpacity));
    vars.setProperty('--amp', String(motion.shakeIntensity));
    vars.setProperty('--shake-speed', (380 - 262 * progress) + 'ms');
  }

  function updateTapLabel() {
    gift.setAttribute('aria-label', `Geschenk antippen (noch ${TAP_UNLOCK_COUNT - taps}×)`);
    track.setAttribute('aria-valuemin', String(Math.round(getTapProgress(taps) * 100)));
  }

  function interactiveProgress(value: number) {
    const wasReady = progress >= UNBOX_FINISH_THRESHOLD;
    setProgress(value, true);
    const { detent, pulseMs } = getSliderHapticDetent(progress);
    const now = performance.now();
    if (!wasReady && progress >= UNBOX_FINISH_THRESHOLD) {
      triggerHaptic([26, 26, 36]);
      lastPulse = now;
    } else if (detent && detent !== lastDetent && now - lastPulse >= 55) {
      triggerHaptic(detent > lastDetent ? pulseMs : Math.max(14, Math.round(pulseMs * 0.65)));
      lastPulse = now;
    }
    lastDetent = detent;
  }

  // On a first touch, Android may not grant activation until pointerup/touchend.
  function releasePulse(pattern: number | number[]) {
    pendingPulse = !triggerHaptic(pattern) && typeof navigator.vibrate === 'function' ? pattern : null;
  }
  track.addEventListener('touchend', () => {
    if (pendingPulse) triggerHaptic(pendingPulse);
    pendingPulse = null;
  }, options);

  function showResult() {
    panel.dataset.state = 'revealed';
    number.textContent = String(ticket.num);
    number.className = 'big-number pop-land';
    caption.textContent = 'Deine Losnummer';
    hide.disabled = false;
    live.textContent = `Deine Losnummer ist ${ticket.num} für ${ticket.label}.`;
    if (!reduced.matches) triggerHaptic([35, 35, 85]);
    if (document.activeElement === document.body || panel.contains(document.activeElement)) {
      hide.focus({ preventScroll: true });
    }
  }

  function startRoll() {
    scene.hidden = track.hidden = true;
    result.hidden = hide.hidden = false;
    if (reduced.matches) return showResult();
    panel.dataset.state = 'rolling';
    hide.disabled = true;
    caption.textContent = 'Deine Nummer wird gezogen …';
    let index = 0;
    function tick() {
      if (index >= rollDelays.length || reduced.matches) return showResult();
      const max = Math.min(4999, Math.max(25, ticket.num + 12));
      const candidate = ((ticket.num + (index + 1) * 7) % max) + 1;
      number.textContent = String(candidate === ticket.num ? (candidate % max) + 1 : candidate);
      number.classList.remove('number-tick');
      void number.offsetWidth;
      number.classList.add('number-tick');
      if (index >= 6) triggerHaptic([18, 22, 26, 32][index - 6]);
      timer = window.setTimeout(tick, rollDelays[index++]);
    }
    tick();
  }

  function open() {
    if (opening) return;
    opening = true;
    gesture = null;
    layer.removeAttribute('data-tap');
    track.classList.remove('dragging');
    track.setAttribute('aria-disabled', 'true');
    gift.disabled = true;
    panel.dataset.state = 'opening';
    setProgress(1);
    releasePulse([40, 35, 65]);
    if (reduced.matches) startRoll();
    else timer = window.setTimeout(startRoll, 540);
  }

  function reset() {
    window.clearTimeout(timer);
    gesture = null;
    pendingPulse = null;
    taps = lastDetent = 0;
    opening = false;
    panel.dataset.state = 'closed';
    layer.removeAttribute('data-tap');
    burst.replaceChildren();
    scene.hidden = track.hidden = gift.disabled = false;
    track.removeAttribute('aria-disabled');
    result.hidden = hide.hidden = true;
    number.className = 'big-number';
    number.textContent = '';
    if (slideSwitch) slideSwitch.checked = false;
    updateTapLabel();
    setProgress(0);
  }

  hide.addEventListener('click', () => {
    reset();
    live.textContent = 'Los wieder verdeckt.';
    track.focus({ preventScroll: true });
  }, options);

  scene.addEventListener('click', () => {
    if (opening || gesture) return;
    taps++;
    if (!reduced.matches) spawnTapParticles(burst, taps);
    if (taps === TAP_UNLOCK_COUNT) return open();
    updateTapLabel();
    setProgress(getTapProgress(taps));
    lastDetent = getSliderHapticDetent(progress).detent;
    triggerHaptic(getTapHapticPulse(taps));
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
    pendingPulse = null;
    track.classList.add('dragging');
    lastPulse = performance.now();
    triggerHaptic(22);
    try { (event.target as Element).setPointerCapture(event.pointerId); } catch { /* capture unavailable */ }
  }, options);

  function position(drag: Gesture, x: number) {
    return dragProgress(drag.start, x - drag.x, drag.travel, getTapProgress(taps));
  }
  track.addEventListener('pointermove', event => {
    if (gesture?.id === event.pointerId) interactiveProgress(position(gesture, event.clientX));
  }, options);

  function cancel() {
    if (!gesture) return;
    gesture = null;
    track.classList.remove('dragging');
    setProgress(getTapProgress(taps));
    lastDetent = getSliderHapticDetent(progress).detent;
  }
  track.addEventListener('pointerup', event => {
    if (gesture?.id !== event.pointerId) return;
    const release = position(gesture, event.clientX);
    if (release >= UNBOX_FINISH_THRESHOLD && event.clientX - gesture.x >= 4) return open();
    if (release > getTapProgress(taps) + 0.08) releasePulse(18);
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
      case 'Enter': case ' ': open(); break;
      case 'End': interactiveProgress(1); break;
      case 'Home': case 'Escape': interactiveProgress(0); break;
      case 'ArrowRight': case 'ArrowUp': interactiveProgress(progress + 0.16); break;
      case 'ArrowLeft': case 'ArrowDown': interactiveProgress(progress - 0.16); break;
      default: return;
    }
    event.preventDefault();
  }, options);
  reset();
  return () => {
    events.abort();
    window.clearTimeout(timer);
    slideSwitch?.remove();
    giftSwitch?.remove();
    burst.replaceChildren();
  };
}

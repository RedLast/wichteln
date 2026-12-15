/** Damped small-angle motion in radians. Evaluate the continuous solution
 * directly so an interrupted frame, a 60 Hz and a 120 Hz screen agree. */
export function pendulumAt(angle: number, speed: number, seconds: number) {
  const damping = 2.85, frequency = 10.2;
  return Math.exp(-damping * seconds) * (
    angle * Math.cos(frequency * seconds)
    + (speed + damping * angle) / frequency * Math.sin(frequency * seconds)
  );
}

export function hangOrnament(panel: HTMLElement, reduced: MediaQueryList, signal: AbortSignal) {
  const result = panel.querySelector<HTMLElement>('.ticket-result')!;
  const hanger = result.querySelector<HTMLElement>('.hanger')!;
  const button = result.querySelector<HTMLButtonElement>('.swing-handle')!;
  const heading = panel.querySelector('h1')!;
  const options = { signal };
  let radius = 150, limit = .16, angle = 0, frame = 0;
  let drag: { id: number; x: number; angle: number; time: number; speed: number; moved: boolean } | null = null;
  let direction = 1;

  function setAngle(value: number) {
    angle = Math.min(limit, Math.max(-limit, value));
    hanger.style.transform = angle ? 'rotate(' + angle.toFixed(5) + 'rad)' : '';
    hanger.style.setProperty('--tilt', String(angle));
  }

  function measure() {
    if (result.hidden) return;
    const rect = result.getBoundingClientRect();
    const length = Math.max(0, rect.top - rect.width * .116 - heading.getBoundingClientRect().bottom - 10);
    radius = length + rect.width * .616;
    limit = Math.max(0, Math.min(.195, (rect.left - 7) / radius));
    hanger.style.setProperty('--thread', length.toFixed(2) + 'px');
    setAngle(angle);
  }

  function reset() {
    cancelAnimationFrame(frame);
    drag = null;
    setAngle(0);
    button.hidden = reduced.matches || panel.dataset.state !== 'revealed';
  }

  function swing(speed: number) {
    if (reduced.matches || button.hidden) return;
    cancelAnimationFrame(frame);
    const start = performance.now(), initial = angle;
    function tick(now: number) {
      const t = Math.max(0, now - start) / 1000;
      if (t > 2.1) return setAngle(0);
      setAngle(pendulumAt(initial, speed, t));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }

  function nudge() {
    direction *= -1;
    swing(direction * 2.35);
  }

  // The actual ticket stays fixed. This is only an optional, bounded motion.
  button.addEventListener('pointerdown', e => {
    if (button.hidden || !e.isPrimary || e.button !== 0 || drag) return;
    try { button.setPointerCapture(e.pointerId); } catch { return; }
    cancelAnimationFrame(frame);
    drag = { id: e.pointerId, angle, x: e.clientX, time: performance.now(), speed: 0, moved: false };
  }, options);
  button.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 3) return;
    drag.moved = true;
    const old = angle, now = performance.now();
    setAngle(drag.angle - dx / radius);
    drag.speed = Math.max(-1.65, Math.min(1.65, 1000 * (angle - old) / Math.max(8, now - drag.time)));
    drag.time = now;
  }, options);
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) {
    button.addEventListener(type, e => {
      if (drag?.id !== e.pointerId) return;
      const previous = drag;
      drag = null;
      if (type === 'pointerup' && !previous.moved) nudge();
      else swing(type === 'pointerup' && performance.now() - previous.time < 80 ? previous.speed : 0);
    }, options);
  }
  button.addEventListener('click', e => { if (!e.detail && !drag) nudge(); }, options);
  reduced.addEventListener('change', reset, options);
  window.addEventListener('resize', measure, options);
  window.addEventListener('blur', reset, options);
  signal.addEventListener('abort', reset, { once: true });
  const observer = new ResizeObserver(measure);
  observer.observe(panel);
  observer.observe(heading);
  signal.addEventListener('abort', () => observer.disconnect(), { once: true });
  return { measure, reset };
}

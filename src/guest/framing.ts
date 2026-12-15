/** Leave room for the lifted lid, the spring on a tap, and the loop of
 * the ornament. The available height excludes the heading AND the controls. */
export function frameArtwork(width: number, height: number) {
  const scale = Math.min(1.23, height * .755 / (width * .535));
  const ground = height * .485 + width * scale * .235;
  const top = ground - width * 284 / 480;
  return { scale, top, center: height * .535 - top, diameter: height * .73 };
}

export function fitStage(panel: HTMLElement, signal: AbortSignal) {
  const stage = panel.querySelector<HTMLElement>('.ticket-stage')!;
  const heading = panel.querySelector('h1')!;
  const controls = panel.querySelector<HTMLElement>('.ticket-stub')!;
  function measure() {
    const title = heading.getBoundingClientRect();
    const available = controls.getBoundingClientRect().top - title.bottom;
    const width = stage.getBoundingClientRect().width;
    if (available <= 0 || !width) return;
    const art = frameArtwork(width, available);
    const top = title.bottom - panel.getBoundingClientRect().top + art.top;
    stage.style.top = top.toFixed(2) + 'px';
    stage.style.setProperty('--magnification', art.scale.toFixed(4));
    stage.style.setProperty('--center', art.center.toFixed(2) + 'px');
    stage.style.setProperty('--room', art.diameter.toFixed(2) + 'px');
  }
  measure();
  const observer = new ResizeObserver(measure);
  for (const element of [panel, heading, stage, controls]) observer.observe(element);
  window.addEventListener('resize', measure, { signal });
  signal.addEventListener('abort', () => observer.disconnect(), { once: true });
}

/** All moving parts use the same stage coordinates, including in the shorter
 * organiser preview. Keep the rear edge of the table behind the box. */
export function frameArtwork(width: number, height: number) {
  const scale = Math.min(width / 306, height / 558, 2.5);
  const ground = Math.min(.765 * height, height - 71);
  return { scale, ground, top: ground - 284 * scale };
}

export function fitStage(panel: HTMLElement, signal: AbortSignal) {
  function measure() {
    const { width, height } = panel.getBoundingClientRect();
    const art = frameArtwork(width, height);
    panel.style.setProperty('--unit', height / 100 + 'px');
    panel.style.setProperty('--stage-width', art.scale * 480 + 'px');
    panel.style.setProperty('--stage-top', art.top + 'px');
  }
  measure();
  const observer = new ResizeObserver(measure);
  observer.observe(panel);
  signal.addEventListener('abort', () => observer.disconnect(), { once: true });
}

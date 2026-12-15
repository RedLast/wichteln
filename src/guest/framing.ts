/** The 480 × 440 illustration is a fixed sheet. Leave space above the
 * folds for the heading, and below the box for the slider and safe area. */
export function frameArtwork(width: number, height: number) {
  const scale = Math.min(width / 514, height / 733, 1.94);
  const center = height * (height < 500 ? .52 : .551);
  return { scale, top: center - 220 * scale, ground: center + 162 * scale };
}

export function fitStage(panel: HTMLElement, signal: AbortSignal) {
  function measure() {
    const { width, height } = panel.getBoundingClientRect();
    const art = frameArtwork(width, height);
    panel.style.setProperty('--unit', height / 100 + 'px');
    panel.style.setProperty('--stage-width', art.scale * 480 + 'px');
    panel.style.setProperty('--stage-top', art.top + 'px');
    panel.toggleAttribute('data-short', height < 500);
    panel.toggleAttribute('data-wide', width / height > .59);
  }
  measure();
  const observer = new ResizeObserver(measure);
  observer.observe(panel);
  signal.addEventListener('abort', () => observer.disconnect(), { once: true });
}

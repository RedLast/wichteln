const colors = ['var(--gold)', 'var(--ill-primary)', 'var(--ill-accent)', 'var(--paper-edge)'];

type Source = 'tap' | 'open' | 'lid' | 'thumb';

/** Particles animate independently of the interaction, even when the box disappears. */
export function scatter(layer: HTMLElement, source: Source, progress: number) {
  if (!layer.animate) return;
  const opening = source === 'open';
  const trail = source === 'thumb';
  const count = opening ? 30 : source === 'tap' ? 4 + Math.floor(7 * progress) : 1;
  while (layer.childElementCount + count > 48) layer.firstElementChild!.remove();

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('i');
    const angle = Math.PI * (1.08 + ((i + Math.random()) / count) * .84);
    const reach = opening ? 105 + Math.random() * 65 : 28 + Math.random() * 32 + progress * 35;
    const dx = trail ? -10 - Math.random() * 32 : Math.cos(angle) * reach;
    const dy = trail ? Math.random() * 40 - 20 : Math.sin(angle) * reach * (opening ? .8 : 1);
    const fall = opening ? 110 + Math.random() * 70 : trail ? 3 : reach * .48;
    const turn = (Math.random() - .5) * (opening ? 670 : 300);
    particle.className = ['glint', 'dust', 'fleck', 'dust'][Math.floor(Math.random() * 4)];
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    // Freeze the emission point. Existing sparks must not follow the moving lid or thumb.
    if (trail) {
      particle.style.left = `calc((100% - var(--size) - 2 * var(--inset)) * ${progress} + var(--inset))`;
      particle.style.top = '50%';
    } else {
      const spread = source === 'lid' ? Math.random() * 26 - 13 : 0;
      particle.style.left = 50 + spread + '%';
      particle.style.top = (source === 'tap' ? 28 : 38) - progress * 6 + '%';
    }
    layer.append(particle);
    // Sample a ballistic arc once, then let the browser composite transform and opacity.
    const frames = Array.from({ length: 10 }, (_, j) => {
      const t = j / 9;
      const x = dx * (2 * t - t * t);
      const y = dy * 1.65 * t + fall * t * t;
      return {
        opacity: Math.min(1, t * 9, (1 - t) * 2.5),
        transform: `translate(${x}px,${y}px) rotate(${turn * t}deg) scale(${(trail ? .7 : 1) * (1.18 - t * .6)})`,
      };
    });
    const anim = particle.animate(frames, {
      duration: (opening ? 740 : trail ? 220 : 410) + Math.random() * 180,
      delay: opening ? 115 + Math.random() * 90 : 0,
      fill: 'both',
    });
    anim.onfinish = anim.oncancel = () => particle.remove();
  }
}

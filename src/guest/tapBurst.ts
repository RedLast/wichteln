const colors = ['#efbe68', 'var(--accent)', '#fff2bf', '#4ab583'];

/** Little flecks of tissue paper. Sample the flight once and let the browser
 * composite it. Emission depends on drag distance rather than frame rate. */
export function scatter(layer: HTMLElement, source: 'tap' | 'lid' | 'open', progress: number) {
  if (!layer.animate) return;
  const opening = source === 'open';
  const count = opening ? 21 : source === 'tap' ? 4 : 1;
  while (layer.childElementCount + count > 36) layer.firstElementChild!.remove();
  const scale = layer.clientWidth / 480;
  for (let i = 0; i < count; i++) {
    const paper = document.createElement('i');
    const angle = Math.PI * (1.12 + ((i + Math.random()) / count) * .76);
    const reach = opening ? 175 + Math.random() * 74 : 34 + Math.random() * 28 + progress * 35;
    const dx = Math.cos(angle) * reach * scale;
    const dy = Math.sin(angle) * reach * scale;
    const turn = (Math.random() - .5) * 700;
    const fall = opening ? 225 + Math.random() * 90 : reach * .8;
    paper.className = opening && i % 3 === 0 ? 'tissue' : 'mote';
    paper.style.background = colors[i % 4];
    paper.style.left = 50 + (source === 'lid' ? Math.random() * 26 - 13 : 0) + '%';
    paper.style.top = (source === 'tap' ? 43 : 50) - progress * 5 + '%';
    layer.append(paper);
    const frames = Array.from({ length: 14 }, (_, j) => {
      const t = j / 13;
      const x = dx * (2 * t - t * t);
      const y = dy * 1.85 * t + fall * scale * t * t;
      return {
        opacity: Math.min(.95, t * 9, (1 - t) * 3),
        transform: `translate(${x}px,${y}px) rotate(${turn * t}deg) scaleX(${Math.cos(10*t)}) scale(${1.13 - t * .46})`,
      };
    });
    const anim = paper.animate(frames, {
      duration: (opening ? 1030 : 490) + Math.random() * 180,
      delay: opening ? 90 + Math.random() * 80 : 0,
      fill: 'both',
    });
    anim.onfinish = anim.oncancel = () => paper.remove();
  }
}

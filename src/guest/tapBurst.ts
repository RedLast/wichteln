import { TAP_UNLOCK_COUNT } from '../utils/unboxSlider';

const colors = ['var(--gold)', 'var(--ill-primary)', 'var(--ribbon)', 'var(--ill-star)'];

export function spawnTapParticles(layer: HTMLElement, taps: number) {
  const count = taps === TAP_UNLOCK_COUNT ? 16 : 4 + Math.floor((taps - 1) * 0.75);
  while (layer.childElementCount + count > 48) layer.firstElementChild!.remove();
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('i');
    const angle = Math.PI * (1.12 + ((i + Math.random()) / count) * 0.76);
    const distance = 25 + Math.random() * 36 + taps * 3;
    particle.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
    particle.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
    particle.style.backgroundColor = colors[(i + taps) % colors.length];
    particle.onanimationend = particle.onanimationcancel = () => particle.remove();
    layer.append(particle);
  }
}

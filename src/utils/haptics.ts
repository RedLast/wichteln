// A successful request only means the browser accepted it. Hardware and system
// preferences decide whether the guest actually feels the pulse.
export function triggerHaptic(pattern: number | number[]): boolean {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return false;
  if (navigator.userActivation?.hasBeenActive === false || document.hidden) return false;
  try {
    return navigator.vibrate(pattern);
  } catch {
    return false;
  }
}

// Safari only gives native switches tactile feedback for trusted interactions.
// Keep the original accessible controls and use a real touch target on WebKit.
// No scripted clicks, no timers simulating a sequence, no dependence on the
// switch's checked state to decide whether to reveal a ticket.
export function addTouchSwitch(host: HTMLElement): HTMLInputElement | null {
  if (typeof navigator.vibrate === 'function' || !navigator.maxTouchPoints) return null;
  const control = document.createElement('input');
  if (!('switch' in control)) return null;
  control.type = 'checkbox';
  control.setAttribute('switch', '');
  control.setAttribute('aria-hidden', 'true');
  control.tabIndex = -1;
  control.className = 'touch-switch';
  host.append(control);
  return control;
}

let iosSwitchLabel: HTMLLabelElement | null = null;

function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    'ontouchstart' in window ||
    (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0) ||
    Boolean(window.matchMedia?.('(pointer: coarse)').matches)
  );
}

/**
 * iOS 17.4+ Safari does not implement navigator.vibrate(), but clicking a hidden
 * <input type="checkbox" switch> inside a <label> during a user gesture invokes
 * the native Taptic Engine for crisp tactile ticks.
 */
function triggerIosSwitchTaptic(): void {
  if (typeof document === 'undefined' || !document.body || !isTouchDevice()) return;
  try {
    if (!iosSwitchLabel) {
      const label = document.createElement('label');
      label.setAttribute('aria-hidden', 'true');
      label.style.position = 'fixed';
      label.style.width = '1px';
      label.style.height = '1px';
      label.style.opacity = '0';
      label.style.pointerEvents = 'none';
      label.style.overflow = 'hidden';
      label.style.left = '-9999px';

      const input = document.createElement('input');
      input.type = 'checkbox';
      input.setAttribute('switch', '');
      input.tabIndex = -1;
      input.setAttribute('aria-hidden', 'true');

      label.appendChild(input);
      document.body.appendChild(label);
      iosSwitchLabel = label;
    }
    iosSwitchLabel.click();
  } catch {
    // Ignore unsupported environments
  }
}

export function triggerHaptic(pattern: number | number[]): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
      return;
    } catch {
      // Fall through to iOS switch fallback
    }
  }
  triggerIosSwitchTaptic();
}

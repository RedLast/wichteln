const IOS_HAPTIC_SWITCH_ID = 'wichtel-ios-haptic-switch';

let iosSwitchLabel: HTMLLabelElement | null = null;
let iosPatternTimers: number[] = [];

function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    'ontouchstart' in window ||
    (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0) ||
    Boolean(window.matchMedia?.('(pointer: coarse)').matches)
  );
}

function ensureIosSwitchLabel(): HTMLLabelElement | null {
  if (typeof document === 'undefined' || !document.body) return null;
  if (iosSwitchLabel && document.body.contains(iosSwitchLabel)) {
    return iosSwitchLabel;
  }

  let input = document.getElementById(IOS_HAPTIC_SWITCH_ID) as HTMLInputElement | null;
  if (!input) {
    input = document.createElement('input');
    input.id = IOS_HAPTIC_SWITCH_ID;
    input.type = 'checkbox';
    input.setAttribute('switch', '');
    input.tabIndex = -1;
    input.setAttribute('aria-hidden', 'true');
    // Keep rendered inside the viewport (not display:none and not off-screen) so WebKit
    // fires the native Taptic Engine when its associated <label for="..."> is clicked.
    input.style.cssText =
      'position:fixed;top:0;left:0;margin:0;opacity:0.0001;pointer-events:none;z-index:-1;';
    document.body.appendChild(input);
  }

  const label = document.createElement('label');
  label.htmlFor = IOS_HAPTIC_SWITCH_ID;
  label.setAttribute('aria-hidden', 'true');
  label.style.cssText =
    'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0.0001;pointer-events:none;z-index:-1;';
  document.body.appendChild(label);
  iosSwitchLabel = label;
  return label;
}

/**
 * iOS 17.4+ Safari does not implement navigator.vibrate(), but clicking a <label for="...">
 * linked to an in-viewport <input type="checkbox" switch> invokes the native Taptic Engine.
 */
function triggerIosSwitchTaptic(pattern: number | number[]): void {
  if (!isTouchDevice()) return;
  const label = ensureIosSwitchLabel();
  if (!label) return;

  iosPatternTimers.forEach((id) => window.clearTimeout(id));
  iosPatternTimers = [];

  try {
    label.click();
    if (Array.isArray(pattern) && pattern.length >= 3) {
      let elapsed = 0;
      for (let i = 0; i + 2 < pattern.length; i += 2) {
        elapsed += Math.max(45, (pattern[i] ?? 20) + (pattern[i + 1] ?? 25));
        const timerId = window.setTimeout(() => {
          try {
            label.click();
          } catch {
            // Ignore
          }
        }, elapsed);
        iosPatternTimers.push(timerId);
      }
    }
  } catch {
    // Ignore unsupported environments
  }
}

export function triggerHaptic(pattern: number | number[]): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      const ok = navigator.vibrate(pattern);
      if (ok !== false) return;
    } catch {
      // Fall through to iOS switch fallback
    }
  }
  triggerIosSwitchTaptic(pattern);
}

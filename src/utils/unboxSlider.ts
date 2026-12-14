export type UnboxStage = 0 | 1 | 2 | 3;

export interface UnboxMotionState {
  progress: number;
  stage: UnboxStage;
  label: string;
  /** Peak horizontal/rotational shake factor (0..1) */
  shakeIntensity: number;
  /** Vertical lid peek in SVG units (0..-16) */
  lidPeekY: number;
  /** Lid tilt in degrees (0..-7.5) */
  lidTiltDeg: number;
  /** Opacity of the burst stars peeking out near the finish line (0..0.85) */
  starPeekOpacity: number;
  /** Whether the slider has reached the unlock finish line */
  isFinishReached: boolean;
}

export const UNBOX_FINISH_THRESHOLD = 0.92;
export const UNBOX_HAPTIC_DETENTS = 12;

export interface SliderHapticDetent {
  detent: number;
  pulseMs: number;
}

export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function getUnboxStage(progress: number): UnboxStage {
  const p = clampProgress(progress);
  if (p < 0.08) return 0;
  if (p < 0.42) return 1;
  if (p < 0.78) return 2;
  return 3;
}

export function getSliderHapticDetent(progress: number): SliderHapticDetent {
  const p = clampProgress(progress);
  if (p < 0.05) return { detent: 0, pulseMs: 0 };
  const norm = Math.min(1, (p - 0.05) / (UNBOX_FINISH_THRESHOLD - 0.05));
  const detent = Math.max(
    1,
    Math.min(UNBOX_HAPTIC_DETENTS, Math.ceil(norm * UNBOX_HAPTIC_DETENTS))
  );
  const ratio = (detent - 1) / (UNBOX_HAPTIC_DETENTS - 1);
  // Escalates smoothly from a crisp 18ms tap to a strong 46ms pulse near the finish line
  // (durations under ~15ms are below the spin-up threshold of many Android vibration motors)
  const pulseMs = Math.round(18 + Math.pow(ratio, 1.35) * 28);
  return { detent, pulseMs };
}

export function computeUnboxMotion(progress: number): UnboxMotionState {
  const p = clampProgress(progress);
  const stage = getUnboxStage(p);

  // Non-linear ramp so early movement feels gentle and near-finish feels intensely excited
  const activeP = p <= 0.05 ? 0 : (p - 0.05) / 0.95;
  const shakeIntensity = Math.pow(activeP, 1.55);

  const lidPeekY = activeP === 0 ? 0 : -(activeP * 15.5);
  const lidTiltDeg = activeP === 0 ? 0 : -(activeP * 7.2);
  const starPeekOpacity = p < 0.52 ? 0 : Math.min(0.85, ((p - 0.52) / 0.42) * 0.85);

  const label = 'Schieben zum Öffnen';

  return {
    progress: p,
    stage,
    label,
    shakeIntensity,
    lidPeekY,
    lidTiltDeg,
    starPeekOpacity,
    isFinishReached: p >= UNBOX_FINISH_THRESHOLD,
  };
}

export const TAP_UNLOCK_COUNT = 10;

export function getTapProgress(taps: number): number {
  return clampProgress(Math.trunc(taps) / TAP_UNLOCK_COUNT);
}

export function getTapHapticPulse(taps: number): number {
  return Math.round(18 + 30 * clampProgress((taps - 1) / (TAP_UNLOCK_COUNT - 2)));
}

// Relative travel prevents a press on the destination from revealing the ticket.
// Tap progress is a lower bound, even after changing direction.
export function dragProgress(start: number, distance: number, travel: number, baseline: number) {
  return Math.max(baseline, clampProgress(start + distance / Math.max(1, travel)));
}

export type UnboxStage = 0 | 1 | 2 | 3;

export interface UnboxMotionState {
  progress: number;
  stage: UnboxStage;
  endCap: number;
  label: string;
  /** Peak horizontal/rotational shake factor (0..1) */
  shakeIntensity: number;
  /** Vertical lid peek in SVG units (0..-26) */
  lidPeekY: number;
  /** Lid tilt in degrees (0..-7.5) */
  lidTiltDeg: number;
  /** Opacity of the burst stars peeking out near the finish line (0..0.85) */
  starPeekOpacity: number;
  /** Whether the slider has reached the unlock finish line */
  isFinishReached: boolean;
}

export const UNBOX_FINISH_THRESHOLD = 0.92;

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

export function computeUnboxMotion(progress: number): UnboxMotionState {
  const p = clampProgress(progress);
  const stage = getUnboxStage(p);

  // Non-linear ramp so early movement feels gentle and near-finish feels intensely excited
  const activeP = p <= 0.05 ? 0 : (p - 0.05) / 0.95;
  const shakeIntensity = Math.pow(activeP, 1.55);

  const lidPeekY = activeP === 0 ? 0 : -(activeP * 25.5);
  const lidTiltDeg = activeP === 0 ? 0 : -(activeP * 7.2);
  const starPeekOpacity = p < 0.52 ? 0 : Math.min(0.85, ((p - 0.52) / 0.42) * 0.85);

  const lastTap = getTapProgress(TAP_UNLOCK_COUNT - 1);
  const endCap = clampProgress((p - lastTap) / (UNBOX_FINISH_THRESHOLD - lastTap));
  const label = 'Schieben zum Öffnen';

  return {
    progress: p,
    stage,
    endCap,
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

// Relative travel prevents a press on the destination from revealing the ticket.
// Tap progress is a lower bound, even after changing direction.
export function dragProgress(start: number, distance: number, travel: number, baseline: number) {
  return Math.max(baseline, clampProgress(start + distance / Math.max(1, travel)));
}

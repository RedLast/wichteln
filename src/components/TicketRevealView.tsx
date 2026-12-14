import { useCallback, useEffect, useRef, useState } from 'react';
import { decodeTicket, encodeTicket } from '../utils/ticketCodec';
import { triggerHaptic } from '../utils/haptics';
import {
  clampProgress,
  computeUnboxMotion,
  getSliderHapticDetent,
  UNBOX_FINISH_THRESHOLD,
} from '../utils/unboxSlider';
import { DamenSceneSvg, HerrenSceneSvg, OrnamentDividerSvg, ZoneSparks } from './ChristmasArt';

interface TicketRevealViewProps {
  token: string | null;
  isGuestMode: boolean;
  onSelectPreviewToken?: (token: string) => void;
  onBackToGenerator?: () => void;
}

type RevealPhase = 'closed' | 'opening' | 'rolling' | 'revealed';

const THUMB_SIZE = 46;
const TRACK_INSET = 3;
const HAPTIC_MIN_INTERVAL_MS = 42;
const ROLL_HAPTIC_PULSES = [18, 22, 26, 32];

function resetSceneTransforms(root: HTMLElement | null) {
  if (!root) return;
  const selectors = [
    '.scene-gift',
    '.gift-lid',
    '.gift-tag-swing',
    '.gift-rays',
    '.burst-stars',
    '.scene-deco-left',
    '.scene-deco-right',
    '.scene-bauble-left',
    '.scene-bauble-right',
    '.scene-flake-left',
    '.scene-flake-right',
    '.scene-stars-top',
  ];
  selectors.forEach((sel) => {
    const el = root.querySelector<SVGElement>(sel);
    if (el) {
      el.style.transform = '';
      el.style.opacity = '';
    }
  });
}

export function TicketRevealView({
  token,
  isGuestMode,
  onSelectPreviewToken,
  onBackToGenerator,
}: TicketRevealViewProps) {
  const ticket = decodeTicket(token);
  const isHerren = ticket?.group === 'herren';

  const [phase, setPhase] = useState<RevealPhase>('closed');
  const [displayNum, setDisplayNum] = useState<number>(ticket?.num ?? 1);
  const [rollStep, setRollStep] = useState(0);
  const [liveMessage, setLiveMessage] = useState('');
  const [dragProgress, setDragProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const openTimerRef = useRef<number | null>(null);
  const rollTimerRef = useRef<number | null>(null);
  const nudgeTimerRef = useRef<number | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const sceneWrapRef = useRef<HTMLDivElement | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const dragProgressRef = useRef(0);
  const lastDetentRef = useRef(0);
  const lastHapticAtRef = useRef(0);
  const wasInFinishZoneRef = useRef(false);
  const pendingUnlockHapticRef = useRef(false);

  dragProgressRef.current = dragProgress;

  // Sync variant attribute on <html> and document title
  useEffect(() => {
    const prevVariant = document.documentElement.dataset.variant;
    if (ticket) {
      document.documentElement.dataset.variant = ticket.group;
      document.title = `Wichtel-Los (${ticket.label}) · Weihnachtsfeier`;
    } else {
      delete document.documentElement.dataset.variant;
      document.title = 'Weihnachtsfeier · Wichtel-Los';
    }
    return () => {
      if (prevVariant) {
        document.documentElement.dataset.variant = prevVariant;
      } else {
        delete document.documentElement.dataset.variant;
      }
    };
  }, [ticket]);

  // Reset reveal state whenever the token changes
  useEffect(() => {
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    if (rollTimerRef.current) window.clearTimeout(rollTimerRef.current);
    if (nudgeTimerRef.current) window.clearTimeout(nudgeTimerRef.current);
    setPhase('closed');
    setDragProgress(0);
    setIsDragging(false);
    lastDetentRef.current = 0;
    wasInFinishZoneRef.current = false;
    setDisplayNum(ticket?.num ?? 1);
    setLiveMessage('');
    resetSceneTransforms(sceneWrapRef.current);
  }, [token, ticket?.num]);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
      if (rollTimerRef.current) window.clearTimeout(rollTimerRef.current);
      if (nudgeTimerRef.current) window.clearTimeout(nudgeTimerRef.current);
    };
  }, []);

  const handleOpen = useCallback(() => {
    if (!ticket || phase !== 'closed') return;
    if (nudgeTimerRef.current) window.clearTimeout(nudgeTimerRef.current);
    activePointerIdRef.current = null;
    setIsDragging(false);
    setDragProgress(1);
    resetSceneTransforms(sceneWrapRef.current);
    const vibrated = triggerHaptic([40, 35, 65]);
    pendingUnlockHapticRef.current = !vibrated;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDisplayNum(ticket.num);
      setPhase('revealed');
      setLiveMessage(`Deine Losnummer ist ${ticket.num} für ${ticket.label}.`);
      return;
    }

    setPhase('opening');
    openTimerRef.current = window.setTimeout(() => {
      const delays = [85, 90, 95, 105, 115, 130, 150, 175, 210, 260];
      const maxRoll = Math.max(25, ticket.num + 12);
      let stepIdx = 0;

      const pickFake = (step: number) => {
        let fake = ((ticket.num + step * 7) % maxRoll) + 1;
        if (fake === ticket.num) fake = (fake % maxRoll) + 1;
        return fake;
      };

      setDisplayNum(pickFake(1));
      setRollStep(1);
      setPhase('rolling');

      const nextStep = () => {
        stepIdx += 1;
        if (stepIdx < delays.length) {
          setDisplayNum(pickFake(stepIdx + 1));
          setRollStep(stepIdx + 1);
          if (stepIdx >= delays.length - 4) {
            const pulse = ROLL_HAPTIC_PULSES[stepIdx - (delays.length - 4)] ?? 22;
            triggerHaptic(pulse);
          }
          rollTimerRef.current = window.setTimeout(nextStep, delays[stepIdx]);
        } else {
          setDisplayNum(ticket.num);
          setPhase('revealed');
          triggerHaptic([35, 35, 85]);
          setLiveMessage(`Deine Losnummer ist ${ticket.num} für ${ticket.label}.`);
        }
      };

      rollTimerRef.current = window.setTimeout(nextStep, delays[0]);
    }, 540);
  }, [phase, ticket]);

  const handleClose = () => {
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    if (rollTimerRef.current) window.clearTimeout(rollTimerRef.current);
    if (nudgeTimerRef.current) window.clearTimeout(nudgeTimerRef.current);
    setPhase('closed');
    setDragProgress(0);
    setIsDragging(false);
    lastDetentRef.current = 0;
    wasInFinishZoneRef.current = false;
    if (ticket) setDisplayNum(ticket.num);
    resetSceneTransforms(sceneWrapRef.current);
    setLiveMessage('Los wieder verdeckt.');
  };

  // Smooth 60fps multi-layer shake loop while dragging (runs ONLY when progress > 0.05 & closed)
  const isShakingActive = phase === 'closed' && dragProgress > 0.05;

  useEffect(() => {
    const root = sceneWrapRef.current;
    if (!root || !isShakingActive) {
      resetSceneTransforms(root);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const giftEl = root.querySelector<SVGElement>('.scene-gift');
    const lidEl = root.querySelector<SVGElement>('.gift-lid');
    const tagEl = root.querySelector<SVGElement>('.gift-tag-swing');
    const raysEl = root.querySelector<SVGElement>('.gift-rays');
    const starsBurstEl = root.querySelector<SVGElement>('.burst-stars');
    const decoLeftEl = root.querySelector<SVGElement>('.scene-deco-left');
    const decoRightEl = root.querySelector<SVGElement>('.scene-deco-right');
    const baubleLeftEl = root.querySelector<SVGElement>('.scene-bauble-left');
    const baubleRightEl = root.querySelector<SVGElement>('.scene-bauble-right');
    const flakeLeftEl = root.querySelector<SVGElement>('.scene-flake-left');
    const flakeRightEl = root.querySelector<SVGElement>('.scene-flake-right');
    const skyStarsEl = root.querySelector<SVGElement>('.scene-stars-top');

    let rafId = 0;
    let phaseAngle = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const m = computeUnboxMotion(dragProgressRef.current);
      const amp = m.shakeIntensity;
      // Angular speed ramps smoothly from calm tremor (~16 rad/s) to excited rattle (~56 rad/s)
      const omega = 16 + m.progress * 40;
      phaseAngle += dt * omega;

      const s1 = Math.sin(phaseAngle);
      const c1 = Math.cos(phaseAngle * 1.19);
      const s2 = Math.sin(phaseAngle * 0.87 + 1.3);
      const s3 = Math.sin(phaseAngle * 1.31 + 2.4);

      if (giftEl) {
        const gx = s1 * (5.2 * amp);
        const gy = -Math.abs(c1) * (2.6 * amp);
        const gr = c1 * (4.6 * amp);
        const squash = 0.055 * amp + Math.max(0, -s1) * 0.024 * amp;
        const sx = 1 + squash;
        const sy = 1 - squash * 0.9;
        giftEl.style.transform = `translate(${gx.toFixed(2)}px, ${gy.toFixed(2)}px) rotate(${gr.toFixed(2)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      }
      if (lidEl) {
        const ly = m.lidPeekY - Math.abs(s3) * (3.6 * amp);
        const lr = m.lidTiltDeg + s3 * (4.8 * amp);
        lidEl.style.transform = `translateY(${ly.toFixed(2)}px) rotate(${lr.toFixed(2)}deg)`;
      }
      if (tagEl) {
        const tr = s3 * (22 * amp) + m.progress * 6;
        tagEl.style.transform = `rotate(${tr.toFixed(2)}deg)`;
      }
      if (raysEl) {
        const rayP = m.progress < 0.24 ? 0 : Math.min(1, (m.progress - 0.24) / 0.66);
        const rayScale = 0.35 + rayP * 0.75 + Math.abs(s1) * 0.06 * amp;
        raysEl.style.opacity = (rayP * 0.92).toFixed(3);
        raysEl.style.transform = `scale(${rayScale.toFixed(3)})`;
      }
      if (starsBurstEl) {
        const sc = 0.72 + m.starPeekOpacity * 0.4;
        starsBurstEl.style.opacity = m.starPeekOpacity.toFixed(3);
        starsBurstEl.style.transform = `translateY(${(-m.starPeekOpacity * 10).toFixed(2)}px) scale(${sc.toFixed(3)})`;
      }
      if (decoLeftEl) {
        const lx = s2 * (2.5 * amp);
        const lr = s2 * (5.6 * amp);
        decoLeftEl.style.transform = `translate(${lx.toFixed(2)}px, ${(-Math.abs(s2) * 1.5 * amp).toFixed(2)}px) rotate(${lr.toFixed(2)}deg)`;
      }
      if (decoRightEl) {
        const rx = -s2 * (2.6 * amp);
        const rr = -s3 * (6.0 * amp);
        decoRightEl.style.transform = `translate(${rx.toFixed(2)}px, ${(-Math.abs(s3) * 1.6 * amp).toFixed(2)}px) rotate(${rr.toFixed(2)}deg)`;
      }
      if (baubleLeftEl) {
        const blr = s2 * (14 * amp);
        baubleLeftEl.style.transform = `rotate(${blr.toFixed(2)}deg)`;
      }
      if (baubleRightEl) {
        const brr = -s3 * (16 * amp);
        baubleRightEl.style.transform = `rotate(${brr.toFixed(2)}deg)`;
      }
      if (flakeLeftEl) {
        const flx = c1 * (2.8 * amp);
        const fly = s2 * (2.2 * amp);
        const flr = s1 * (14 * amp);
        flakeLeftEl.style.transform = `translate(${flx.toFixed(2)}px, ${fly.toFixed(2)}px) rotate(${flr.toFixed(2)}deg)`;
      }
      if (flakeRightEl) {
        const frx = -s3 * (3.0 * amp);
        const fry = c1 * (2.4 * amp);
        const frr = -c1 * (15 * amp);
        flakeRightEl.style.transform = `translate(${frx.toFixed(2)}px, ${fry.toFixed(2)}px) rotate(${frr.toFixed(2)}deg)`;
      }
      if (skyStarsEl) {
        const sy = Math.sin(phaseAngle * 1.45) * (2.4 * amp);
        const sx = Math.cos(phaseAngle * 1.12) * (1.8 * amp);
        const ssc = 1 + amp * 0.14;
        skyStarsEl.style.transform = `translate(${sx.toFixed(2)}px, ${sy.toFixed(2)}px) scale(${ssc.toFixed(3)})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      resetSceneTransforms(root);
    };
  }, [isShakingActive]);

  const fireDetentHapticIfNeeded = (nextProgress: number) => {
    const { detent, pulseMs } = getSliderHapticDetent(nextProgress);
    if (detent !== lastDetentRef.current) {
      const movingForward = detent > lastDetentRef.current;
      lastDetentRef.current = detent;
      const now = performance.now();
      if (detent > 0 && now - lastHapticAtRef.current >= HAPTIC_MIN_INTERVAL_MS) {
        lastHapticAtRef.current = now;
        const duration = movingForward ? pulseMs : Math.max(14, Math.round(pulseMs * 0.65));
        triggerHaptic(duration);
      }
    }
  };

  const applyInteractiveProgress = (next: number) => {
    const inFinishZone = next >= UNBOX_FINISH_THRESHOLD;
    if (inFinishZone && !wasInFinishZoneRef.current) {
      wasInFinishZoneRef.current = true;
      lastDetentRef.current = getSliderHapticDetent(next).detent;
      lastHapticAtRef.current = performance.now();
      triggerHaptic([26, 26, 36]);
    } else {
      if (!inFinishZone) {
        wasInFinishZoneRef.current = false;
      }
      fireDetentHapticIfNeeded(next);
    }
    setDragProgress(next);
  };

  const updateProgressFromClientX = (clientX: number) => {
    const track = trackRef.current;
    if (!track || phase !== 'closed') return;
    const rect = track.getBoundingClientRect();
    const maxTravel = Math.max(1, rect.width - THUMB_SIZE - TRACK_INSET * 2);
    const raw = (clientX - rect.left - TRACK_INSET - THUMB_SIZE / 2) / maxTravel;
    const next = clampProgress(raw);
    applyInteractiveProgress(next);
  };

  const handleSliderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== 'closed') return;
    if (nudgeTimerRef.current) window.clearTimeout(nudgeTimerRef.current);
    activePointerIdRef.current = e.pointerId;
    wasInFinishZoneRef.current = false;
    setIsDragging(true);
    lastHapticAtRef.current = performance.now();
    triggerHaptic(22);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer events without capture
    }
    updateProgressFromClientX(e.clientX);
  };

  const handleSliderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || activePointerIdRef.current !== e.pointerId || phase !== 'closed') return;
    updateProgressFromClientX(e.clientX);
  };

  const handleSliderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    activePointerIdRef.current = null;
    setIsDragging(false);
    if (phase === 'closed') {
      if (dragProgressRef.current >= UNBOX_FINISH_THRESHOLD) {
        wasInFinishZoneRef.current = false;
        handleOpen();
      } else {
        if (dragProgressRef.current > 0.08) {
          triggerHaptic(18);
        }
        lastDetentRef.current = 0;
        wasInFinishZoneRef.current = false;
        setDragProgress(0);
      }
    }
  };

  const handleSliderPointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    activePointerIdRef.current = null;
    setIsDragging(false);
    if (phase === 'closed') {
      lastDetentRef.current = 0;
      wasInFinishZoneRef.current = false;
      setDragProgress(0);
    }
  };

  const handleSliderTouchEnd = () => {
    if (pendingUnlockHapticRef.current) {
      pendingUnlockHapticRef.current = false;
      triggerHaptic([40, 35, 65]);
    }
  };

  const handleSliderKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (phase !== 'closed') return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
      return;
    }
    if (e.key === 'End') {
      e.preventDefault();
      applyInteractiveProgress(1);
      return;
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = clampProgress(dragProgress + 0.16);
      applyInteractiveProgress(next);
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = clampProgress(dragProgress - 0.16);
      applyInteractiveProgress(next);
    } else if (e.key === 'Home') {
      e.preventDefault();
      lastDetentRef.current = 0;
      wasInFinishZoneRef.current = false;
      setDragProgress(0);
    }
  };

  const handleGiftTapNudge = () => {
    if (phase !== 'closed' || isDragging) return;
    if (nudgeTimerRef.current) window.clearTimeout(nudgeTimerRef.current);
    triggerHaptic(24);
    setDragProgress(0.26);
    nudgeTimerRef.current = window.setTimeout(() => {
      if (activePointerIdRef.current === null) {
        setDragProgress(0);
      }
    }, 340);
  };

  const motion = computeUnboxMotion(dragProgress);
  const bandHighlightText = ticket
    ? `» ${ticket.label.toUpperCase()} · WICHTELN`
    : '» WEIHNACHTSFEIER';

  const isRevealedOrRolling = phase === 'rolling' || phase === 'revealed';
  const trackWidth = trackRef.current?.clientWidth ?? 300;
  const maxTravelPx = Math.max(1, trackWidth - THUMB_SIZE - TRACK_INSET * 2);
  const thumbX = dragProgress * maxTravelPx;
  const fillWidthPx = dragProgress <= 0 ? 0 : TRACK_INSET + thumbX + THUMB_SIZE / 2;

  return (
    <div className="flex-1 flex flex-col bg-[var(--page-bg)]">
      {/* Official Schaeffler CD Pattern Band + Green Marker (50% overlap at bottom edge) */}
      <div className="relative bg-[var(--band-bg)]" aria-hidden="true">
        <div className="overflow-hidden py-[14px] pb-[18px] select-none flex flex-col gap-0.5">
          <div className="cd-pattern-row flex justify-center -translate-x-[3%]">
            <span>WEIHNACHTEN » WICHTELN » ADVENTSZEIT » WEIHNACHTEN » WICHTELN »</span>
          </div>
          <div className="cd-pattern-row flex justify-center">
            <span>
              WICHTELN » <span className="cd-pattern-highlight">{bandHighlightText}</span> » WICHTELN »
            </span>
          </div>
          <div className="cd-pattern-row flex justify-center translate-x-[3%]">
            <span>ADVENTSZEIT » WEIHNACHTEN » WICHTELN » ADVENTSZEIT » WEIHNACHTEN »</span>
          </div>
        </div>
        <div className="max-w-[640px] mx-auto px-5 relative h-0">
          <div className="absolute left-5 -top-[7px] w-[126px] h-[14px] bg-[var(--slider-fill)]" />
        </div>
      </div>

      {/* Local Orga preview toolbar — never shown when guest scans ?l=xxxx */}
      {!isGuestMode && onSelectPreviewToken && (
        <div className="max-w-[500px] w-full mx-auto px-5 pt-7">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--hairline)]">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectPreviewToken(encodeTicket(0, 7))}
                className={`min-h-[36px] px-3 text-xs rounded-[4px] border cursor-pointer whitespace-nowrap transition-colors ${
                  ticket?.group === 'damen'
                    ? 'bg-[var(--green)] text-white border-[var(--green)] font-bold'
                    : 'bg-[var(--surface)] text-[var(--text)] border-[var(--card-line)] font-normal'
                }`}
              >
                Damen-Los testen
              </button>
              <button
                type="button"
                onClick={() => onSelectPreviewToken(encodeTicket(1, 14))}
                className={`min-h-[36px] px-3 text-xs rounded-[4px] border cursor-pointer whitespace-nowrap transition-colors ${
                  ticket?.group === 'herren'
                    ? 'bg-[var(--green)] text-white border-[var(--green)] font-bold'
                    : 'bg-[var(--surface)] text-[var(--text)] border-[var(--card-line)] font-normal'
                }`}
              >
                Herren-Los testen
              </button>
              <button
                type="button"
                onClick={() => onSelectPreviewToken('zzzz')}
                className={`min-h-[36px] px-3 text-xs rounded-[4px] border cursor-pointer whitespace-nowrap transition-colors ${
                  !ticket
                    ? 'bg-[var(--green)] text-white border-[var(--green)] font-bold'
                    : 'bg-[var(--surface)] text-[var(--text)] border-[var(--card-line)] font-normal'
                }`}
              >
                Ungültiger Code
              </button>
            </div>
            {onBackToGenerator && (
              <button
                type="button"
                onClick={onBackToGenerator}
                className="min-h-[36px] px-3 text-xs text-[var(--text-muted)] hover:text-[var(--text)] underline cursor-pointer whitespace-nowrap"
              >
                Zum Druckbogen
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Mobile Ticket Content */}
      <main id="inhalt" className="flex-1 w-full max-w-[500px] mx-auto px-5 pt-8 pb-11">
        <div className="text-[12px] tracking-[0.12em] uppercase text-[var(--text-muted)] mb-2">
          <strong className="text-[var(--accent-text)] font-bold mr-1.5">2026</strong>
          WEIHNACHTSFEIER · {ticket ? ticket.label.toUpperCase() : 'WICHTELN'}
        </div>

        <h1 className="text-[clamp(28px,6.8vw,34px)] font-normal leading-[1.2] text-[var(--text)] mb-5">
          Dein Wichtel-Los
        </h1>

        <div className="sr-only" aria-live="polite">
          {liveMessage}
        </div>

        <section
          className="bg-[var(--surface)] border border-[var(--card-line)] rounded-[8px] relative overflow-hidden"
          data-testid="ticket-card"
          data-state={ticket ? phase : 'invalid'}
        >
          {/* 3px Variant Top Accent Bar unifying Generator & Reveal */}
          <div className="h-[3px] w-full bg-[var(--accent-text)]" aria-hidden="true" />

          <div className="px-5 py-6">
            {!ticket ? (
              <div className="text-left">
                <div className="text-[12px] font-bold tracking-[0.12em] uppercase text-[var(--error-text)] mb-2">
                  Hinweis
                </div>
                <p className="text-[15px] text-[var(--text)]">
                  Scanne dein Wichtel-Los mit der Smartphone-Kamera, um deine Losnummer zu öffnen.
                </p>
              </div>
            ) : !isRevealedOrRolling ? (
              <div>
                <div
                  ref={sceneWrapRef}
                  className={`flex justify-center mb-5 ${
                    phase === 'opening' ? 'is-opening' : isShakingActive ? 'is-shaking' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={handleGiftTapNudge}
                    disabled={phase === 'opening'}
                    aria-label="Geschenk antippen"
                    className="gift-btn bg-transparent border-0 p-0 cursor-pointer w-full max-w-[320px] block rounded-[4px]"
                  >
                    {isHerren ? <HerrenSceneSvg /> : <DamenSceneSvg />}
                  </button>
                </div>

                {/* Tactile Drag-to-Unbox Slider */}
                <div
                  ref={trackRef}
                  role="slider"
                  tabIndex={0}
                  data-testid="unbox-slider"
                  data-stage={motion.stage}
                  data-ready={motion.isFinishReached ? 'true' : 'false'}
                  aria-label="Geschenk aufziehen"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(dragProgress * 100)}
                  aria-valuetext={motion.label}
                  onPointerDown={handleSliderPointerDown}
                  onPointerMove={handleSliderPointerMove}
                  onPointerUp={handleSliderPointerUp}
                  onPointerCancel={handleSliderPointerCancel}
                  onTouchEnd={handleSliderTouchEnd}
                  onKeyDown={handleSliderKeyDown}
                  className="unbox-track"
                >
                  {/* Champagne Gold finish line marker */}
                  <div className="unbox-finish" aria-hidden="true">
                    <span className="unbox-finish-bar" />
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <polygon
                        points="6,1 7.6,4.4 11,6 7.6,7.6 6,11 4.4,7.6 1,6 4.4,4.4"
                        fill="var(--gold)"
                      />
                    </svg>
                  </div>

                  {/* Schaeffler Emerald Progress Fill */}
                  <div
                    className={`unbox-fill ${isDragging ? '' : 'is-spring'}`}
                    style={{ width: `${fillWidthPx}px` }}
                    aria-hidden="true"
                  />

                  {/* Dual-Layer High-Contrast Centered Label */}
                  <span className="unbox-label-base" aria-hidden="true">
                    {motion.label}
                  </span>
                  <span
                    className={`unbox-label-invert ${isDragging ? '' : 'is-spring'}`}
                    style={{ clipPath: `inset(0 calc(100% - ${fillWidthPx}px) 0 0)` }}
                    aria-hidden="true"
                  >
                    {motion.label}
                  </span>

                  {/* Tactile Handle Thumb */}
                  <div
                    className={`unbox-thumb ${isDragging ? '' : 'is-spring'}`}
                    style={{ transform: `translateX(${thumbX}px)` }}
                    aria-hidden="true"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 17 11 12 6 7" />
                      <polyline points="13 17 18 12 13 7" />
                    </svg>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center reveal-focus-in">
                <OrnamentDividerSvg isHerren={isHerren} />
                <div
                  className={`relative bg-[var(--zone-bg)] border border-[var(--zone-border)] rounded-[8px] px-4 pt-6 pb-[26px] mb-5 overflow-hidden ${
                    phase === 'revealed' ? 'spark-go' : ''
                  }`}
                >
                  {/* 4 Flat Champagne Gold Corner Registration Marks */}
                  <span className="zone-corner zone-corner-tl" aria-hidden="true" />
                  <span className="zone-corner zone-corner-tr" aria-hidden="true" />
                  <span className="zone-corner zone-corner-bl" aria-hidden="true" />
                  <span className="zone-corner zone-corner-br" aria-hidden="true" />

                  <ZoneSparks />
                  <div className="text-[12px] font-bold tracking-[0.13em] uppercase text-[var(--accent-text)] mb-2.5">
                    Deine Losnummer · {ticket.label}
                  </div>
                  <div className="overflow-hidden py-1">
                    <div
                      key={phase === 'rolling' ? `roll-${rollStep}` : 'final'}
                      data-testid="big-ticket-number"
                      className={`text-[clamp(84px,24vw,120px)] font-black leading-none tracking-[-0.02em] inline-block tabular-nums ${
                        phase === 'rolling'
                          ? 'text-[var(--text)] number-tick'
                          : 'text-[var(--accent-text)] pop-land'
                      }`}
                    >
                      {displayNum}
                    </div>
                  </div>
                  <div className="mt-3.5 text-[13px] font-bold text-[var(--text)] min-h-[20px]">
                    {phase === 'revealed'
                      ? `Geschenk Nr. ${ticket.num} · ${ticket.label}`
                      : `Losnummer wird gezogen · ${ticket.label}`}
                  </div>
                </div>

                <div
                  className={`transition-opacity duration-200 ${
                    phase === 'revealed' ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex items-center justify-center w-full min-h-[44px] px-5 py-2.5 text-[15px] font-normal rounded-[4px] bg-[var(--surface)] text-[var(--text)] border border-[var(--card-line)] cursor-pointer hover:border-[var(--accent-text)] transition-colors"
                  >
                    Los wieder verdecken
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

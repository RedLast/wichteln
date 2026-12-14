import { useEffect, useRef, useState } from 'react';
import { decodeTicket, encodeTicket } from '../utils/ticketCodec';
import { DamenSceneSvg, HerrenSceneSvg, OrnamentDividerSvg, ZoneSparks } from './ChristmasArt';

interface TicketRevealViewProps {
  token: string | null;
  isGuestMode: boolean;
  onSelectPreviewToken?: (token: string) => void;
  onBackToGenerator?: () => void;
}

type RevealPhase = 'closed' | 'opening' | 'rolling' | 'revealed';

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
  const [liveMessage, setLiveMessage] = useState('');
  const openTimerRef = useRef<number | null>(null);
  const rollTimerRef = useRef<number | null>(null);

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
    if (rollTimerRef.current) window.clearInterval(rollTimerRef.current);
    setPhase('closed');
    setDisplayNum(ticket?.num ?? 1);
    setLiveMessage('');
  }, [token, ticket?.num]);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
      if (rollTimerRef.current) window.clearInterval(rollTimerRef.current);
    };
  }, []);

  const handleOpen = () => {
    if (!ticket || phase !== 'closed') return;
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(25);
      } catch {
        // Ignore unsupported haptics
      }
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDisplayNum(ticket.num);
      setPhase('revealed');
      setLiveMessage(`Deine Losnummer ist ${ticket.num} für ${ticket.label}.`);
      return;
    }

    setPhase('opening');
    openTimerRef.current = window.setTimeout(() => {
      setPhase('rolling');
      const steps = 6;
      let count = 0;
      const maxRoll = Math.max(25, ticket.num + 12);

      rollTimerRef.current = window.setInterval(() => {
        count += 1;
        if (count < steps) {
          let fake = ((ticket.num + count * 7) % maxRoll) + 1;
          if (fake === ticket.num) fake = (fake % maxRoll) + 1;
          setDisplayNum(fake);
        } else {
          if (rollTimerRef.current) window.clearInterval(rollTimerRef.current);
          setDisplayNum(ticket.num);
          setPhase('revealed');
          setLiveMessage(`Deine Losnummer ist ${ticket.num} für ${ticket.label}.`);
        }
      }, 55);
    }, 420);
  };

  const handleClose = () => {
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    if (rollTimerRef.current) window.clearInterval(rollTimerRef.current);
    setPhase('closed');
    if (ticket) setDisplayNum(ticket.num);
    setLiveMessage('Los wieder verdeckt.');
  };

  const bandHighlightText = ticket
    ? `» ${ticket.label.toUpperCase()} · WICHTELN`
    : '» WEIHNACHTSFEIER';

  const isRevealedOrRolling = phase === 'rolling' || phase === 'revealed';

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
          <div className="absolute left-5 -top-[7px] w-[126px] h-[14px] bg-[var(--green)]" />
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

        <h1 className="text-[clamp(28px,6.8vw,34px)] font-normal leading-[1.2] text-[var(--text)] mb-2">
          Dein Wichtel-Los
        </h1>

        <p className="text-[15px] text-[var(--text-muted)] mb-6">
          {!ticket
            ? 'Für diese Seite wurde kein gültiger Loscode übergeben.'
            : isRevealedOrRolling
              ? 'Dein Geschenk für die Weihnachtsfeier steht fest.'
              : 'Tippe auf das Geschenk, um deine Losnummer aufzudecken.'}
        </p>

        <div className="sr-only" aria-live="polite">
          {liveMessage}
        </div>

        <section
          className="bg-[var(--surface)] border border-[var(--card-line)] rounded-[8px] px-5 py-6 relative overflow-hidden"
          data-testid="ticket-card"
          data-state={ticket ? phase : 'invalid'}
        >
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
              <div className={`flex justify-center mb-5 ${phase === 'opening' ? 'is-opening' : ''}`}>
                <button
                  type="button"
                  onClick={handleOpen}
                  disabled={phase === 'opening'}
                  aria-label="Geschenk öffnen"
                  className="bg-transparent border-0 p-0 cursor-pointer w-full max-w-[320px] block rounded-[4px]"
                >
                  {isHerren ? <HerrenSceneSvg /> : <DamenSceneSvg />}
                </button>
              </div>
              <button
                type="button"
                onClick={handleOpen}
                disabled={phase === 'opening'}
                className="inline-flex items-center justify-center w-full min-h-[44px] px-5 py-2.5 text-[15px] font-bold rounded-[4px] bg-[var(--green)] text-white border border-[var(--green)] cursor-pointer hover:opacity-92 disabled:opacity-65 disabled:cursor-wait transition-opacity"
              >
                Geschenk öffnen
              </button>
            </div>
          ) : (
            <div className="text-center reveal-focus-in">
              <OrnamentDividerSvg isHerren={isHerren} />
              <div
                className={`relative bg-[var(--zone-bg)] rounded-[8px] px-4 pt-6 pb-[26px] mb-5 overflow-hidden ${
                  phase === 'revealed' ? 'spark-go' : ''
                }`}
              >
                <ZoneSparks />
                <div className="text-[12px] font-bold tracking-[0.13em] uppercase text-[var(--accent-text)] mb-2.5">
                  Deine Losnummer · {ticket.label}
                </div>
                <div
                  data-testid="big-ticket-number"
                  className={`text-[clamp(84px,24vw,120px)] font-black leading-none text-[var(--accent-text)] tracking-[-0.02em] inline-block tabular-nums ${
                    phase === 'rolling' ? 'opacity-65 blur-[1px]' : 'pop-land'
                  }`}
                >
                  {displayNum}
                </div>
                <div className="mt-3.5 text-[13px] font-bold text-[var(--text)]">
                  Geschenk Nr. {ticket.num} · {ticket.label}
                </div>
              </div>

              <p className="text-[15px] text-[var(--text)] mb-1">
                Frohe Weihnachten und viel Freude beim Wichteln.
              </p>
              <p className="text-[14px] text-[var(--text-muted)] mb-5">
                Suche das Geschenk mit der Nummer {ticket.num} auf dem {ticket.label}-Tisch.
              </p>

              <hr className="border-0 border-t border-[var(--hairline)] my-5" />

              <button
                type="button"
                onClick={handleClose}
                className="inline-flex items-center justify-center w-full min-h-[44px] px-5 py-2.5 text-[15px] font-normal rounded-[4px] bg-[var(--surface)] text-[var(--text)] border border-[var(--card-line)] cursor-pointer hover:border-[var(--green)] transition-colors"
              >
                Los wieder verdecken
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Footer with official Schaeffler Copyright */}
      <footer className="border-t border-[var(--hairline)] px-5 pt-4 pb-6 text-[12px] text-[var(--text-muted)]">
        <div className="max-w-[640px] mx-auto flex flex-wrap justify-between items-baseline gap-x-4 gap-y-2">
          <span>Weihnachtsfeier · Wichteln</span>
          <span className="text-[var(--carbon-80)] text-[11px]">
            Copyright Schaeffler Technologies AG &amp; Co. KG, 2026 – All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}

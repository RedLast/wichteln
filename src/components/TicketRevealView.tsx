import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { decodeTicket, encodeTicket, type TicketGroup } from '../utils/ticketCodec';
import { mountTicket } from '../guest/mountTicket';
import { SCHAEFFLER_LOGO_DATA_URI } from '../utils/schaefflerLogo';
import { DamenSceneSvg, HerrenSceneSvg, OrnamentDividerSvg, ZoneSparks } from './ChristmasArt';

interface TicketRevealViewProps {
  token: string | null;
  isGuestMode: boolean;
  onSelectPreviewToken?: (token: string) => void;
  onBackToGenerator?: () => void;
}

// One reusable sprig, mirrored across the top of the ticket.
function FirBranches() {
  return (
    <svg className="fir-branches" viewBox="0 0 640 164" aria-hidden="true" fill="none">
      <defs>
        <g id="fir-sprig" stroke="currentColor" strokeLinecap="round">
          <path d="M0 0 Q50 -7 104 0" strokeWidth="2" />
          {Array.from({ length: 14 }, (_, i) => {
            const x = i * 6;
            const y = -3.4 * Math.sin(x / 33);
            const length = 22 - i * .8;
            return (
              <path key={i} opacity={i % 3 === 0 ? 1 : .72} strokeWidth="2"
                d={`M${x} ${y}q11 -4 23 -${length} M${x} ${y}q13 6 25 ${length - 1}`} />
            );
          })}
        </g>
        <g id="fir-bough">
          <path d="M-5 -3Q51 49 172 80" stroke="#996f3e" strokeWidth="3" />
          <use href="#fir-sprig" transform="translate(-12 7) rotate(72) scale(1.42)" color="#1c5745" />
          <use href="#fir-sprig" transform="translate(22 16) rotate(45) scale(1.26)" color="#36765c" />
          <use href="#fir-sprig" transform="translate(50 34) rotate(2) scale(1.5)" color="#205344" />
          <use href="#fir-sprig" transform="translate(70 45) rotate(23) scale(1.06)" color="#438565" />
          <use href="#fir-sprig" transform="translate(12 5) rotate(15) scale(1.1)" color="#438565" />
          <g fill="#e1ae61"><circle cx="64" cy="50" r="5"/><circle cx="75" cy="51" r="4"/><circle cx="70" cy="61" r="4"/></g>
          <path d="M134 47v41 M34 104v27" stroke="#c49d60" strokeWidth="1.3"/>
          <path fill="#f3cf86" d="m134 82 3 10 8 3-8 3-3 10-3-10-8-3 8-3z" />
          <circle cx="34" cy="135" r="7" stroke="#dbb578" strokeWidth="2" />
        </g>
      </defs>
      <use href="#fir-bough" />
      <use href="#fir-bough" transform="translate(640 0) scale(-1 1)" />
    </svg>
  );
}

export function GuestShell({ children, preview = false }: { children?: ReactNode; preview?: boolean }) {
  return (
    <div className="guest-page">
      {!preview && (
        <header className="guest-header">
          <div>
            <img src={SCHAEFFLER_LOGO_DATA_URI} width="126" height="14" alt="Schaeffler" />
            <span>Weihnachtsfeier <b>2026</b></span>
          </div>
        </header>
      )}
      <main id="inhalt" className="guest-main">
        <FirBranches />
        <div id="ticketMount">{children}</div>
      </main>
    </div>
  );
}

export type TicketView = TicketGroup | 'invalid' | 'missing';

// The static build renders the same markup into inert <template> elements.
// No ticket number is present until the guest actually opens their parcel.
export function TicketPanel({ view }: { view: TicketView }) {
  if (view === 'invalid' || view === 'missing') {
    return (
      <section className="ticket-panel ticket-info" data-state={view} data-testid="ticket-card">
        <svg width="48" height="48" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M2 10V3h7m14 0h7v7m0 12v7h-7M9 29H2v-7" />
          <path d="M8 8h5v5H8zM19 8h5v5h-5zM8 19h5v5H8zM18 18h6v3m-6 0v4m4-1h3" />
        </svg>
        <h1>{view === 'invalid' ? 'Ungültiges Los' : 'Dein Wichtel-Los'}</h1>
        <p>{view === 'invalid'
          ? 'Scanne den QR-Code auf deinem Los noch einmal. Falls es wieder nicht klappt, hilft dir das Orga-Team.'
          : 'Scanne den QR-Code auf deinem Los mit der Handykamera und öffne den angezeigten Link.'}</p>
      </section>
    );
  }
  const herren = view === 'herren';
  return (
    <section className="ticket-panel" data-variant={view} data-testid="ticket-card" data-state="closed">
      <div className="ticket-sr" role="status" aria-atomic="true" id="liveRegion" />
      <div className="ticket-heading">
        <div className="ticket-group">{herren ? 'Herren' : 'Damen'}</div>
        <h1>Dein Wichtel-Los</h1>
      </div>
      <div className="ticket-stage">
        <div className="scene-wrap" id="sceneWrap">
          <button type="button" className="gift-btn" id="giftTrigger" aria-label="Geschenk antippen">
            <span className="tap-layer">{herren ? <HerrenSceneSvg /> : <DamenSceneSvg />}</span>
            <span className="tap-burst" aria-hidden="true" />
          </button>
        </div>
        <div className="ticket-result" id="revealedView" hidden>
          <OrnamentDividerSvg isHerren={herren} />
          <div className="number-zone" id="numberZone">
            <ZoneSparks />
            <div className="number-caption" id="numberCaption">Deine Losnummer</div>
            <div className="big-number" id="bigNumber" aria-hidden="true" data-testid="big-ticket-number" />
          </div>
        </div>
      </div>
      <div className="ticket-stub">
        <div id="unboxTrack" className="unbox-track" role="slider" tabIndex={0} data-testid="unbox-slider"
          aria-label="Geschenk öffnen" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}
          aria-describedby="unboxHelp">
          <div className="unbox-fill" aria-hidden="true" />
          <span className="unbox-label" aria-hidden="true">Schieben zum Öffnen</span>
          <svg className="unbox-finish" aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 0 12.5 7.5 20 10 12.5 12.5 10 20 7.5 12.5 0 10 7.5 7.5Z"/>
          </svg>
          <div className="unbox-thumb" aria-hidden="true">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 6 6 6-6 6m7-12 6 6-6 6" />
            </svg>
          </div>
        </div>
        <span className="ticket-sr" id="unboxHelp">Nach rechts schieben und loslassen oder die Eingabetaste drücken.</span>
        <button id="hideBtn" type="button" hidden>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M3 3l18 18M10 5.2A10 10 0 0 1 12 5c6 0 10 7 10 7s-.8 1.5-2.5 3.2M6.3 6.4C3.6 8.5 2 12 2 12s4 7 10 7c1.9 0 3.5-.6 5-1.6M10 10a3 3 0 0 0 4 4"/>
          </svg>
          Los wieder verdecken
        </button>
      </div>
    </section>
  );
}

export function TicketRevealView({ token, isGuestMode, onSelectPreviewToken, onBackToGenerator }: TicketRevealViewProps) {
  const panel = useRef<HTMLDivElement>(null);
  const ticket = decodeTicket(token);
  useLayoutEffect(() => {
    const current = decodeTicket(token);
    document.title = current ? `Wichtel-Los (${current.label}) · Weihnachtsfeier` : 'Weihnachtsfeier · Wichtel-Los';
    if (current && panel.current) return mountTicket(panel.current, current);
  }, [token]);
  return (
    <>
      {!isGuestMode && (
        <div className="preview-tools">
          {[[encodeTicket(0, 7), 'Damen-Los testen'], [encodeTicket(1, 14), 'Herren-Los testen'], ['zzzz', 'Ungültiger Code']].map(([code, label]) => (
            <button type="button" key={code} aria-pressed={token === code} onClick={() => onSelectPreviewToken?.(code)}>{label}</button>
          ))}
          <button type="button" onClick={onBackToGenerator}>Zum Druckbogen</button>
        </div>
      )}
      <GuestShell preview={!isGuestMode}>
        <div key={token} ref={panel}>
          <TicketPanel view={ticket?.group ?? (token === null ? 'missing' : 'invalid')} />
        </div>
      </GuestShell>
    </>
  );
}

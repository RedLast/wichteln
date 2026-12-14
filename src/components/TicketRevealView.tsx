import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { decodeTicket, encodeTicket, type TicketGroup } from '../utils/ticketCodec';
import { mountTicket } from '../guest/mountTicket';
import { SCHAEFFLER_LOGO_DATA_URI } from '../utils/schaefflerLogo';
import { WinterSceneSvg } from './WinterScene';
import { OrnamentDividerSvg, TicketMark, ZoneSparks } from './ChristmasArt';

interface TicketRevealViewProps {
  token: string | null;
  isGuestMode: boolean;
  onSelectPreviewToken?: (token: string) => void;
  onBackToGenerator?: () => void;
}

function FestiveLights() {
  // A shallow arc between the two upper corners of the viewport.
  return (
    <svg className="festive-lights" viewBox="0 0 480 100" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="warm-light">
          <stop stopColor="#ffc569" stopOpacity=".5" />
          <stop offset="1" stopColor="#f0a849" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M0 -9 Q240 93 480 -9" stroke="#99764c" strokeWidth="1.15" />
      {Array.from({ length: 17 }, (_, i) => {
        const t = (i + 1) / 18;
        const y = -9 + 204 * t * (1 - t);
        const star = i % 4 === 0;
        const drop = i === 8 ? 26 : star ? 14 : 4;
        return (
          <g key={i} transform={`translate(${480 * t} ${y})`}>
            <g className={star ? "pendant" : "bulb"}>
              <path d={`M0 0v${drop}`} stroke="#c89d60" />
              <g transform={`translate(0 ${drop})`}>
                <circle r={star ? 23 : 12} fill="url(#warm-light)" />
                {star
                  ? <path d="M0 -9 2 -2 7 0 2 2 0 9 -2 2 -7 0 -2 -2Z" fill="#ffe5aa" />
                  : <ellipse rx="2.2" ry="3.1" fill="#ffe8b6" />}
              </g>
            </g>
          </g>
        );
      })}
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
        <FestiveLights />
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
      <div className="sky-glow" aria-hidden="true" />
      <div className="ticket-sr" role="status" aria-atomic="true" id="liveRegion" />
      <div className="ticket-heading">
        <div className="ticket-group"><OrnamentDividerSvg isHerren={herren} /></div>
        <h1>Dein Wichtel-Los<span className="ticket-sr"> · {herren ? 'Herren' : 'Damen'}</span></h1>
      </div>
      <div className="ticket-stage">
        <div className="scene-wrap" id="sceneWrap">
          <span className="tap-layer"><WinterSceneSvg fir={herren} /></span>
          <button type="button" className="gift-btn" id="giftTrigger" aria-label="Geschenk antippen" />
        </div>
        <canvas aria-hidden="true" className="stardust" />
        <div className="ticket-result" id="revealedView" hidden>
          <div className="ticket-turn">
            <div className="slip-back" aria-hidden="true">
              <svg viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="44" stroke="currentColor" strokeDasharray="2 4"/>
                <circle cx="50" cy="50" r="39" stroke="currentColor"/>
                <g transform="translate(50 50) scale(2.9)"><TicketMark fir={herren} /></g>
              </svg>
            </div>
            <div className="slip-front">
              <div className="number-caption">Deine Losnummer</div>
              <div className="number-window" aria-hidden="true">
                <div className="number-tick" id="numberReel" />
                <div className="big-number" id="bigNumber" data-testid="big-ticket-number" />
              </div>
            </div>
          </div>
          <ZoneSparks />
        </div>
        <span className="tap-burst" aria-hidden="true" />
      </div>
      <div className="ticket-stub">
        <div id="unboxTrack" className="unbox-track" role="slider" tabIndex={0} data-testid="unbox-slider"
          aria-label="Geschenk öffnen" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}
          aria-describedby="unboxHelp">
          <div className="unbox-fill" aria-hidden="true" />
          <span className="seal" aria-hidden="true"><i /><i /><i /></span>
          <span className="thumb-trail" aria-hidden="true" />
          <span className="unbox-label" aria-hidden="true">Schieben zum Öffnen</span>
          <svg className="unbox-finish" aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 0 12.5 7.5 20 10 12.5 12.5 10 20 7.5 12.5 0 10 7.5 7.5Z"/>
          </svg>
          <div className="unbox-thumb" aria-hidden="true">
            <svg className="ready-star" width="26" height="26" viewBox="0 0 26 26" fill="currentColor">
              <path d="M13 0Q14 12 26 13Q14 14 13 26Q12 14 0 13Q12 12 13 0"/>
            </svg>
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 6 6 6-6 6m7-12 6 6-6 6" />
            </svg>
          </div>
        </div>
        <span className="ticket-sr" id="unboxHelp">Bis zum Ende nach rechts ziehen und den Finger anheben oder die Eingabetaste drücken.</span>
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
    document.title = 'Weihnachtsfeier · Wichtel-Los';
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

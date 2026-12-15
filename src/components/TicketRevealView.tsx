import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { decodeTicket, encodeTicket, type TicketGroup } from '../utils/ticketCodec';
import { mountTicket } from '../guest/mountTicket';
import { SCHAEFFLER_LOGO_DATA_URI } from '../utils/schaefflerLogo';
import { WinterSceneSvg } from './WinterScene';
import { TicketMark } from './ChristmasArt';

interface TicketRevealViewProps {
  token: string | null;
  isGuestMode: boolean;
  onSelectPreviewToken?: (token: string) => void;
  onBackToGenerator?: () => void;
}

function ListeningRoom() {
  // All the planes share one painted plate. The small ornaments have their
  // own attachment points, so they can overshoot when the camera reverses.
  return (
    <div className="listening-room" aria-hidden="true">
      <div className="curtain" />
      <div className="turntable">
        <svg viewBox="0 0 550 380" fill="none">
          <g transform="translate(248 122) scale(1 .123)">
            <g className="vinyl">
              <path d="M-78-47A91 91 0 0 1-47-78L-19-32  -32-19ZM82 52A97 97 0 0 1 74 61L34 28 37 24Z" fill="#ffe5ab" opacity=".23"/>
              <path d="M-25 0A25 25 0 0 1-12-22" stroke="#ffb562" strokeWidth="5"/>
            </g>
          </g>
          <path className="needle" d="M310 254v19" stroke="#46160e" strokeWidth="2.4"/>
        </svg>
      </div>
      <div className="fir-plane">
        <div className="ruby"><i /></div>
        <div className="amber"><i /></div>
        {[[43,25],[46,50],[56.5,83],[10,71],[28,4]].map(([x,y]) =>
          <span key={x} className="fir-light" style={{ left: x + '%', top: y + '%' }} />)}
      </div>
      <div className="star-cord"><div className="paper-star" /></div>
      <div className="oak" />
      {[0, 1, 2].map(depth => (
        <div className="embers" key={depth}>
          {Array.from({ length: 10 - 2*depth }, (_, i) =>
            <span key={i} style={{
              left: (17 + 41*i + depth*32 + (i*i*3)%23) % 97 + '%',
              top: (7 + 37*i + depth*23 + (i*i*7)%29) % 87 + '%',
              width: 1.5 + depth * 1.2 + 'px',
            }} />)}
        </div>
      ))}
    </div>
  );
}

function PaperTicket({ fir }: { fir: boolean }) {
  return (
    <div className="ticket-result" id="revealedView" hidden>
      <div className="keepsake">
        <svg viewBox="0 0 300 225" className="ticket-paper" aria-hidden="true">
          <path fill="#291412" opacity=".55" d="M-2 218 297 211 303 236 4 230Z" />
          <path fill="#cfa06a" stroke="#2f1013" strokeWidth="2" d="M0 0H300V227L-1 228Z" />
          <path fill="#ffe1b0" d="M0 0H300V224L0 225Z" />
          <path fill="#ffebc1" d="M0 0H300V138L236 211 0 220Z" />
          <path fill="#fff4d8" d="M0 0H300L0 6Z" />
          <path fill="none" stroke="currentColor" strokeWidth="1.7" d="M10 10H290V215H10Z" />
          <path fill="none" stroke="#ca8b47" d="M14 14H286V211H14Z M47 188H128M172 188H253" />
          <g transform="translate(150 188)"><TicketMark fir={fir} inset="#ffe9c2" /></g>
          <path fill="#e1ae76" d="M300 190 259 224H300Z"/>
          <path fill="#fff6d8" stroke="#7b4034" strokeWidth=".8" d="M300 189Q294 209 268 225L273 195Z" />
        </svg>
        <span className="paper-label">Deine Losnummer</span>
        <span id="bigNumber">
          <svg viewBox="0 0 300 225" aria-hidden="true">
            <g transform="translate(0 -44)" id="figure-ink" fill="currentColor" fillRule="evenodd" />
          </svg>
          <span className="ticket-sr" />
        </span>
        <button type="button" className="swing-handle" aria-label="Los anstupsen" hidden />
      </div>
    </div>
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
      <ListeningRoom />
      <div className="ticket-sr" role="status" aria-atomic="true" id="liveRegion" />
      <div className="ticket-heading">
        <h1><em>Dein</em> Wichtel-Los<span className="ticket-sr"> · {herren ? 'Herren' : 'Damen'}</span></h1>
      </div>
      <div className="ticket-stage">
        <div className="scene-wrap" id="sceneWrap">
          <span className="tap-layer"><WinterSceneSvg fir={herren} /></span>
          <button type="button" className="gift-btn" id="giftTrigger" aria-label="Geschenk antippen" />
        </div>
        <PaperTicket fir={herren} />
        <span className="tap-burst" aria-hidden="true" />
      </div>
      <div className="ticket-stub">
        <div id="unboxTrack" className="unbox-track" role="slider" tabIndex={0} data-testid="unbox-slider"
          aria-label="Geschenk öffnen" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}
          aria-describedby="unboxHelp">
          <div className="unbox-fill" aria-hidden="true" />
          <span className="unbox-label" aria-hidden="true">Schieben zum Öffnen</span>
          <div className="unbox-thumb" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 14H24m-8-8 8 8-8 8" />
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
        <div className="preview-tools" role="group" aria-label="Vorschau">
          {[
            [encodeTicket(0, 7), 'Damen-Los testen', 'Damen'],
            [encodeTicket(1, 14), 'Herren-Los testen', 'Herren'],
            ['zzzz', 'Ungültiger Code', 'Ungültig'],
          ].map(([code, label, short]) => (
            <button type="button" key={code} aria-pressed={token === code} onClick={() => onSelectPreviewToken?.(code)}>
              <span className="hidden sm:inline">{label}</span><span className="sm:hidden">{short}</span>
            </button>
          ))}
          <button type="button" onClick={onBackToGenerator}>
            <span className="hidden sm:inline">Zum Druckbogen</span><span className="sm:hidden">Zurück</span>
          </button>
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

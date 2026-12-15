import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { decodeTicket, encodeTicket, type TicketGroup } from '../utils/ticketCodec';
import { mountTicket } from '../guest/mountTicket';
import { SCHAEFFLER_LOGO_DATA_URI } from '../utils/schaefflerLogo';
import { PaperOrnaments, WinterSceneSvg } from './WinterScene';
import { TicketMark } from './ChristmasArt';

interface TicketRevealViewProps {
  token: string | null;
  isGuestMode: boolean;
  onSelectPreviewToken?: (token: string) => void;
  onBackToGenerator?: () => void;
}

function PaperTicket({ fir }: { fir: boolean }) {
  return (
    <div className="ticket-result" id="revealedView" hidden>
      <div className="keepsake">
        <svg viewBox="0 0 300 225" className="ticket-paper" aria-hidden="true">
          <defs>
            <path id="ticket-cut" d="M5 0H295L300 5V100A13 13 0 0 0 300 126V220L295 225H5L0 220V126A13 13 0 0 0 0 100V5Z"/>
          </defs>
          <use href="#ticket-cut" transform="translate(2 7)" fill="#031410" opacity=".39"/>
          <use href="#ticket-cut" transform="translate(0 3)" fill="#ceab78"/>
          <use href="#ticket-cut" fill="#fff1d2"/>
          <path fill="none" stroke="currentColor" strokeWidth="1.7" d="M10 92V10H290V92M290 134V215H10V134" />
          <path fill="none" stroke="#bc904a" strokeDasharray="3 4" strokeWidth="1.3" d="M16 90V16H284V90M284 136V209H16V136"/>
          <path fill="none" stroke="#bc904a" d="M54 187H126M174 187H246"/>
          <g transform="translate(150 187)"><TicketMark fir={fir} inset="#ffe9c2" /></g>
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
      <div className="ticket-sr" role="status" aria-atomic="true" id="liveRegion" />
      <div className="ticket-heading">
        <h1><em>Dein</em> Wichtel-Los<span className="ticket-sr"> · {herren ? 'Herren' : 'Damen'}</span></h1>
      </div>
      <div className="ticket-stage">
        <PaperOrnaments />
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
          <svg className="finish-mark" aria-hidden="true" viewBox="0 0 20 24" fill="currentColor">
            <path d="M10 0 12.5 9.5 20 12 12.5 14.5 10 24 7.5 14.5 0 12 7.5 9.5Z"/>
          </svg>
          <div className="unbox-thumb" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 7 13 14 6 21M15 7 22 14 15 21" />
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

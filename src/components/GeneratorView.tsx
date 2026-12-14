import { useMemo, useState } from 'react';
import { Download, Printer, RefreshCw } from 'lucide-react';
import { SCHAEFFLER_LOGO_DATA_URI } from '../utils/schaefflerLogo';
import {
  buildSheets,
  DEFAULT_GENERATOR_CONFIG,
  type GeneratedTicket,
  type GeneratorConfig,
  type SheetLayout,
} from '../utils/sheetBuilder';
import { buildStandaloneIndexHtml, triggerTextDownload } from '../utils/standaloneExport';
import {
  DamenArtLargeSvg,
  DamenIconMiniSvg,
  HerrenArtLargeSvg,
  HerrenIconMiniSvg,
} from './ChristmasArt';
import { QrSvg } from './QrSvg';
import { TicketPreviewModal } from './TicketPreviewModal';

interface GeneratorViewProps {
  onTestTicketLocally: (token: string) => void;
}

export function GeneratorView({ onTestTicketLocally }: GeneratorViewProps) {
  const [config, setConfig] = useState<GeneratorConfig>(DEFAULT_GENERATOR_CONFIG);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [previewTicket, setPreviewTicket] = useState<GeneratedTicket | null>(null);

  const buildResult = useMemo(() => {
    void shuffleSeed;
    return buildSheets(config);
  }, [config, shuffleSeed]);

  const updateVariant = (
    variant: 'damen' | 'herren',
    patch: Partial<GeneratorConfig['damen']>
  ) => {
    setConfig((prev) => ({
      ...prev,
      [variant]: { ...prev[variant], ...patch },
    }));
  };

  const handleNumberInput = (
    variant: 'damen' | 'herren',
    field: 'start' | 'end',
    rawValue: string
  ) => {
    const parsed = rawValue === '' ? Number.NaN : Number.parseInt(rawValue, 10);
    updateVariant(variant, { [field]: parsed });
  };

  const handleDownloadStandaloneIndex = () => {
    triggerTextDownload(buildStandaloneIndexHtml(), 'index.html');
  };

  const summaryParts: string[] = [];
  if (buildResult.ok) {
    if (buildResult.damenCount > 0) {
      summaryParts.push(`${buildResult.damenCount} ${config.damen.label.trim() || 'Damen'}`);
    }
    if (buildResult.herrenCount > 0) {
      summaryParts.push(`${buildResult.herrenCount} ${config.herren.label.trim() || 'Herren'}`);
    }
  }

  return (
    <div className="flex-1 flex flex-col bg-[var(--workspace-bg)]">
      {/* Control Panel (hidden during print) */}
      <div className="no-print w-full max-w-[1120px] mx-auto px-5 pt-7 pb-5">
        <section className="bg-[var(--surface)] border border-[var(--card-line)] rounded-[8px] p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
            <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--accent-text)]">
              Weihnachtsfeier · Lokaler QR-Druckbogen-Generator
            </div>
            <span className="text-[12px] text-[var(--text-muted)]">
              A4 Hochformat · Offline-QR · Keine Datenspeicherung
            </span>
          </div>

          <h1 className="text-[24px] font-normal text-[var(--text)] leading-[1.25] mb-5">
            Wichtel-Lose für GitHub Pages erzeugen
          </h1>

          {/* Placeholder URL Hinweis */}
          {buildResult.isPlaceholderUrl && (
            <div
              role="status"
              className="border border-[var(--error-text)] rounded-[6px] px-4 py-3 mb-4 text-[13px] text-[var(--text)]"
            >
              <strong className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--error-text)] mb-0.5">
                Platzhalter-URL aktiv
              </strong>
              Trage zuerst deine echte GitHub-Pages-URL ein, bevor du den Druckbogen ausdruckst. Zum lokalen Vorab-Test kannst du jedes Los anklicken und „Lokal testen“ wählen.
            </div>
          )}

          {/* Inline validation error (never window.alert) */}
          {!buildResult.ok && (
            <div
              role="alert"
              className="border border-[var(--error-text)] bg-[var(--surface)] rounded-[6px] px-4 py-3 mb-4 text-[13px] text-[var(--text)]"
            >
              <strong className="block text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--error-text)] mb-0.5">
                Eingabe prüfen
              </strong>
              {buildResult.error}
            </div>
          )}

          {/* Row 1: GitHub Pages URL & A4 Format */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_270px] gap-4 mb-5">
            <label className="flex flex-col gap-1.5 text-[12px] font-bold text-[var(--text)]">
              <span>Deine GitHub-Pages-URL (zeigt auf die hochgeladene index.html)</span>
              <input
                type="url"
                value={config.baseUrl}
                onChange={(e) => setConfig((prev) => ({ ...prev, baseUrl: e.target.value }))}
                placeholder="https://name.github.io/wichteln/"
                className="h-[38px] px-3 text-[14px] font-normal bg-[var(--surface)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px]"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-[12px] font-bold text-[var(--text)]">
              <span>Format pro A4-Seite</span>
              <select
                value={config.layout}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, layout: e.target.value as SheetLayout }))
                }
                className="h-[38px] px-3 text-[14px] font-normal bg-[var(--surface)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px]"
              >
                <option value="3x3">9 Lose (3 × 3 · QR 37 mm)</option>
                <option value="2x3">6 Karten (2 × 3 · QR 44 mm)</option>
              </select>
            </label>
          </div>

          {/* Two Variants: Damen & Herren */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 py-5 mb-5 border-y border-[var(--hairline)]">
            {/* Damen Panel */}
            <div className="border border-[var(--hairline)] rounded-[6px] overflow-hidden">
              <div className="bg-[#D6EFEB] dark:bg-[#22372F] px-4 py-2.5 flex items-center justify-between gap-2 border-b border-[var(--hairline)]">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.damen.enabled}
                    onChange={(e) => updateVariant('damen', { enabled: e.target.checked })}
                    className="w-4 h-4 accent-[#00893D]"
                  />
                  <span className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#00603B] dark:text-[#32AD99]">
                    Variante Damen
                  </span>
                </label>
                <span className="text-[12px] text-[#00603B] dark:text-[#84CEC2]">
                  Jade · Weihnachtsstern
                </span>
              </div>
              <div className="p-4 flex flex-wrap gap-3 items-end">
                <label className="flex flex-col gap-1 text-[12px] font-bold text-[var(--text)]">
                  <span>Von Nr.</span>
                  <input
                    type="number"
                    min={1}
                    max={4999}
                    disabled={!config.damen.enabled}
                    value={Number.isNaN(config.damen.start) ? '' : config.damen.start}
                    onChange={(e) => handleNumberInput('damen', 'start', e.target.value)}
                    className="w-[84px] h-[36px] px-2.5 text-[14px] font-normal tabular-nums bg-[var(--surface)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px] disabled:opacity-50"
                  />
                </label>
                <label className="flex flex-col gap-1 text-[12px] font-bold text-[var(--text)]">
                  <span>Bis Nr.</span>
                  <input
                    type="number"
                    min={1}
                    max={4999}
                    disabled={!config.damen.enabled}
                    value={Number.isNaN(config.damen.end) ? '' : config.damen.end}
                    onChange={(e) => handleNumberInput('damen', 'end', e.target.value)}
                    className="w-[84px] h-[36px] px-2.5 text-[14px] font-normal tabular-nums bg-[var(--surface)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px] disabled:opacity-50"
                  />
                </label>
                <label className="flex flex-col gap-1 text-[12px] font-bold text-[var(--text)] flex-1 min-w-[140px]">
                  <span>Beschriftung auf Los</span>
                  <input
                    type="text"
                    disabled={!config.damen.enabled}
                    value={config.damen.label}
                    onChange={(e) => updateVariant('damen', { label: e.target.value })}
                    className="h-[36px] px-2.5 text-[14px] font-normal bg-[var(--surface)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px] disabled:opacity-50"
                  />
                </label>
              </div>
            </div>

            {/* Herren Panel */}
            <div className="border border-[var(--hairline)] rounded-[6px] overflow-hidden">
              <div className="bg-[#DDE8F0] dark:bg-[#23303B] px-4 py-2.5 flex items-center justify-between gap-2 border-b border-[var(--hairline)]">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.herren.enabled}
                    onChange={(e) => updateVariant('herren', { enabled: e.target.checked })}
                    className="w-4 h-4 accent-[#00893D]"
                  />
                  <span className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#1C3F5E] dark:text-[#85C1DE]">
                    Variante Herren
                  </span>
                </label>
                <span className="text-[12px] text-[#1C3F5E] dark:text-[#8AAEC6]">
                  Eisblau · Winter-Tanne
                </span>
              </div>
              <div className="p-4 flex flex-wrap gap-3 items-end">
                <label className="flex flex-col gap-1 text-[12px] font-bold text-[var(--text)]">
                  <span>Von Nr.</span>
                  <input
                    type="number"
                    min={1}
                    max={4999}
                    disabled={!config.herren.enabled}
                    value={Number.isNaN(config.herren.start) ? '' : config.herren.start}
                    onChange={(e) => handleNumberInput('herren', 'start', e.target.value)}
                    className="w-[84px] h-[36px] px-2.5 text-[14px] font-normal tabular-nums bg-[var(--surface)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px] disabled:opacity-50"
                  />
                </label>
                <label className="flex flex-col gap-1 text-[12px] font-bold text-[var(--text)]">
                  <span>Bis Nr.</span>
                  <input
                    type="number"
                    min={1}
                    max={4999}
                    disabled={!config.herren.enabled}
                    value={Number.isNaN(config.herren.end) ? '' : config.herren.end}
                    onChange={(e) => handleNumberInput('herren', 'end', e.target.value)}
                    className="w-[84px] h-[36px] px-2.5 text-[14px] font-normal tabular-nums bg-[var(--surface)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px] disabled:opacity-50"
                  />
                </label>
                <label className="flex flex-col gap-1 text-[12px] font-bold text-[var(--text)] flex-1 min-w-[140px]">
                  <span>Beschriftung auf Los</span>
                  <input
                    type="text"
                    disabled={!config.herren.enabled}
                    value={config.herren.label}
                    onChange={(e) => updateVariant('herren', { label: e.target.value })}
                    className="h-[36px] px-2.5 text-[14px] font-normal bg-[var(--surface)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px] disabled:opacity-50"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Row 2: Card Title & Event Line */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <label className="flex flex-col gap-1.5 text-[12px] font-bold text-[var(--text)]">
              <span>Titel auf jedem Los</span>
              <input
                type="text"
                value={config.cardTitle}
                onChange={(e) => setConfig((prev) => ({ ...prev, cardTitle: e.target.value }))}
                className="h-[36px] px-3 text-[14px] font-normal bg-[var(--surface)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px]"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[12px] font-bold text-[var(--text)]">
              <span>Anlass-Zeile</span>
              <input
                type="text"
                value={config.eventLine}
                onChange={(e) => setConfig((prev) => ({ ...prev, eventLine: e.target.value }))}
                className="h-[36px] px-3 text-[14px] font-normal bg-[var(--surface)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px]"
              />
            </label>
          </div>

          {/* Options */}
          <div className="flex flex-wrap gap-x-6 gap-y-2.5 mb-5">
            <label className="inline-flex items-center gap-2 text-[13px] text-[var(--text)] cursor-pointer">
              <input
                type="checkbox"
                checked={config.shuffle}
                onChange={(e) => setConfig((prev) => ({ ...prev, shuffle: e.target.checked }))}
                className="w-4 h-4 accent-[#00893D]"
              />
              <span>Nummern je Variante mischen (Blind-Ziehung)</span>
            </label>

            <label className="inline-flex items-center gap-2 text-[13px] text-[var(--text)] cursor-pointer">
              <input
                type="checkbox"
                checked={config.showRef}
                onChange={(e) => setConfig((prev) => ({ ...prev, showRef: e.target.checked }))}
                className="w-4 h-4 accent-[#00893D]"
              />
              <span>Lösungsnummer klein unten rechts drucken (für Orga)</span>
            </label>

            <label className="inline-flex items-center gap-2 text-[13px] text-[var(--text)] cursor-pointer">
              <input
                type="checkbox"
                checked={config.splitGender}
                onChange={(e) => setConfig((prev) => ({ ...prev, splitGender: e.target.checked }))}
                className="w-4 h-4 accent-[#00893D]"
              />
              <span>Herren auf neuer A4-Seite beginnen</span>
            </label>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[var(--hairline)]">
            <button
              type="button"
              onClick={() => setShuffleSeed((n) => n + 1)}
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 text-sm font-bold rounded-[4px] bg-[var(--green)] text-white border border-[var(--green)] cursor-pointer hover:opacity-92 whitespace-nowrap"
            >
              <RefreshCw size={15} strokeWidth={2} />
              <span>Neu mischen / Aktualisieren</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              disabled={!buildResult.ok}
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 text-sm font-normal rounded-[4px] bg-[var(--surface)] text-[var(--text)] border border-[var(--card-line)] cursor-pointer hover:border-[var(--green)] disabled:opacity-50 whitespace-nowrap"
            >
              <Printer size={15} strokeWidth={1.8} />
              <span>Drucken / Als PDF speichern</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadStandaloneIndex}
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 text-sm font-normal rounded-[4px] bg-[var(--surface)] text-[var(--text)] border border-[var(--card-line)] cursor-pointer hover:border-[var(--green)] whitespace-nowrap"
            >
              <Download size={15} strokeWidth={1.8} />
              <span>index.html für GitHub Pages</span>
            </button>

            <span className="text-[12px] text-[var(--text-muted)] lg:ml-auto">
              Im Druckdialog „Ränder: Keine“ und „Hintergrundgrafiken“ aktivieren.
            </span>
          </div>
        </section>

        {/* Summary Bar */}
        {buildResult.ok && (
          <div
            data-testid="summary-bar"
            className="mt-4 px-4 py-3 bg-[var(--surface)] border border-[var(--card-line)] rounded-[8px] flex flex-wrap justify-between items-center gap-x-4 gap-y-1.5 text-[13px] text-[var(--text-muted)] tabular-nums"
          >
            <span>
              <strong className="text-[var(--text)] font-bold">{buildResult.totalCount} Lose</strong> (
              {summaryParts.join(' · ')}) auf{' '}
              <strong className="text-[var(--text)] font-bold">
                {buildResult.pages.length} A4-{buildResult.pages.length === 1 ? 'Seite' : 'Seiten'}
              </strong>
            </span>
            <span>
              Alle QR-Codes identisch:{' '}
              <strong className="text-[var(--text)] font-bold">{buildResult.qrSizeMm}</strong> · Raster{' '}
              {buildResult.modules} × {buildResult.modules} Module (Version {buildResult.syncVersion})
            </span>
          </div>
        )}
      </div>

      {/* Printable A4 Sheets */}
      {buildResult.ok && (
        <main
          id="inhalt"
          aria-label="A4 Druckbögen"
          className="print-sheets-container w-full overflow-x-auto px-4 pb-12"
        >
          <div className="flex flex-col items-center gap-6 min-w-max mx-auto">
            {buildResult.pages.map((slice, pIndex) => (
              <section
                key={`page-${pIndex + 1}`}
                data-testid="a4-sheet"
                aria-label={`A4-Druckbogen Seite ${pIndex + 1} von ${buildResult.pages.length}`}
                className="a4-sheet"
              >
                {/* Official A4 Handout Header: Eyebrow left, 30mm Logo right at 13mm */}
                <header className="a4-header">
                  <div className="a4-eyebrow">
                    <strong>2026</strong>WEIHNACHTSFEIER · WICHTELN
                  </div>
                  <img
                    src={SCHAEFFLER_LOGO_DATA_URI}
                    alt="Schaeffler"
                    width={560}
                    height={64}
                    className="a4-logo"
                  />
                </header>

                {/* Ticket Grid: 27mm–266mm */}
                <div
                  className={`a4-grid ${config.layout === '2x3' ? 'cols-2' : 'cols-3'}`}
                >
                  {slice.map((ticket) => {
                    const isHerren = ticket.group === 'herren';
                    const cardTitle = config.cardTitle.trim() || 'Wichtel-Los';
                    const eventLine = config.eventLine.trim() || 'Weihnachtsfeier 2026';

                    return (
                      <button
                        key={ticket.id}
                        type="button"
                        data-testid="ticket-tile"
                        onClick={() => setPreviewTicket(ticket)}
                        title="Klicken für lokalen Test, Live-Link und PNG-Export"
                        aria-label={`Los Nr. ${ticket.num} (${ticket.label}) öffnen`}
                        className={`a4-ticket ${isHerren ? 'is-herren' : ''}`}
                      >
                        <div className="a4-band">
                          <div className="a4-band-inner">
                            <div className="a4-pattern">
                              WEIHNACHTEN » <span className="hl">» {ticket.label.toUpperCase()}</span> » WICHTELN »
                            </div>
                          </div>
                          <div className="a4-marker" />
                        </div>

                        <div className="a4-body">
                          {config.layout === '2x3' ? (
                            <>
                              <div className="a4-qr">
                                <QrSvg grid={ticket.grid} quiet={4} label={`QR-Code ${ticket.label} Nr. ${ticket.num}`} />
                              </div>
                              <div className="flex flex-col justify-center gap-[1.8mm] min-w-0">
                                {isHerren ? <HerrenArtLargeSvg /> : <DamenArtLargeSvg />}
                                <div className="a4-eyebrow-ticket">
                                  {ticket.label} · {eventLine}
                                </div>
                                <div className="a4-title">{cardTitle}</div>
                                <div className="a4-sub">QR-Code mit der Kamera scannen</div>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="a4-head-row">
                                <div>
                                  <div className="a4-eyebrow-ticket">
                                    {ticket.label} · {eventLine}
                                  </div>
                                  <div className="a4-title">{cardTitle}</div>
                                </div>
                                {isHerren ? <HerrenIconMiniSvg /> : <DamenIconMiniSvg />}
                              </div>
                              <div className="a4-qr">
                                <QrSvg grid={ticket.grid} quiet={4} label={`QR-Code ${ticket.label} Nr. ${ticket.num}`} />
                              </div>
                              <div className={`a4-sub-row ${config.showRef ? 'has-ref' : ''}`}>
                                <div className="a4-sub">
                                  {config.showRef ? 'Kamera scannen' : 'QR-Code mit der Kamera scannen'}
                                </div>
                                {config.showRef && (
                                  <div className="a4-ref-inline" data-testid="ticket-ref">
                                    {isHerren ? 'H' : 'D'} · Nr. {ticket.num}
                                  </div>
                                )}
                              </div>
                            </>
                          )}
                        </div>

                        {config.showRef && config.layout === '2x3' && (
                          <div className="a4-ref" data-testid="ticket-ref">
                            {isHerren ? 'H' : 'D'} · Nr. {ticket.num}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Official A4 Handout Footer at 273mm & Copyright at 280.5mm */}
                <footer className="a4-footer">
                  <span>Weihnachtsfeier · Wichteln</span>
                  <span className="a4-page">
                    <strong>{pIndex + 1}</strong> / {buildResult.pages.length}
                  </span>
                </footer>
                <div className="a4-legal">
                  Copyright Schaeffler Technologies AG &amp; Co. KG, 2026 – All rights reserved.
                </div>
              </section>
            ))}
          </div>
        </main>
      )}

      {/* Single Ticket Preview Modal */}
      <TicketPreviewModal
        ticket={previewTicket}
        onClose={() => setPreviewTicket(null)}
        onTestLocally={onTestTicketLocally}
      />
    </div>
  );
}

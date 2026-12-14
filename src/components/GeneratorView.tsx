import { useEffect, useMemo, useRef, useState } from 'react';
import { Download, FileCode, FileDown, FileSpreadsheet, RefreshCw } from 'lucide-react';
import { SCHAEFFLER_LOGO_DATA_URI } from '../utils/schaefflerLogo';
import {
  buildSheets, shuffleRng, ticketSetKey, validateSheets,
  DEFAULT_GENERATOR_CONFIG,
  type GeneratedTicket,
  type GeneratorConfig,
  type SheetLayout,
} from '../utils/sheetBuilder';
import {
  buildOrgaCsv,
  buildStandaloneGeneratorHtml,
  triggerTextDownload,
} from '../utils/standaloneExport';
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

function DamenCardEmblem() {
  return (
    <svg
      className="w-6 h-6 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <polygon
        points="12,2.5 14.3,9.5 21.5,12 14.3,14.5 12,21.5 9.7,14.5 2.5,12 9.7,9.5"
        className="fill-[#F5E6EE] dark:fill-[#341F2B] stroke-[#8E245C] dark:stroke-[#E08CB5]"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M6.8 6.8l10.4 10.4M17.2 6.8L6.8 17.2"
        className="stroke-[#C98AA9] dark:stroke-[#B8799A]"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.2" className="fill-[#B8862D] dark:fill-[#DFB15B]" />
    </svg>
  );
}

function HerrenCardEmblem() {
  return (
    <svg
      className="w-6 h-6 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <polygon points="12,5 17.5,12.5 12,12.5" className="fill-[#E4EDF5] dark:fill-[#1C2E3E]" />
      <polygon points="12,10.5 20,19 12,19" className="fill-[#E4EDF5] dark:fill-[#1C2E3E]" />
      <polygon
        points="12,5 6.5,12.5 17.5,12.5"
        className="stroke-[#1C3F5E] dark:stroke-[#7EB6D9]"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <polyline
        points="8.5,12.5 4,19 20,19 15.5,12.5"
        className="stroke-[#1C3F5E] dark:stroke-[#7EB6D9]"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <rect
        x="10.4"
        y="19"
        width="3.2"
        height="3"
        className="stroke-[#1C3F5E] dark:stroke-[#7EB6D9]"
        strokeWidth="1.25"
      />
      <path d="M12 1.5v2.4M10.8 2.7h2.4" className="stroke-[#B8862D] dark:stroke-[#DFB15B]" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="9.8" cy="16.2" r="1.25" className="fill-[#B4232C] dark:fill-[#E58F93]" />
    </svg>
  );
}

function computeRangeCount(enabled: boolean, start: number, end: number): number | null {
  if (!enabled) return null;
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < start || end > 4999) {
    return null;
  }
  return end - start + 1;
}

const STORAGE_KEY = 'schaeffler-wichteln.generator.v2';
const LEGACY_STORAGE_KEY = 'schaeffler-wichteln.generator.v1';

function loadSavedConfig(): GeneratorConfig & { shuffleSeed?: number } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<GeneratorConfig>;
      return {
        ...DEFAULT_GENERATOR_CONFIG,
        ...parsed,
        damen: {
          ...DEFAULT_GENERATOR_CONFIG.damen,
          ...(parsed.damen ?? {}),
        },
        herren: {
          ...DEFAULT_GENERATOR_CONFIG.herren,
          ...(parsed.herren ?? {}),
        },
      };
    }
    const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy) as Partial<GeneratorConfig>;
      return {
        ...DEFAULT_GENERATOR_CONFIG,
        ...parsed,
        layout: 'herma97x42',
        damen: {
          ...DEFAULT_GENERATOR_CONFIG.damen,
          ...(parsed.damen ?? {}),
        },
        herren: {
          ...DEFAULT_GENERATOR_CONFIG.herren,
          ...(parsed.herren ?? {}),
        },
      };
    }
    return DEFAULT_GENERATOR_CONFIG;
  } catch {
    return DEFAULT_GENERATOR_CONFIG;
  }
}

export function GeneratorView({ onTestTicketLocally }: GeneratorViewProps) {
  const [saved] = useState(loadSavedConfig);
  const [config, setDraft] = useState<GeneratorConfig>(saved);
  const [approved, setApproved] = useState(() => Number.isInteger(saved.shuffleSeed)
    ? { config: saved as GeneratorConfig, seed: saved.shuffleSeed! }
    : null);
  const setConfig = (change: (current: GeneratorConfig) => GeneratorConfig) => {
    const next = change(config);
    setDraft(next);
    if (approved && ticketSetKey(next) === ticketSetKey(approved.config)) {
      setApproved({ ...approved, config: next });
    }
  };
  const pending = !approved || ticketSetKey(config) !== ticketSetKey(approved.config);
  const plan = useMemo(() => validateSheets(config), [config]);
  const [previewTicket, setPreviewTicket] = useState<GeneratedTicket | null>(null);
  const [printNote, setPrintNote] = useState<string | null>(null);
  const printNoteTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (printNoteTimerRef.current) window.clearTimeout(printNoteTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (pending || !plan.ok) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...config, shuffleSeed: approved.seed }));
    } catch {
      // The current set remains usable without local storage.
    }
  }, [config, pending, plan, approved]);

  const buildResult = useMemo(() => {
    if (!plan.ok) return plan;
    if (pending) return { ok: false as const, error: '', isPlaceholderUrl: plan.isPlaceholderUrl };
    return buildSheets(config, shuffleRng(approved.seed));
  }, [config, pending, plan, approved]);

  const generate = () => {
    if (!plan.ok) return;
    const count = plan.totalCount;
    const question = pending
      ? `${count} QR-${count === 1 ? 'Los' : 'Lose'} erstellen?`
      : `${count} Lose neu mischen?`;
    const detail = !approved
      ? 'Die Druckbögen und die Kontrollliste werden erstellt.'
      : pending
        ? 'Die bisherigen Druckbögen und die Kontrollliste werden ersetzt. Bereits gedruckte Codes bleiben gültig.'
        : 'Nur die Reihenfolge auf den Druckbögen und in der Kontrollliste ändert sich. Die Losnummern bleiben gleich.';
    if (!window.confirm(question + '\n\n' + detail)) {
      if (approved && pending) setDraft(approved.config);
      return;
    }
    setApproved({ config, seed: Math.floor(Math.random() * 4294967296) });
    setPrintNote(null);
  };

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
    const parsed = rawValue === '' ? Number.NaN : Number(rawValue);
    updateVariant(variant, { [field]: parsed });
  };

  const flashPrintNote = (message: string) => {
    if (printNoteTimerRef.current) window.clearTimeout(printNoteTimerRef.current);
    setPrintNote(message);
    printNoteTimerRef.current = window.setTimeout(() => {
      setPrintNote(null);
    }, 5500);
  };

  const handleDownloadPdf = async () => {
    if (!buildResult.ok) return;
    const { downloadSheetsPdf } = await import('../utils/pdfExporter');
    downloadSheetsPdf(buildResult, config);
    flashPrintNote('Farbige A4-PDF heruntergeladen – einfach öffnen und mit 100 % Skalierung drucken.');
  };

  const handleDownloadStandaloneGenerator = () => {
    triggerTextDownload(buildStandaloneGeneratorHtml(config), 'generator.html');
  };

  const handleDownloadOrgaCsv = () => {
    if (!buildResult.ok) return;
    triggerTextDownload(
      buildOrgaCsv(buildResult),
      'Wichtel-Kontrollliste.csv',
      'text/csv;charset=utf-8'
    );
  };

  const handleDownloadStandaloneIndex = async () => {
    const { default: html } = await import('../../docs/index.html?raw');
    triggerTextDownload(html, 'index.html');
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
    <div className="print-workspace flex-1 flex flex-col bg-[var(--workspace-bg)]">
      {/* Control Panel (hidden during print) */}
      <div className="no-print w-full max-w-[1120px] mx-auto px-3 sm:px-5 pt-5 pb-5">
        <section className="bg-[var(--surface)] border border-[var(--card-line)] rounded-[8px] p-4 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
            <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--accent-text)]">
              QR-Druckbogen
            </div>
            <span className="text-[12px] text-[var(--text-muted)]">
              A4 Hochformat · Lokale Einstellungen
            </span>
          </div>

          <h1 className="text-[24px] font-normal text-[var(--text)] leading-[1.25] mb-5">
            Wichtel-Lose erstellen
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
          {!buildResult.ok && buildResult.error && (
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
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_320px] gap-4 mb-5">
            <label className="flex flex-col gap-1.5 text-[12px] font-bold text-[var(--text)]">
              <span>Link zur Losseite (GitHub Pages)</span>
              <input
                type="url"
                value={config.baseUrl}
                onChange={(e) => setConfig((prev) => ({ ...prev, baseUrl: e.target.value }))}
                placeholder="https://name.github.io/wichteln/"
                className="min-w-0 w-full h-[38px] px-3 text-[14px] font-normal bg-[var(--input-bg)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px]"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-[12px] font-bold text-[var(--text)]">
              <span>Format pro A4-Seite</span>
              <select
                value={config.layout}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, layout: e.target.value as SheetLayout }))
                }
                className="min-w-0 w-full h-[38px] px-3 text-[14px] font-normal bg-[var(--input-bg)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px]"
              >
                <option value="herma97x42">HERMA 97 × 42,3 mm · 12 Lose</option>
                <option value="3x3">9 Lose (3 × 3 · QR 37 mm)</option>
                <option value="2x3">6 Karten (2 × 3 · QR 44 mm)</option>
              </select>
            </label>
          </div>

          {/* Two Variants: Damen & Herren */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 py-5 mb-5 border-y border-[var(--hairline)]">
            {/* Damen Panel */}
            {(() => {
              const damenCount = computeRangeCount(
                config.damen.enabled,
                config.damen.start,
                config.damen.end
              );
              return (
                <div
                  className={`rounded-[8px] border border-[var(--hairline)] bg-[#FAF5F8] dark:bg-[#1E171B] overflow-hidden transition-opacity ${
                    config.damen.enabled ? '' : 'opacity-75'
                  }`}
                >
                  <div className="h-[3px] bg-[#8E245C] dark:bg-[#E08CB5]" />
                  <div className="px-4 pt-3.5 pb-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <DamenCardEmblem />
                      <span className="text-[16px] font-normal text-[var(--text)] truncate">
                        Damen
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[12px] font-bold tabular-nums text-[#8E245C] dark:text-[#E08CB5]">
                        {!config.damen.enabled
                          ? 'Aus'
                          : damenCount !== null
                            ? `${damenCount} ${damenCount === 1 ? 'Los' : 'Lose'}`
                            : 'Bereich prüfen'}
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={config.damen.enabled}
                        aria-label="Variante Damen"
                        onClick={() => updateVariant('damen', { enabled: !config.damen.enabled })}
                        className={`relative inline-flex items-center w-9 h-5 rounded-full transition-colors cursor-pointer ${
                          config.damen.enabled ? 'bg-[#00893D]' : 'bg-[#C4CEC9] dark:bg-[#3A4B44]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                            config.damen.enabled ? 'translate-x-[18px]' : 'translate-x-[2px]'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                  <div
                    className={`px-4 pb-4 grid grid-cols-2 sm:grid-cols-[76px_76px_minmax(0,1fr)] gap-2.5 items-end transition-opacity ${
                      config.damen.enabled ? '' : 'opacity-45'
                    }`}
                  >
                    <label className="flex flex-col gap-1 text-[11px] font-bold text-[var(--text-muted)]">
                      <span>Von Nr.</span>
                      <input
                        type="number"
                        min={1}
                        max={4999}
                        disabled={!config.damen.enabled}
                        value={Number.isNaN(config.damen.start) ? '' : config.damen.start}
                        onChange={(e) => handleNumberInput('damen', 'start', e.target.value)}
                        className="w-full h-[36px] px-2.5 text-[14px] font-normal tabular-nums bg-[var(--input-bg)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px]"
                      />
                    </label>
                    <label className="flex flex-col gap-1 text-[11px] font-bold text-[var(--text-muted)]">
                      <span>Bis Nr.</span>
                      <input
                        type="number"
                        min={1}
                        max={4999}
                        disabled={!config.damen.enabled}
                        value={Number.isNaN(config.damen.end) ? '' : config.damen.end}
                        onChange={(e) => handleNumberInput('damen', 'end', e.target.value)}
                        className="w-full h-[36px] px-2.5 text-[14px] font-normal tabular-nums bg-[var(--input-bg)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px]"
                      />
                    </label>
                    <label className="flex flex-col gap-1 text-[11px] font-bold text-[var(--text-muted)] min-w-0 col-span-2 sm:col-span-1">
                      <span>Beschriftung auf Los</span>
                      <input
                        type="text"
                        disabled={!config.damen.enabled}
                        value={config.damen.label}
                        onChange={(e) => updateVariant('damen', { label: e.target.value })}
                        className="w-full h-[36px] px-2.5 text-[14px] font-normal bg-[var(--input-bg)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px]"
                      />
                    </label>
                  </div>
                </div>
              );
            })()}

            {/* Herren Panel */}
            {(() => {
              const herrenCount = computeRangeCount(
                config.herren.enabled,
                config.herren.start,
                config.herren.end
              );
              return (
                <div
                  className={`rounded-[8px] border border-[var(--hairline)] bg-[#F4F8FB] dark:bg-[#141C24] overflow-hidden transition-opacity ${
                    config.herren.enabled ? '' : 'opacity-75'
                  }`}
                >
                  <div className="h-[3px] bg-[#1C3F5E] dark:bg-[#7EB6D9]" />
                  <div className="px-4 pt-3.5 pb-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <HerrenCardEmblem />
                      <span className="text-[16px] font-normal text-[var(--text)] truncate">
                        Herren
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[12px] font-bold tabular-nums text-[#1C3F5E] dark:text-[#7EB6D9]">
                        {!config.herren.enabled
                          ? 'Aus'
                          : herrenCount !== null
                            ? `${herrenCount} ${herrenCount === 1 ? 'Los' : 'Lose'}`
                            : 'Bereich prüfen'}
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={config.herren.enabled}
                        aria-label="Variante Herren"
                        onClick={() => updateVariant('herren', { enabled: !config.herren.enabled })}
                        className={`relative inline-flex items-center w-9 h-5 rounded-full transition-colors cursor-pointer ${
                          config.herren.enabled ? 'bg-[#00893D]' : 'bg-[#C4CEC9] dark:bg-[#3A4B44]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                            config.herren.enabled ? 'translate-x-[18px]' : 'translate-x-[2px]'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                  <div
                    className={`px-4 pb-4 grid grid-cols-2 sm:grid-cols-[76px_76px_minmax(0,1fr)] gap-2.5 items-end transition-opacity ${
                      config.herren.enabled ? '' : 'opacity-45'
                    }`}
                  >
                    <label className="flex flex-col gap-1 text-[11px] font-bold text-[var(--text-muted)]">
                      <span>Von Nr.</span>
                      <input
                        type="number"
                        min={1}
                        max={4999}
                        disabled={!config.herren.enabled}
                        value={Number.isNaN(config.herren.start) ? '' : config.herren.start}
                        onChange={(e) => handleNumberInput('herren', 'start', e.target.value)}
                        className="w-full h-[36px] px-2.5 text-[14px] font-normal tabular-nums bg-[var(--input-bg)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px]"
                      />
                    </label>
                    <label className="flex flex-col gap-1 text-[11px] font-bold text-[var(--text-muted)]">
                      <span>Bis Nr.</span>
                      <input
                        type="number"
                        min={1}
                        max={4999}
                        disabled={!config.herren.enabled}
                        value={Number.isNaN(config.herren.end) ? '' : config.herren.end}
                        onChange={(e) => handleNumberInput('herren', 'end', e.target.value)}
                        className="w-full h-[36px] px-2.5 text-[14px] font-normal tabular-nums bg-[var(--input-bg)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px]"
                      />
                    </label>
                    <label className="flex flex-col gap-1 text-[11px] font-bold text-[var(--text-muted)] min-w-0 col-span-2 sm:col-span-1">
                      <span>Beschriftung auf Los</span>
                      <input
                        type="text"
                        disabled={!config.herren.enabled}
                        value={config.herren.label}
                        onChange={(e) => updateVariant('herren', { label: e.target.value })}
                        className="w-full h-[36px] px-2.5 text-[14px] font-normal bg-[var(--input-bg)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px]"
                      />
                    </label>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Row 2: Card Title & Event Line */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
            <label className="flex flex-col gap-1.5 text-[12px] font-bold text-[var(--text)]">
              <span>Titel auf jedem Los</span>
              <input
                type="text"
                value={config.cardTitle}
                onChange={(e) => setConfig((prev) => ({ ...prev, cardTitle: e.target.value }))}
                className="h-[36px] px-3 text-[14px] font-normal bg-[var(--input-bg)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px]"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[12px] font-bold text-[var(--text)]">
              <span>Anlass-Zeile</span>
              <input
                type="text"
                value={config.eventLine}
                onChange={(e) => setConfig((prev) => ({ ...prev, eventLine: e.target.value }))}
                className="h-[36px] px-3 text-[14px] font-normal bg-[var(--input-bg)] text-[var(--text)] border border-[var(--input-border)] rounded-[4px]"
              />
            </label>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5 mb-5">
            <label className="inline-flex items-center gap-2 text-[13px] text-[var(--text)] cursor-pointer">
              <input
                type="checkbox"
                checked={config.shuffle}
                onChange={(e) => setConfig((prev) => ({ ...prev, shuffle: e.target.checked }))}
                className="shrink-0 w-4 h-4 accent-[#00893D]"
              />
              <span>Lose je Gruppe mischen</span>
            </label>

            <label className="inline-flex items-center gap-2 text-[13px] text-[var(--text)] cursor-pointer">
              <input
                type="checkbox"
                checked={config.showRef}
                onChange={(e) => setConfig((prev) => ({ ...prev, showRef: e.target.checked }))}
                className="shrink-0 w-4 h-4 accent-[#00893D]"
              />
              <span>Losnummer aufdrucken (nur für die Orga)</span>
            </label>

            <label className="inline-flex items-center gap-2 text-[13px] text-[var(--text)] cursor-pointer">
              <input
                type="checkbox"
                checked={config.splitGender}
                onChange={(e) => setConfig((prev) => ({ ...prev, splitGender: e.target.checked }))}
                className="shrink-0 w-4 h-4 accent-[#00893D]"
              />
              <span>Herren auf neuer Seite beginnen</span>
            </label>

            <label className="inline-flex items-center gap-2 text-[13px] text-[var(--text)] cursor-pointer">
              <input
                type="checkbox"
                checked={config.includeGiftTags}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, includeGiftTags: e.target.checked }))
                }
                className="shrink-0 w-4 h-4 accent-[#00893D]"
              />
              <span>Passende Geschenk-Etiketten mitdrucken</span>
            </label>
          </div>

          {pending && approved && (
            <button type="button" className="mb-3 text-sm underline cursor-pointer" onClick={() => setDraft(approved.config)}>
              Änderungen verwerfen
            </button>
          )}
          {/* Primary Action Row */}
          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[var(--hairline)]">
            <button
              type="button"
              onClick={generate}
              disabled={!plan.ok || (!pending && !config.shuffle)}
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 text-sm font-bold rounded-[4px] bg-[var(--green)] text-white border border-[var(--green)] cursor-pointer hover:opacity-92 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <RefreshCw size={15} strokeWidth={2} />
              <span>{pending ? 'QR-Codes erstellen' : config.shuffle ? 'Neu mischen' : 'QR-Codes erstellt'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={!buildResult.ok}
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 text-sm font-bold rounded-[4px] bg-[var(--surface)] text-[var(--text)] border border-[var(--card-line)] cursor-pointer hover:border-[var(--green)] disabled:opacity-50 whitespace-nowrap"
            >
              <FileDown size={15} strokeWidth={2} />
              <span>Als PDF speichern</span>
            </button>

            <span
              className={`text-[12px] lg:ml-auto ${
                printNote ? 'text-[var(--accent-text)] font-bold' : 'text-[var(--text-muted)]'
              }`}
              role="status"
              aria-live="polite"
            >
              {pending
                ? approved ? 'Änderungen bestätigen oder verwerfen, um wieder zu drucken.' : 'Erstelle die QR-Codes für die Druckvorschau.'
                : printNote ?? 'Drucke die PDF in Originalgröße (100 %).'}
            </span>
          </div>

          {/* Export & Offline Files Row */}
          <div className="flex flex-wrap items-center gap-2.5 pt-3.5 mt-3.5 border-t border-[var(--hairline)]">
            <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--text-muted)] mr-1">
              Offline &amp; Export
            </span>

            <button
              type="button"
              onClick={handleDownloadStandaloneGenerator}
              className="inline-flex items-center justify-center gap-2 min-h-[36px] px-3.5 text-[13px] font-normal rounded-[4px] bg-[var(--surface)] text-[var(--text)] border border-[var(--card-line)] cursor-pointer hover:border-[var(--green)] whitespace-nowrap"
            >
              <FileCode size={14} strokeWidth={1.8} />
              <span>generator.html (Lokal)</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadOrgaCsv}
              disabled={!buildResult.ok}
              className="inline-flex items-center justify-center gap-2 min-h-[36px] px-3.5 text-[13px] font-normal rounded-[4px] bg-[var(--surface)] text-[var(--text)] border border-[var(--card-line)] cursor-pointer hover:border-[var(--green)] disabled:opacity-50 whitespace-nowrap"
            >
              <FileSpreadsheet size={14} strokeWidth={1.8} />
              <span>Kontrollliste (.csv)</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadStandaloneIndex}
              className="inline-flex items-center justify-center gap-2 min-h-[36px] px-3.5 text-[13px] font-normal rounded-[4px] bg-[var(--surface)] text-[var(--text)] border border-[var(--card-line)] cursor-pointer hover:border-[var(--green)] whitespace-nowrap"
            >
              <Download size={14} strokeWidth={1.8} />
              <span>index.html (GitHub Pages)</span>
            </button>
          </div>
        </section>

        {/* Summary Bar */}
        {buildResult.ok && (() => {
          const totalSheetPages = buildResult.pages.length + buildResult.giftTagPages.length;
          return (
            <div
              data-testid="summary-bar"
              className="mt-4 px-4 py-3 bg-[var(--surface)] border border-[var(--card-line)] rounded-[8px] flex flex-wrap justify-between items-center gap-x-4 gap-y-1.5 text-[13px] text-[var(--text-muted)] tabular-nums"
            >
              <span>
                <strong className="text-[var(--text)] font-bold">{buildResult.totalCount} Lose</strong> (
                {summaryParts.join(' · ')})
                {buildResult.giftTagPages.length > 0 && (
                  <>
                    {' '}
                    + <strong className="text-[var(--text)] font-bold">{buildResult.totalCount} Geschenk-Etiketten</strong>
                  </>
                )}{' '}
                auf{' '}
                <strong className="text-[var(--text)] font-bold">
                  {totalSheetPages} A4-{totalSheetPages === 1 ? 'Seite' : 'Seiten'}
                </strong>
              </span>
              <span>
                Einheitliche QR-Größe{' '}
                <strong className="text-[var(--text)] font-bold">{buildResult.qrSizeMm}</strong> · Raster{' '}
                {buildResult.modules} × {buildResult.modules} Module (Version {buildResult.syncVersion})
              </span>
            </div>
          );
        })()}
      </div>

      {/* Printable A4 Sheets */}
      {buildResult.ok && (() => {
        const totalSheetPages = buildResult.pages.length + buildResult.giftTagPages.length;
        const cardTitle = config.cardTitle.trim() || 'Wichtel-Los';
        const eventLine = config.eventLine.trim() || 'Weihnachtsfeier 2026';
        const isHerma = config.layout === 'herma97x42';
        const gridClass = isHerma
          ? 'cols-herma'
          : config.layout === '2x3'
            ? 'cols-2'
            : 'cols-3';

        return (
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
                  data-layout={config.layout}
                  aria-label={`A4-Druckbogen Seite ${pIndex + 1} von ${totalSheetPages}`}
                  className="a4-sheet"
                >
                  {isHerma ? (
                    <div className="a4-herma-guide no-print">
                      <span>
                        <strong>HERMA 97 × 42,3 mm</strong> · 2 × 6 Etiketten (Ränder: Keine · 100 % Skalierung)
                      </span>
                      <span>
                        Seite <strong>{pIndex + 1}</strong> / {totalSheetPages}
                      </span>
                    </div>
                  ) : (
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
                  )}

                  {/* Ticket Grid */}
                  <div className={`a4-grid ${gridClass}`}>
                    {slice.map((ticket) => {
                      const isHerren = ticket.group === 'herren';
                      const bandFill = isHerren ? '#E4EDF5' : '#F5E6EE';
                      const markerFill = isHerren ? '#1C3F5E' : '#8E245C';

                      const cardEl = (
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
                            <svg
                              className="a4-fill-svg"
                              viewBox="0 0 100 100"
                              preserveAspectRatio="none"
                              aria-hidden="true"
                            >
                              <rect width="100" height="100" fill={bandFill} />
                            </svg>
                            <div className="a4-band-inner">
                              <span className="a4-band-group">» {ticket.label.toUpperCase()}</span>
                              <span className="a4-band-tag">
                                <svg
                                  className="a4-band-star"
                                  viewBox="0 0 12 12"
                                  fill="none"
                                  aria-hidden="true"
                                >
                                  <polygon
                                    points="6,0.8 7.5,4.5 11.2,6 7.5,7.5 6,11.2 4.5,7.5 0.8,6 4.5,4.5"
                                    fill="#B8862D"
                                  />
                                </svg>
                                <span>WICHTELN</span>
                              </span>
                            </div>
                            <svg
                              className="a4-marker"
                              viewBox="0 0 100 10"
                              preserveAspectRatio="none"
                              aria-hidden="true"
                            >
                              <rect width="100" height="10" fill={markerFill} />
                            </svg>
                          </div>

                          <div className="a4-body">
                            {isHerma ? (
                              <>
                                <div className="a4-qr">
                                  <QrSvg grid={ticket.grid} quiet={4} label={`QR-Code ${ticket.label} Nr. ${ticket.num}`} />
                                </div>
                                <div className="a4-herma-meta">
                                  <div className="a4-eyebrow-ticket">{eventLine}</div>
                                  <div className="a4-title">{cardTitle}</div>
                                </div>
                                <div className="a4-herma-emblem">
                                  {isHerren ? <HerrenIconMiniSvg /> : <DamenIconMiniSvg />}
                                </div>
                              </>
                            ) : config.layout === '2x3' ? (
                              <>
                                <div className="a4-qr">
                                  <QrSvg grid={ticket.grid} quiet={4} label={`QR-Code ${ticket.label} Nr. ${ticket.num}`} />
                                </div>
                                <div className="flex flex-col justify-center gap-[1.8mm] min-w-0">
                                  {isHerren ? <HerrenArtLargeSvg /> : <DamenArtLargeSvg />}
                                  <div className="a4-eyebrow-ticket">{eventLine}</div>
                                  <div className="a4-title">{cardTitle}</div>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="a4-head-row">
                                  <div className="a4-head-text">
                                    <div className="a4-eyebrow-ticket">{eventLine}</div>
                                    <div className="a4-title">{cardTitle}</div>
                                  </div>
                                  {isHerren ? <HerrenIconMiniSvg /> : <DamenIconMiniSvg />}
                                </div>
                                <div className="a4-qr">
                                  <QrSvg grid={ticket.grid} quiet={4} label={`QR-Code ${ticket.label} Nr. ${ticket.num}`} />
                                </div>
                              </>
                            )}
                          </div>

                          {config.showRef && (
                            <div className="a4-ref" data-testid="ticket-ref">
                              {isHerren ? 'H' : 'D'} · Nr. {ticket.num}
                            </div>
                          )}
                        </button>
                      );

                      return isHerma ? (
                        <div key={ticket.id} className="a4-herma-cell">
                          {cardEl}
                        </div>
                      ) : (
                        cardEl
                      );
                    })}
                  </div>

                  {!isHerma && (
                    <>
                      <footer className="a4-footer">
                        <span>Weihnachtsfeier · Wichteln</span>
                        <span className="a4-page">
                          <strong>{pIndex + 1}</strong> / {totalSheetPages}
                        </span>
                      </footer>
                      <div className="a4-legal">
                        Copyright Schaeffler Technologies AG &amp; Co. KG, 2026 – All rights reserved.
                      </div>
                    </>
                  )}
                </section>
              ))}

              {/* Optional Sequential Gift-Number Labels (Geschenk-Etiketten Nr. 1–N) */}
              {buildResult.giftTagPages.map((slice, gIndex) => {
                const pageNum = buildResult.pages.length + gIndex + 1;
                return (
                  <section
                    key={`gift-page-${gIndex + 1}`}
                    data-testid="a4-gift-tag-sheet"
                    data-layout={config.layout}
                    aria-label={`Geschenk-Etiketten Seite ${pageNum} von ${totalSheetPages}`}
                    className="a4-sheet"
                  >
                    {isHerma ? (
                      <div className="a4-herma-guide no-print">
                        <span>
                          <strong>HERMA 97 × 42,3 mm</strong> · Geschenk-Etiketten (Ränder: Keine · 100 % Skalierung)
                        </span>
                        <span>
                          Seite <strong>{pageNum}</strong> / {totalSheetPages}
                        </span>
                      </div>
                    ) : (
                      <header className="a4-header">
                        <div className="a4-eyebrow">
                          <strong>2026</strong>GESCHENK-ETIKETTEN · ZUM AUFKLEBEN
                        </div>
                        <img
                          src={SCHAEFFLER_LOGO_DATA_URI}
                          alt="Schaeffler"
                          width={560}
                          height={64}
                          className="a4-logo"
                        />
                      </header>
                    )}

                    <div className={`a4-grid ${gridClass}`}>
                      {slice.map((tag) => {
                        const isHerren = tag.group === 'herren';
                        const bandFill = isHerren ? '#E4EDF5' : '#F5E6EE';
                        const markerFill = isHerren ? '#1C3F5E' : '#8E245C';

                        const tagEl = (
                          <div
                            key={tag.id}
                            data-testid="gift-tag-tile"
                            className={`a4-ticket is-gift-tag ${isHerren ? 'is-herren' : ''}`}
                          >
                            <div className="a4-band">
                              <svg
                                className="a4-fill-svg"
                                viewBox="0 0 100 100"
                                preserveAspectRatio="none"
                                aria-hidden="true"
                              >
                                <rect width="100" height="100" fill={bandFill} />
                              </svg>
                              <div className="a4-band-inner">
                                <span className="a4-band-group">» {tag.label.toUpperCase()}</span>
                                <span className="a4-band-tag">
                                  <svg
                                    className="a4-band-star"
                                    viewBox="0 0 12 12"
                                    fill="none"
                                    aria-hidden="true"
                                  >
                                    <polygon
                                      points="6,0.8 7.5,4.5 11.2,6 7.5,7.5 6,11.2 4.5,7.5 0.8,6 4.5,4.5"
                                      fill="#B8862D"
                                    />
                                  </svg>
                                  <span>GESCHENK</span>
                                </span>
                              </div>
                              <svg
                                className="a4-marker"
                                viewBox="0 0 100 10"
                                preserveAspectRatio="none"
                                aria-hidden="true"
                              >
                                <rect width="100" height="10" fill={markerFill} />
                              </svg>
                            </div>

                            <div className="a4-gift-body">
                              <div className="a4-gift-head">
                                {isHerma && (
                                  <div className="a4-herma-emblem">
                                    {isHerren ? <HerrenIconMiniSvg /> : <DamenIconMiniSvg />}
                                  </div>
                                )}
                                <div className="a4-head-text">
                                  <div className="a4-eyebrow-ticket">{eventLine}</div>
                                  <div className="a4-title">Geschenk-Etikett</div>
                                </div>
                                {!isHerma && (isHerren ? <HerrenIconMiniSvg /> : <DamenIconMiniSvg />)}
                              </div>

                              <div className="a4-gift-plate">
                                <svg
                                  className="a4-fill-svg"
                                  viewBox="0 0 100 100"
                                  preserveAspectRatio="none"
                                  aria-hidden="true"
                                >
                                  <rect width="100" height="100" fill={bandFill} />
                                </svg>
                                <div className="a4-gift-caption">Geschenk Nr.</div>
                                <div className="a4-gift-num">{tag.num}</div>
                              </div>

                              <div className="a4-gift-foot">{tag.label}-Tisch</div>
                            </div>
                          </div>
                        );

                        return isHerma ? (
                          <div key={tag.id} className="a4-herma-cell">
                            {tagEl}
                          </div>
                        ) : (
                          tagEl
                        );
                      })}
                    </div>

                    {!isHerma && (
                      <>
                        <footer className="a4-footer">
                          <span>Weihnachtsfeier · Geschenk-Etiketten</span>
                          <span className="a4-page">
                            <strong>{pageNum}</strong> / {totalSheetPages}
                          </span>
                        </footer>
                        <div className="a4-legal">
                          Copyright Schaeffler Technologies AG &amp; Co. KG, 2026 – All rights reserved.
                        </div>
                      </>
                    )}
                  </section>
                );
              })}
            </div>
          </main>
        );
      })()}

      {/* Single Ticket Preview Modal */}
      <TicketPreviewModal
        ticket={previewTicket}
        onClose={() => setPreviewTicket(null)}
        onTestLocally={onTestTicketLocally}
      />
    </div>
  );
}

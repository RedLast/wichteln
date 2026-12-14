import { useEffect, useRef, useState } from 'react';
import { qrDownloadPng } from '../utils/qrEncoder';
import type { GeneratedTicket } from '../utils/sheetBuilder';
import { QrSvg } from './QrSvg';

interface TicketPreviewModalProps {
  ticket: GeneratedTicket | null;
  onClose: () => void;
  onTestLocally: (token: string) => void;
}

export function TicketPreviewModal({
  ticket,
  onClose,
  onTestLocally,
}: TicketPreviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [copyLabel, setCopyLabel] = useState('Kopieren');
  const urlRef = useRef<HTMLPreElement>(null);
  const resetCopy = useRef<number | undefined>(undefined);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (ticket) {
      setCopyLabel('Kopieren');
      if (!dlg.open) {
        dlg.showModal();
      }
    } else if (dlg.open) {
      dlg.close();
    }
    return () => window.clearTimeout(resetCopy.current);
  }, [ticket]);

  const handleDownloadPng = () => {
    if (!ticket) return;
    const slug = ticket.label.toLowerCase().replace(/[^a-z0-9]+/gi, '-');
    qrDownloadPng(
      ticket.grid,
      `Wichtel-Los-${slug}-${String(ticket.num).padStart(2, '0')}.png`
    );
  };

  const handleCopyUrl = async () => {
    if (!ticket) return;
    try {
      await navigator.clipboard.writeText(ticket.url);
      setCopyLabel('Kopiert');
    } catch {
      if (urlRef.current) window.getSelection()?.selectAllChildren(urlRef.current);
      setCopyLabel('Link markiert');
    }
    window.clearTimeout(resetCopy.current);
    resetCopy.current = window.setTimeout(() => setCopyLabel('Kopieren'), 1800);
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-labelledby="qr-dialog-title"
      className="cd-dialog m-auto bg-[var(--surface)] text-[var(--text)] border border-[var(--card-line)] rounded-[8px] p-0 overflow-hidden max-w-[540px] w-[calc(100%-32px)]"
    >
      {ticket && (
        <div>
          <div
            className={`h-[3px] w-full ${
              ticket.group === 'herren'
                ? 'bg-[#1C3F5E] dark:bg-[#7EB6D9]'
                : 'bg-[#8E245C] dark:bg-[#E08CB5]'
            }`}
            aria-hidden="true"
          />
          <div className="p-6">
            <div
              className={`text-[11px] font-bold tracking-[0.12em] uppercase mb-1 ${
                ticket.group === 'herren'
                  ? 'text-[#1C3F5E] dark:text-[#7EB6D9]'
                  : 'text-[#8E245C] dark:text-[#E08CB5]'
              }`}
            >
              Los-Vorschau · Code {ticket.token}
            </div>
            <h2 id="qr-dialog-title" className="text-[20px] font-normal text-[var(--text)] mb-4">
              Los Nr. {ticket.num} ({ticket.label})
            </h2>

            <div className="w-[184px] h-[184px] mx-auto mb-4 bg-white border border-[var(--card-line)] rounded-[4px] p-2">
              <QrSvg grid={ticket.grid} quiet={4} label={`QR-Code für Los Nr. ${ticket.num} (${ticket.label})`} />
            </div>

          <div className="flex items-center gap-2 bg-[var(--input-bg)] border border-[var(--hairline)] rounded-[4px] px-3 py-2 mb-5">
            <pre ref={urlRef} className="min-w-0 font-code text-[12px] text-[var(--text)] break-all whitespace-pre-wrap flex-1">
              {ticket.url}
            </pre>
            <button
              type="button"
              onClick={handleCopyUrl}
              className="shrink-0 min-h-[32px] px-2.5 text-[12px] font-bold rounded-[4px] bg-[var(--surface)] text-[var(--text)] border border-[var(--card-line)] cursor-pointer hover:border-[var(--green)] whitespace-nowrap"
            >
              {copyLabel}
            </button>
          </div>

          <div className="flex flex-wrap justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                const token = ticket.token;
                onClose();
                onTestLocally(token);
              }}
              className="inline-flex items-center justify-center min-h-[40px] px-4 text-sm font-bold rounded-[4px] bg-[var(--green)] text-white border border-[var(--green)] cursor-pointer hover:opacity-92 whitespace-nowrap"
            >
              Lokal testen
            </button>
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex items-center justify-center min-h-[40px] px-4 text-sm font-bold rounded-[4px] bg-[var(--surface)] text-[var(--text)] border border-[var(--card-line)] cursor-pointer hover:border-[var(--green)] whitespace-nowrap"
            >
              PNG speichern
            </button>
            <a
              href={ticket.url}
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[40px] px-4 text-sm font-normal rounded-[4px] bg-[var(--surface)] text-[var(--text)] border border-[var(--card-line)] no-underline hover:border-[var(--green)] whitespace-nowrap"
            >
              Live-Link
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center min-h-[40px] px-4 text-sm font-normal rounded-[4px] bg-[var(--surface)] text-[var(--text-muted)] border border-[var(--card-line)] cursor-pointer hover:text-[var(--text)] whitespace-nowrap"
            >
              Schließen
            </button>
          </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

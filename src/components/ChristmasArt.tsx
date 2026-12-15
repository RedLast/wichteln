/** Matching marks on the gift tag and the drawn ticket. */
export function TicketMark({ fir, inset = 'var(--paper-shade)' }: { fir: boolean; inset?: string }) {
  return fir ? (
    <>
      <path d="M0-8 -6 .5H-3L-8.5 7H-1.4V10H1.4V7H8.5L3 .5H6Z" fill="currentColor" />
      <path d="M0-12 .6-10.5 2-10 .6-9.5 0-8 -0.6-9.5 -2-10 -.6-10.5Z" fill="var(--gold)" />
    </>
  ) : (
    <>
      <path d="M0-11 2.9-2.9 11 0 2.9 2.9 0 11 -2.9 2.9 -11 0 -2.9-2.9Z" fill="currentColor" />
      <path d="M0-5 1.3-1.3 5 0 1.3 1.3 0 5 -1.3 1.3 -5 0 -1.3-1.3Z" fill={inset} />
    </>
  );
}

/* Print sheet motifs (distinct light-mode Mulberry Damen vs Nordic Navy Herren + Champagne Gold) */
export function DamenIconMiniSvg() {
  return (
    <svg className="w-[7.5mm] h-[7.5mm] shrink-0 block" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="12,2.5 14.3,9.5 21.5,12 14.3,14.5 12,21.5 9.7,14.5 2.5,12 9.7,9.5" fill="#F5E6EE" stroke="#8E245C" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M6.8 6.8l10.4 10.4M17.2 6.8L6.8 17.2" stroke="#C98AA9" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.1" fill="#B8862D" />
    </svg>
  );
}

export function HerrenIconMiniSvg() {
  return (
    <svg className="w-[7.5mm] h-[7.5mm] shrink-0 block" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="12,5 17.5,12.5 12,12.5" fill="#E4EDF5" />
      <polygon points="12,10.5 20,19 12,19" fill="#E4EDF5" />
      <polygon points="12,5 6.5,12.5 17.5,12.5" stroke="#1C3F5E" strokeWidth="1.3" strokeLinejoin="round" />
      <polyline points="8.5,12.5 4,19 20,19 15.5,12.5" stroke="#1C3F5E" strokeWidth="1.3" strokeLinejoin="round" />
      <rect x="10.4" y="19" width="3.2" height="3" stroke="#1C3F5E" strokeWidth="1.2" />
      <path d="M12 1.5v2.4M10.8 2.7h2.4" stroke="#B8862D" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="9.8" cy="16.2" r="1.2" fill="#B4232C" />
    </svg>
  );
}

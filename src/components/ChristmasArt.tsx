import type { CSSProperties } from 'react';

/** The same silhouettes sign the heading, gift tag and reverse of the ticket.
 * Centred at (0,0) on a 24-unit square so they can be used at print scale. */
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

export function OrnamentDividerSvg({ isHerren }: { isHerren: boolean }) {
  return (
    <svg className="ornament-divider" viewBox="0 0 220 24" fill="none" aria-hidden="true">
      <path className="draw-line" d="M89 12H21M131 12H199" stroke="var(--hairline)" strokeWidth="1.4" />
      <g transform="translate(110 12)" color="var(--ill-primary)">
        <TicketMark fir={isHerren} inset="var(--gold)" />
      </g>
      <circle cx="89" cy="12" r="2" fill="var(--gold)" />
      <circle cx="131" cy="12" r="2" fill="var(--gold)" />
    </svg>
  );
}

export function ZoneSparks() {
  const s = (vars: Record<string, string>): CSSProperties => vars as CSSProperties;
  return (
    <div className="zone-sparks" aria-hidden="true">
      <svg className="spark" style={{ left: '16%', top: '22%', ...s({ '--tx': '-22px', '--ty': '-18px', '--d': '0.03s' }) }} viewBox="0 0 14 14">
        <polygon points="7,1 8.8,5.2 13,7 8.8,8.8 7,13 5.2,8.8 1,7 5.2,5.2" fill="var(--gold)" />
      </svg>
      <svg className="spark" style={{ right: '16%', top: '20%', ...s({ '--tx': '22px', '--ty': '-18px', '--d': '0.07s' }) }} viewBox="0 0 14 14">
        <polygon points="7,1 8.8,5.2 13,7 8.8,8.8 7,13 5.2,8.8 1,7 5.2,5.2" fill="var(--ill-primary)" />
      </svg>
      <svg className="spark" style={{ left: '12%', bottom: '24%', ...s({ '--tx': '-20px', '--ty': '16px', '--d': '0.12s' }) }} viewBox="0 0 12 12">
        <circle cx="6" cy="6" r="3.4" fill="var(--gold)" />
      </svg>
      <svg className="spark" style={{ right: '12%', bottom: '24%', ...s({ '--tx': '20px', '--ty': '16px', '--d': '0.15s' }) }} viewBox="0 0 12 12">
        <circle cx="6" cy="6" r="3.4" fill="var(--ill-accent)" />
      </svg>
      <svg className="spark" style={{ left: '30%', top: '14%', ...s({ '--tx': '-14px', '--ty': '-20px', '--d': '0.09s' }) }} viewBox="0 0 12 12">
        <rect x="3" y="3" width="6" height="6" fill="var(--ill-star)" transform="rotate(45 6 6)" />
      </svg>
      <svg className="spark" style={{ right: '30%', top: '14%', ...s({ '--tx': '14px', '--ty': '-20px', '--d': '0.05s' }) }} viewBox="0 0 12 12">
        <rect x="3" y="3" width="6" height="6" fill="var(--gold)" transform="rotate(45 6 6)" />
      </svg>
      <svg className="spark" style={{ left: '22%', top: '52%', ...s({ '--tx': '-26px', '--ty': '-4px', '--d': '0.11s' }) }} viewBox="0 0 12 12">
        <rect x="2" y="4.5" width="8" height="3" rx="1" fill="var(--ill-accent)" transform="rotate(-24 6 6)" />
      </svg>
      <svg className="spark" style={{ right: '22%', top: '52%', ...s({ '--tx': '26px', '--ty': '-4px', '--d': '0.13s' }) }} viewBox="0 0 12 12">
        <rect x="2" y="4.5" width="8" height="3" rx="1" fill="var(--gold)" transform="rotate(24 6 6)" />
      </svg>
      <svg className="spark" style={{ left: '42%', bottom: '16%', ...s({ '--tx': '-10px', '--ty': '18px', '--d': '0.16s' }) }} viewBox="0 0 12 12">
        <polygon points="6,1 7.4,4.6 11,6 7.4,7.4 6,11 4.6,7.4 1,6 4.6,4.6" fill="var(--ill-star)" />
      </svg>
      <svg className="spark" style={{ right: '42%', bottom: '16%', ...s({ '--tx': '10px', '--ty': '18px', '--d': '0.14s' }) }} viewBox="0 0 12 12">
        <polygon points="6,1 7.4,4.6 11,6 7.4,7.4 6,11 4.6,7.4 1,6 4.6,4.6" fill="var(--gold)" />
      </svg>
    </div>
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

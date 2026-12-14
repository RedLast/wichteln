import type { CSSProperties } from 'react';

/**
 * Flat geometric Christmas SVG illustrations conforming to Schaeffler CD 2.0:
 * no drop shadows, no gradients, crisp architectural strokes, variant color tokens.
 */

function Cottage({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path fill="var(--house-shadow)" d="M0 0h32v29H0zM22-14h4V0h-4z" />
      <path fill="var(--house-wall)" d="M0 0 10-13 20 0v29H0z" />
      <path fill="var(--snow-shade)" d="M10-13h14l10 13H20z" />
      <path stroke="var(--snow)" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" d="M-1 0 10-14h14l10 14M10-14 21 0" />
      <path fill="#ffe3a2" d="M4 4h4v6H4zM12 4h4v6h-4zM25 5h3v5h-3zM4 15h4v6H4z" />
      <circle cx="10" cy="-4" r="1.7" fill="#ffe3a2" />
      <path d="M11 24v-7a3 3 0 0 1 6 0v7" fill="var(--house-shadow)" />
    </g>
  );
}

export function WinterSceneSvg() {
  return (
    <svg className="christmas-svg" viewBox="0 0 320 176" fill="none" xmlns="http://www.w3.org/2000/svg"
      role="img" aria-label="Wichtelgeschenk vor einem verschneiten Dorf bei Nacht">
      <g className="scene-stars-top" fill="var(--gold)">
        <path d="M80 25l2 7 6 2-6 2-2 7-2-7-6-2 6-2zM232 46l1.5 5 5 1.5-5 1.5-1.5 5-1.5-5-5-1.5 5-1.5zM46 68l1 4 4 1-4 1-1 4-1-4-4-1 4-1z" />
        <path d="M268 19a15 15 0 1 0 13 22 17 17 0 0 1-13-22Z" fill="#ffe6aa" />
        {[[28,47],[61,54],[110,27],[127,44],[179,22],[212,40],[211,16],[248,72],[287,57],[99,75],[68,80],[293,86],[194,47],[30,93],[144,18]].map(([x,y]) =>
          <circle key={x} cx={x} cy={y} r={x % 2 ? 1.5 : 1} fill="var(--snow)" opacity=".8" />
        )}
      </g>
      <path d="M15 135Q38 95 92 103T212 106Q262 82 305 133L273 145H44Z" fill="var(--hill)" />
      <g className="village">
        <g className="village-left">
          <Cottage x={24} y={117} scale={0.75} />
          <Cottage x={75} y={110} scale={0.87} />
          <Cottage x={45} y={103} scale={1.17} />
        </g>
        <g className="village-right">
          <Cottage x={218} y={111} scale={.94} />
          <path fill="var(--house-shadow)" d="M259 82h16v48h-16z" />
          <path fill="var(--house-wall)" d="M259 82h12v48h-12z" />
          <path fill="var(--snow-shade)" stroke="var(--snow)" strokeWidth="2" d="M257 82 267 60 277 82z" />
          <circle cx="267" cy="59" r="2" fill="var(--gold)" />
          <circle cx="265" cy="90" r="4.3" fill="#ffe6aa" />
          <path d="M265 87v3l2 1" stroke="var(--house-shadow)" strokeWidth="1.3" />
          <Cottage x={271} y={116} scale={.78} />
          <Cottage x={243} y={114} scale={.83} />
        </g>
      </g>
      <path d="M8 136Q45 115 96 130T216 128Q275 117 312 136Q259 162 160 161T8 136" fill="var(--snow-shade)" />
      <path d="M8 136Q54 123 119 140Q177 155 226 137T312 136Q265 154 173 155T8 136" fill="var(--snow)" />
      <ellipse cx="160" cy="152" rx="66" ry="6" fill="var(--house-shadow)" opacity=".48" />
      <g transform="translate(160 154) scale(1.18) translate(-160 -154)">
        <g className="parcel-sway"><GiftBoxParts /></g>
      </g>
    </svg>
  );
}

function GiftBoxParts() {
  return (
    <>
      <ellipse className="box-light" cx="160" cy="93" rx="39" ry="4.5" fill="#fff3cf" />
      {/* Flat Champagne Gold geometric sunburst rays emerging from inside the opening parcel */}
      <g className="gift-rays">
        <line x1="160" y1="82" x2="160" y2="42" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
        <line x1="148" y1="84" x2="128" y2="50" stroke="var(--gold)" strokeWidth="1.7" strokeLinecap="round" />
        <line x1="172" y1="84" x2="192" y2="50" stroke="var(--gold)" strokeWidth="1.7" strokeLinecap="round" />
        <line x1="138" y1="88" x2="112" y2="68" stroke="var(--ill-primary)" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="182" y1="88" x2="208" y2="68" stroke="var(--ill-primary)" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Celebratory geometric burst motes when opening or near finish line */}
      <g className="burst-stars">
        <polygon points="160,34 162.8,41.2 170,44 162.8,46.8 160,54 157.2,46.8 150,44 157.2,41.2" fill="var(--gold)" />
        <polygon points="122,48 124,53 129,55 124,57 122,62 120,57 115,55 120,53" fill="var(--ill-primary)" />
        <polygon points="198,48 200,53 205,55 200,57 198,62 196,57 191,55 196,53" fill="var(--ill-primary)" />
        <rect x="135" y="42" width="5.5" height="5.5" fill="var(--gold)" transform="rotate(45 137.75 44.75)" />
        <rect x="180" y="42" width="5.5" height="5.5" fill="var(--ill-accent)" transform="rotate(45 182.75 44.75)" />
        <circle cx="108" cy="68" r="2.6" fill="var(--gold)" />
        <circle cx="212" cy="68" r="2.6" fill="var(--ill-accent)" />
      </g>

      {/* Hero Wrapped Gift Box with flat two-tone architectural shading, 4-loop bow & swinging gift tag */}
      <g className="scene-gift">
        {/* Base Box Body */}
        <rect x="120" y="96" width="80" height="58" rx="3" fill="var(--paper)" stroke="var(--paper-edge)" strokeWidth="2" />
        {/* Flat architectural right-half depth panel (zero gradient) */}
        <rect x="160" y="97" width="39" height="56" rx="2" fill="var(--paper-shade)" />
        {/* Crisp subtle wrapping stripes on lower box */}
        <line x1="132" y1="98" x2="132" y2="152" stroke="var(--paper-stripe)" strokeWidth="1" />
        <line x1="143" y1="98" x2="143" y2="152" stroke="var(--paper-stripe)" strokeWidth="1" />
        <line x1="177" y1="98" x2="177" y2="152" stroke="var(--paper-stripe)" strokeWidth="1" />
        <line x1="188" y1="98" x2="188" y2="152" stroke="var(--paper-stripe)" strokeWidth="1" />

        {/* Cross Ribbons */}
        <rect className="gift-ribbon-v" x="153" y="96" width="14" height="58" fill="var(--ribbon)" />
        <rect x="120" y="119" width="80" height="12" fill="var(--ribbon)" />
        {/* Crisp gold edge trim along ribbon center */}
        <line x1="160" y1="97" x2="160" y2="153" stroke="var(--ribbon-fold)" strokeWidth="1" strokeDasharray="2 3" opacity="0.7" />
        {/* Re-stroke clean box perimeter */}
        <rect x="120" y="96" width="80" height="58" rx="3" stroke="var(--paper-edge)" strokeWidth="2" />

        {/* Lid + Layered Satin Bow + Swinging Gift Tag */}
        <g className="gift-lid">
          <rect x="114" y="79" width="92" height="17" rx="3" fill="var(--paper)" stroke="var(--paper-edge)" strokeWidth="2" />
          <rect x="160" y="80" width="45" height="15" rx="2" fill="var(--paper-shade)" />
          <rect x="153" y="79" width="14" height="17" fill="var(--ribbon)" />
          <rect x="114" y="79" width="92" height="17" rx="3" stroke="var(--paper-edge)" strokeWidth="2" />

          {/* Flowing cut ribbon tails */}
          <path d="M 156 79 L 142 93 L 147 93 L 158 81 Z" fill="var(--ribbon)" />
          <path d="M 164 79 L 178 93 L 173 93 L 162 81 Z" fill="var(--ribbon)" />

          {/* Outer bow loops */}
          <path
            d="M 160 78 C 146 53, 121 58, 130 73 C 135 79, 150 78, 160 78 Z"
            fill="var(--ribbon)"
            stroke="var(--ribbon-edge)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 160 78 C 174 53, 199 58, 190 73 C 185 79, 170 78, 160 78 Z"
            fill="var(--ribbon)"
            stroke="var(--ribbon-edge)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Inner pleated bow loops */}
          <path
            d="M 158 77 C 149 64, 136 66, 141 74 C 144 77, 152 77, 158 77 Z"
            fill="var(--ribbon-fold)"
            stroke="var(--ribbon-fold)"
            strokeWidth="1.25"
          />
          <path
            d="M 162 77 C 171 64, 184 66, 179 74 C 176 77, 168 77, 162 77 Z"
            fill="var(--ribbon-fold)"
            stroke="var(--ribbon-fold)"
            strokeWidth="1.25"
          />

          {/* Swinging Hanging Gift Tag attached to the bow knot */}
          <g className="gift-tag-swing">
            <line x1="164" y1="78" x2="181" y2="91" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" />
            <polygon
              points="180,89 194,95 190,111 174,104 176,92"
              fill="var(--surface)"
              stroke="var(--gold)"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <circle cx="180.5" cy="93.5" r="1.3" fill="var(--gold)" />
            <polygon points="184,99 185.2,101.6 187.8,102.5 185.2,103.5 184,106 182.8,103.5 180.2,102.5 182.8,101.6" fill="var(--ill-primary)" />
          </g>

          {/* Faceted Gold Center Knot */}
          <rect x="155.5" y="73.5" width="9" height="9" rx="2" fill="var(--gold)" stroke="var(--surface)" strokeWidth="1.4" />
        </g>
      </g>
    </>
  );
}

export function OrnamentDividerSvg({ isHerren }: { isHerren: boolean }) {
  return (
    <svg
      className="ornament-divider"
      viewBox="0 0 220 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <line className="draw-line" x1="86" y1="12" x2="10" y2="12" stroke="var(--hairline)" strokeWidth="1.5" strokeLinecap="round" />
      <line className="draw-line" x1="134" y1="12" x2="210" y2="12" stroke="var(--hairline)" strokeWidth="1.5" strokeLinecap="round" />
      <path className="draw-line" d="M74 12l-7-5M74 12l-7 5M60 12l-6-4M60 12l-6 4" stroke="var(--ill-star)" strokeWidth="1.5" strokeLinecap="round" />
      <path className="draw-line" d="M146 12l7-5M146 12l7 5M160 12l6-4M160 12l6 4" stroke="var(--ill-star)" strokeWidth="1.5" strokeLinecap="round" />
      <g transform="translate(98 0)">
        {isHerren ? (
          <g stroke="var(--ill-primary)" strokeWidth="1.5" strokeLinejoin="round">
            <path d="M12 5 6 13h3l-5 6h16l-5-6h3z" fill="var(--ill-fill)" />
            <path d="M12 19v3" />
            <circle cx="12" cy="3" r="1.65" fill="var(--gold)" stroke="none" />
          </g>
        ) : (
          <>
            <polygon
              points="12,3 14.2,9.8 21,12 14.2,14.2 12,21 9.8,14.2 3,12 9.8,9.8"
              fill="var(--ill-fill)"
              stroke="var(--ill-primary)"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="12" r="2.2" fill="var(--gold)" />
          </>
        )}
      </g>
      <circle cx="88" cy="12" r="2.4" fill="var(--gold)" />
      <circle cx="132" cy="12" r="2.4" fill="var(--gold)" />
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

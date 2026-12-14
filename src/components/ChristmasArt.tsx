import type { CSSProperties } from 'react';

/**
 * Flat geometric Christmas SVG illustrations conforming to Schaeffler CD 2.0:
 * no drop shadows, no gradients, crisp strokes, variant color tokens.
 */

export function HerrenSceneSvg() {
  return (
    <svg
      className="w-full max-w-[320px] h-auto block overflow-visible"
      viewBox="0 0 320 174"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Weihnachtsgrafik mit Wintertannen, Schneekristallen und Wichtelgeschenk"
    >
      <g className="scene-flake-left">
        <path
          d="M104.5 28.5L123.5 39.5 M108.1 30.6L104.5 31.6 M108.1 30.6L107.1 27.0 M119.9 37.4L123.5 36.4 M119.9 37.4L120.9 41.0 M114.0 23.0L114.0 45.0 M114.0 27.2L111.4 24.5 M114.0 27.2L116.6 24.5 M114.0 40.8L116.6 43.5 M114.0 40.8L111.4 43.5 M123.5 28.5L104.5 39.5 M119.9 30.6L120.9 27.0 M119.9 30.6L123.5 31.6 M108.1 37.4L107.1 41.0 M108.1 37.4L104.5 36.4"
          stroke="var(--ill-star)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
      <g className="scene-flake-right">
        <path
          d="M198.7 31.5L221.3 44.5 M203.0 34.0L198.8 35.1 M203.0 34.0L201.9 29.7 M217.0 42.0L221.2 40.9 M217.0 42.0L218.1 46.3 M210.0 25.0L210.0 51.0 M210.0 29.9L206.9 26.8 M210.0 29.9L213.1 26.8 M210.0 46.1L213.1 49.2 M210.0 46.1L206.9 49.2 M221.3 31.5L198.7 44.5 M217.0 34.0L218.1 29.7 M217.0 34.0L221.2 35.1 M203.0 42.0L201.9 46.3 M203.0 42.0L198.8 40.9"
          stroke="var(--ill-star)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
      <g className="scene-stars-top">
        <path
          d="M160 18v12M154 24h12M36 38v10M31 43h10M286 44v10M281 49h10"
          stroke="var(--ill-star)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
      <line x1="20" y1="154" x2="300" y2="154" stroke="var(--hairline)" strokeWidth="1.5" strokeLinecap="round" />

      <g className="scene-deco-left deco-tree">
        <polygon points="68,54 86,84 68,84" fill="var(--ill-fill)" />
        <polygon points="68,72 94,110 68,110" fill="var(--ill-fill)" />
        <polygon points="68,94 102,138 68,138" fill="var(--ill-fill)" />
        <polygon points="68,54 50,84 86,84" stroke="var(--ill-primary)" strokeWidth="1.8" strokeLinejoin="round" />
        <polyline points="56,84 42,110 94,110 80,84" stroke="var(--ill-primary)" strokeWidth="1.8" strokeLinejoin="round" />
        <polyline points="49,110 34,138 102,138 87,110" stroke="var(--ill-primary)" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="63" y="138" width="10" height="16" stroke="var(--ill-primary)" strokeWidth="1.8" />
        <path d="M68 37v10M63 42h10M64.5 38.5l7 7M71.5 38.5l-7 7" stroke="var(--gold)" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="58" cy="101" r="3" fill="var(--ill-detail)" />
        <circle cx="79" cy="125" r="3" fill="var(--gold)" />
        <circle cx="53" cy="127" r="2.6" fill="var(--ill-accent)" />
      </g>

      <g className="scene-deco-right deco-tree">
        <polygon points="256,72 271,98 256,98" fill="var(--ill-fill)" />
        <polygon points="256,88 278,120 256,120" fill="var(--ill-fill)" />
        <polygon points="256,108 284,140 256,140" fill="var(--ill-fill)" />
        <polygon points="256,72 241,98 271,98" stroke="var(--ill-primary)" strokeWidth="1.8" strokeLinejoin="round" />
        <polyline points="246,98 234,120 278,120 266,98" stroke="var(--ill-primary)" strokeWidth="1.8" strokeLinejoin="round" />
        <polyline points="240,120 228,140 284,140 272,120" stroke="var(--ill-primary)" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="252" y="140" width="8" height="14" stroke="var(--ill-primary)" strokeWidth="1.8" />
        <circle cx="248" cy="129" r="2.8" fill="var(--gold)" />
        <circle cx="265" cy="111" r="2.6" fill="var(--ill-accent)" />
      </g>

      <GiftBoxParts />
    </svg>
  );
}

export function DamenSceneSvg() {
  return (
    <svg
      className="w-full max-w-[320px] h-auto block overflow-visible"
      viewBox="0 0 320 174"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Weihnachtsgrafik mit Weihnachtssternen, Schneekristallen und Wichtelgeschenk"
    >
      <g className="scene-flake-left">
        <path
          d="M104.5 28.5L123.5 39.5 M108.1 30.6L104.5 31.6 M108.1 30.6L107.1 27.0 M119.9 37.4L123.5 36.4 M119.9 37.4L120.9 41.0 M114.0 23.0L114.0 45.0 M114.0 27.2L111.4 24.5 M114.0 27.2L116.6 24.5 M114.0 40.8L116.6 43.5 M114.0 40.8L111.4 43.5 M123.5 28.5L104.5 39.5 M119.9 30.6L120.9 27.0 M119.9 30.6L123.5 31.6 M108.1 37.4L107.1 41.0 M108.1 37.4L104.5 36.4"
          stroke="var(--ill-star)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
      <g className="scene-flake-right">
        <path
          d="M198.7 31.5L221.3 44.5 M203.0 34.0L198.8 35.1 M203.0 34.0L201.9 29.7 M217.0 42.0L221.2 40.9 M217.0 42.0L218.1 46.3 M210.0 25.0L210.0 51.0 M210.0 29.9L206.9 26.8 M210.0 29.9L213.1 26.8 M210.0 46.1L213.1 49.2 M210.0 46.1L206.9 49.2 M221.3 31.5L198.7 44.5 M217.0 34.0L218.1 29.7 M217.0 34.0L221.2 35.1 M203.0 42.0L201.9 46.3 M203.0 42.0L198.8 40.9"
          stroke="var(--ill-star)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
      <g className="scene-stars-top">
        <path
          d="M160 18v12M154 24h12M32 42v10M27 47h10M288 44v10M283 49h10"
          stroke="var(--gold)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
      <line x1="20" y1="154" x2="300" y2="154" stroke="var(--hairline)" strokeWidth="1.5" strokeLinecap="round" />

      <g className="scene-deco-left deco-ornament">
        <circle cx="64" cy="108" r="28" stroke="var(--ill-star)" strokeWidth="1.6" strokeDasharray="4 3.5" />
        <polygon
          points="64,84 70,101 88,108 70,115 64,132 58,115 40,108 58,101"
          fill="var(--ill-fill)"
          stroke="var(--ill-primary)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M49 93l30 30M79 93l-30 30" stroke="var(--ill-star)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="64" cy="108" r="4" fill="var(--gold)" />
        <circle cx="64" cy="77" r="2.6" fill="var(--gold)" />
        <circle cx="64" cy="139" r="2.6" fill="var(--gold)" />
        <circle cx="33" cy="108" r="2.4" fill="var(--ill-accent)" />
        <circle cx="95" cy="108" r="2.4" fill="var(--ill-accent)" />
      </g>

      <g className="scene-deco-right deco-ornament">
        <circle cx="256" cy="114" r="22" stroke="var(--ill-star)" strokeWidth="1.6" strokeDasharray="3.5 3" />
        <polygon
          points="256,95 261,108 275,114 261,120 256,133 251,120 237,114 251,108"
          fill="var(--ill-fill)"
          stroke="var(--ill-primary)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="256" cy="114" r="3.4" fill="var(--gold)" />
        <circle cx="256" cy="89" r="2.2" fill="var(--ill-accent)" />
        <circle cx="256" cy="139" r="2.2" fill="var(--ill-accent)" />
      </g>

      <GiftBoxParts />
    </svg>
  );
}

function GiftBoxParts() {
  return (
    <>
      <g className="burst-stars">
        <path d="M160 40v12M154 46h12" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
        <path d="M122 52v10M117 57h10" stroke="var(--ill-primary)" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M198 52v10M193 57h10" stroke="var(--ill-primary)" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="137" cy="44" r="3" fill="var(--gold)" />
        <circle cx="183" cy="44" r="3" fill="var(--ill-accent)" />
      </g>
      <g className="scene-gift">
        <rect x="122" y="96" width="76" height="58" rx="3" fill="var(--surface)" stroke="var(--ill-primary)" strokeWidth="2" />
        <rect className="gift-ribbon-v" x="153" y="96" width="14" height="58" fill="var(--ill-accent)" />
        <rect x="122" y="119" width="76" height="12" fill="var(--ill-accent)" />
        <rect x="122" y="96" width="76" height="58" rx="3" stroke="var(--ill-primary)" strokeWidth="2" />
        <g className="gift-lid">
          <rect x="116" y="80" width="88" height="16" rx="3" fill="var(--surface)" stroke="var(--ill-primary)" strokeWidth="2" />
          <rect x="153" y="80" width="14" height="16" fill="var(--ill-accent)" />
          <rect x="116" y="80" width="88" height="16" rx="3" stroke="var(--ill-primary)" strokeWidth="2" />
          <path
            d="M160 79 C148 58, 126 62, 134 75 C138 79, 151 79, 160 79 Z"
            fill="var(--ill-fill)"
            stroke="var(--ill-accent)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M160 79 C172 58, 194 62, 186 75 C182 79, 169 79, 160 79 Z"
            fill="var(--ill-fill)"
            stroke="var(--ill-accent)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="160" cy="78" r="4.2" fill="var(--gold)" />
        </g>
      </g>
    </>
  );
}

export function OrnamentDividerSvg({ isHerren }: { isHerren: boolean }) {
  return (
    <svg
      className="w-[220px] h-6 mx-auto mb-4 block"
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
          <path
            d="M5.1 8.0L18.9 16.0 M7.7 9.5L5.1 10.2 M7.7 9.5L7.0 6.9 M16.3 14.5L18.9 13.8 M16.3 14.5L17.0 17.1 M12.0 4.0L12.0 20.0 M12.0 7.0L10.1 5.1 M12.0 7.0L13.9 5.1 M12.0 17.0L13.9 18.9 M12.0 17.0L10.1 18.9 M18.9 8.0L5.1 16.0 M16.3 9.5L17.0 6.9 M16.3 9.5L18.9 10.2 M7.7 14.5L7.0 17.1 M7.7 14.5L5.1 13.8"
            stroke="var(--ill-primary)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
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
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <svg className="spark" style={{ left: '18%', top: '26%', ...s({ '--tx': '-18px', '--ty': '-14px', '--d': '0.05s' }) }} viewBox="0 0 12 12">
        <path d="M6 1v10M1 6h10" stroke="var(--gold)" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <svg className="spark" style={{ right: '18%', top: '24%', ...s({ '--tx': '18px', '--ty': '-14px', '--d': '0.1s' }) }} viewBox="0 0 12 12">
        <path d="M6 1v10M1 6h10" stroke="var(--ill-primary)" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <svg className="spark" style={{ left: '14%', bottom: '26%', ...s({ '--tx': '-16px', '--ty': '12px', '--d': '0.15s' }) }} viewBox="0 0 12 12">
        <circle cx="6" cy="6" r="3.2" fill="var(--gold)" />
      </svg>
      <svg className="spark" style={{ right: '14%', bottom: '26%', ...s({ '--tx': '16px', '--ty': '12px', '--d': '0.18s' }) }} viewBox="0 0 12 12">
        <circle cx="6" cy="6" r="3.2" fill="var(--ill-accent)" />
      </svg>
      <svg className="spark" style={{ left: '32%', top: '16%', ...s({ '--tx': '-10px', '--ty': '-16px', '--d': '0.12s' }) }} viewBox="0 0 12 12">
        <rect x="3" y="3" width="6" height="6" fill="var(--ill-star)" transform="rotate(45 6 6)" />
      </svg>
      <svg className="spark" style={{ right: '32%', top: '16%', ...s({ '--tx': '10px', '--ty': '-16px', '--d': '0.08s' }) }} viewBox="0 0 12 12">
        <rect x="3" y="3" width="6" height="6" fill="var(--gold)" transform="rotate(45 6 6)" />
      </svg>
    </div>
  );
}

/* Print sheet motifs (distinct light-mode Mulberry Damen vs Nordic Navy Herren + Champagne Gold) */
export function DamenArtLargeSvg() {
  return (
    <svg className="w-[15mm] h-[16mm] block mb-[0.5mm]" viewBox="0 0 46 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="23" cy="24" r="17" stroke="#C98AA9" strokeWidth="1.3" strokeDasharray="3 2.5" />
      <polygon points="23,8 26.8,19.2 38,24 26.8,28.8 23,40 19.2,28.8 8,24 19.2,19.2" fill="#F5E6EE" stroke="#8E245C" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M14 15l18 18M32 15L14 33" stroke="#C98AA9" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="23" cy="24" r="2.8" fill="#B8862D" />
      <circle cx="23" cy="5.5" r="1.5" fill="#B8862D" />
      <circle cx="23" cy="42.5" r="1.5" fill="#B8862D" />
      <circle cx="4.5" cy="24" r="1.5" fill="#00893D" />
      <circle cx="41.5" cy="24" r="1.5" fill="#00893D" />
    </svg>
  );
}

export function DamenIconMiniSvg() {
  return (
    <svg className="w-[7.5mm] h-[7.5mm] shrink-0 block" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="12,2.5 14.3,9.5 21.5,12 14.3,14.5 12,21.5 9.7,14.5 2.5,12 9.7,9.5" fill="#F5E6EE" stroke="#8E245C" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M6.8 6.8l10.4 10.4M17.2 6.8L6.8 17.2" stroke="#C98AA9" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.1" fill="#B8862D" />
    </svg>
  );
}

export function HerrenArtLargeSvg() {
  return (
    <svg className="w-[15mm] h-[16mm] block mb-[0.5mm]" viewBox="0 0 46 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="23,9 33,22 23,22" fill="#E4EDF5" />
      <polygon points="23,17 37,32 23,32" fill="#E4EDF5" />
      <polygon points="23,25 41,41 23,41" fill="#E4EDF5" />
      <polygon points="23,9 13,22 33,22" stroke="#1C3F5E" strokeWidth="1.4" strokeLinejoin="round" />
      <polyline points="16,22 9,32 37,32 30,22" stroke="#1C3F5E" strokeWidth="1.4" strokeLinejoin="round" />
      <polyline points="13,32 5,41 41,41 33,32" stroke="#1C3F5E" strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="20" y="41" width="6" height="5.5" stroke="#1C3F5E" strokeWidth="1.4" />
      <path d="M23 2.5v5M20.5 5h5" stroke="#B8862D" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="18" cy="28" r="1.6" fill="#B4232C" />
      <circle cx="29" cy="36.5" r="1.6" fill="#B8862D" />
      <circle cx="16" cy="37" r="1.5" fill="#00893D" />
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

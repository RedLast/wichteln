import type { CSSProperties } from 'react';

/**
 * Flat geometric Christmas SVG illustrations conforming to Schaeffler CD 2.0:
 * no drop shadows, no gradients, crisp architectural strokes, variant color tokens.
 */

function SceneBackdrop({ isHerren }: { isHerren: boolean }) {
  return (
    <>
      {/* Subtle geometric frame arch anchoring the holiday diorama */}
      <path
        d="M 44 154 A 116 116 0 0 1 276 154"
        stroke="var(--hairline)"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      {/* Crisp ground horizon with minimal geometric snow mounds */}
      <line x1="16" y1="154" x2="304" y2="154" stroke="var(--hairline)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 28 154 Q 44 148 60 154" fill="var(--ill-fill)" stroke="var(--hairline)" strokeWidth="1.1" />
      <path d="M 256 154 Q 274 147 292 154" fill="var(--ill-fill)" stroke="var(--hairline)" strokeWidth="1.1" />

      {/* Hanging festive pendants (swing like pendulums while dragging) */}
      <g className="scene-bauble-left">
        <line x1="34" y1="8" x2="34" y2="34" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" />
        {isHerren ? (
          <>
            <polygon
              points="34,34 40,42 34,51 28,42"
              fill="var(--ill-fill)"
              stroke="var(--ill-primary)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="34" cy="42" r="2" fill="var(--gold)" />
          </>
        ) : (
          <>
            <rect x="31.5" y="32" width="5" height="3" rx="1" fill="var(--gold)" />
            <circle cx="34" cy="43" r="8" fill="var(--ill-fill)" stroke="var(--ill-primary)" strokeWidth="1.5" />
            <path d="M 27 43 L 34 39 L 41 43 L 34 47 Z" stroke="var(--gold)" strokeWidth="1.1" fill="none" />
          </>
        )}
      </g>

      <g className="scene-bauble-right">
        <line x1="286" y1="8" x2="286" y2="38" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" />
        {isHerren ? (
          <>
            <polygon
              points="286,38 291,45 286,53 281,45"
              fill="var(--ill-fill)"
              stroke="var(--ill-primary)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="286" cy="45" r="1.8" fill="var(--ill-detail)" />
          </>
        ) : (
          <>
            <rect x="283.5" y="36" width="5" height="3" rx="1" fill="var(--gold)" />
            <circle cx="286" cy="46" r="7" fill="var(--ill-fill)" stroke="var(--ill-primary)" strokeWidth="1.5" />
            <circle cx="286" cy="46" r="2.2" fill="var(--gold)" />
          </>
        )}
      </g>

      {/* Two geometric 6-point snowflakes */}
      <g className="scene-flake-left">
        <path
          d="M104.5 28.5L123.5 39.5 M108.1 30.6L104.5 31.6 M108.1 30.6L107.1 27.0 M119.9 37.4L123.5 36.4 M119.9 37.4L120.9 41.0 M114.0 23.0L114.0 45.0 M114.0 27.2L111.4 24.5 M114.0 27.2L116.6 24.5 M114.0 40.8L116.6 43.5 M114.0 40.8L111.4 43.5 M123.5 28.5L104.5 39.5 M119.9 30.6L120.9 27.0 M119.9 30.6L123.5 31.6 M108.1 37.4L107.1 41.0 M108.1 37.4L104.5 36.4"
          stroke="var(--ill-star)"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <circle cx="114" cy="34" r="1.6" fill="var(--gold)" />
      </g>
      <g className="scene-flake-right">
        <path
          d="M198.7 31.5L221.3 44.5 M203.0 34.0L198.8 35.1 M203.0 34.0L201.9 29.7 M217.0 42.0L221.2 40.9 M217.0 42.0L218.1 46.3 M210.0 25.0L210.0 51.0 M210.0 29.9L206.9 26.8 M210.0 29.9L213.1 26.8 M210.0 46.1L213.1 49.2 M210.0 46.1L206.9 49.2 M221.3 31.5L198.7 44.5 M217.0 34.0L218.1 29.7 M217.0 34.0L221.2 35.1 M203.0 42.0L201.9 46.3 M203.0 42.0L198.8 40.9"
          stroke="var(--ill-star)"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <circle cx="210" cy="38" r="1.8" fill="var(--gold)" />
      </g>

      {/* Four-point faceted gold & star sparkles */}
      <g className="scene-stars-top">
        <polygon points="160,12 162.2,18.2 168.5,20.5 162.2,22.8 160,29 157.8,22.8 151.5,20.5 157.8,18.2" fill="var(--gold)" />
        <polygon points="78,24 79.4,28 83.5,29.5 79.4,31 78,35 76.6,31 72.5,29.5 76.6,28" fill="var(--ill-star)" />
        <polygon points="244,20 245.4,24 249.5,25.5 245.4,27 244,31 242.6,27 238.5,25.5 242.6,24" fill="var(--gold)" />
        <circle cx="137" cy="24" r="1.5" fill="var(--ill-star)" />
        <circle cx="184" cy="26" r="1.5" fill="var(--gold)" />
      </g>
    </>
  );
}

export function HerrenSceneSvg() {
  return (
    <svg
      className="w-full max-w-[320px] h-auto block overflow-visible"
      viewBox="0 0 320 176"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Weihnachtsgrafik mit Wintertannen, Schneekristallen und Wichtelgeschenk"
    >
      <SceneBackdrop isHerren={true} />

      {/* Left Layered Nordic Pine Tree with garland swags & 4-point gold topper */}
      <g className="scene-deco-left deco-tree">
        <polygon points="68,54 87,84 68,84" fill="var(--ill-fill)" />
        <polygon points="68,72 96,110 68,110" fill="var(--ill-fill)" />
        <polygon points="68,94 104,138 68,138" fill="var(--ill-fill)" />
        <polygon points="68,54 49,84 87,84" stroke="var(--ill-primary)" strokeWidth="1.8" strokeLinejoin="round" />
        <polyline points="55,84 40,110 96,110 81,84" stroke="var(--ill-primary)" strokeWidth="1.8" strokeLinejoin="round" />
        <polyline points="48,110 32,138 104,138 88,110" stroke="var(--ill-primary)" strokeWidth="1.8" strokeLinejoin="round" />
        {/* Delicate garland drapes */}
        <path d="M 52 94 Q 68 102 84 94" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <path d="M 43 122 Q 68 132 93 122" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <rect x="63" y="138" width="10" height="16" fill="var(--ill-fill)" stroke="var(--ill-primary)" strokeWidth="1.8" />
        {/* Faceted tree topper star */}
        <polygon points="68,36 70.5,42.5 77,45 70.5,47.5 68,54 65.5,47.5 59,45 65.5,42.5" fill="var(--gold)" />
        {/* Ornaments */}
        <circle cx="57" cy="102" r="3.1" fill="var(--ill-detail)" />
        <circle cx="79" cy="126" r="3.1" fill="var(--gold)" />
        <circle cx="51" cy="128" r="2.7" fill="var(--ill-accent)" />
        <circle cx="74" cy="77" r="2.2" fill="var(--gold)" />
      </g>

      {/* Right Winter Pine + Tiny Companion Gift Box */}
      <g className="scene-deco-right deco-tree">
        <polygon points="254,70 270,96 254,96" fill="var(--ill-fill)" />
        <polygon points="254,86 277,118 254,118" fill="var(--ill-fill)" />
        <polygon points="254,106 283,140 254,140" fill="var(--ill-fill)" />
        <polygon points="254,70 238,96 270,96" stroke="var(--ill-primary)" strokeWidth="1.8" strokeLinejoin="round" />
        <polyline points="244,96 231,118 277,118 264,96" stroke="var(--ill-primary)" strokeWidth="1.8" strokeLinejoin="round" />
        <polyline points="238,118 225,140 283,140 270,118" stroke="var(--ill-primary)" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M 241 106 Q 254 113 267 106" stroke="var(--gold)" strokeWidth="1.1" strokeLinecap="round" fill="none" />
        <rect x="250" y="140" width="8" height="14" fill="var(--ill-fill)" stroke="var(--ill-primary)" strokeWidth="1.8" />
        <polygon points="254,58 255.8,62.5 260,64 255.8,65.5 254,70 252.2,65.5 248,64 252.2,62.5" fill="var(--gold)" />
        <circle cx="246" cy="129" r="2.9" fill="var(--gold)" />
        <circle cx="264" cy="111" r="2.7" fill="var(--ill-accent)" />
        <circle cx="261" cy="131" r="2.4" fill="var(--ill-detail)" />
      </g>

      <GiftBoxParts />
    </svg>
  );
}

export function DamenSceneSvg() {
  return (
    <svg
      className="w-full max-w-[320px] h-auto block overflow-visible"
      viewBox="0 0 320 176"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Weihnachtsgrafik mit Weihnachtssternen, Schneekristallen und Wichtelgeschenk"
    >
      <SceneBackdrop isHerren={false} />

      {/* Left Multi-Layered Poinsettia Botanical Wreath */}
      <g className="scene-deco-left deco-ornament">
        <circle cx="64" cy="108" r="30" stroke="var(--ill-star)" strokeWidth="1.4" strokeDasharray="3.5 3.5" />
        <circle cx="64" cy="108" r="22" stroke="var(--hairline)" strokeWidth="1" />
        {/* Secondary diagonal petals */}
        <polygon
          points="46,90 61,102 82,90 70,105 82,126 67,114 46,126 58,111"
          fill="var(--ill-fill)"
          stroke="var(--ill-star)"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        {/* Primary 4-point poinsettia star */}
        <polygon
          points="64,81 70.5,101.5 91,108 70.5,114.5 64,135 57.5,114.5 37,108 57.5,101.5"
          fill="var(--ill-fill)"
          stroke="var(--ill-primary)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="64" cy="108" r="5" fill="var(--surface)" stroke="var(--gold)" strokeWidth="1.6" />
        <circle cx="64" cy="108" r="2.2" fill="var(--gold)" />
        {/* Cardinal wreath berries */}
        <circle cx="64" cy="75" r="2.6" fill="var(--gold)" />
        <circle cx="64" cy="141" r="2.6" fill="var(--gold)" />
        <circle cx="31" cy="108" r="2.4" fill="var(--ill-accent)" />
        <circle cx="97" cy="108" r="2.4" fill="var(--ill-accent)" />
      </g>

      {/* Right Companion Poinsettia Medallion */}
      <g className="scene-deco-right deco-ornament">
        <circle cx="256" cy="114" r="23" stroke="var(--ill-star)" strokeWidth="1.4" strokeDasharray="3 3" />
        <polygon
          points="243,101 254,109 269,101 261,112 269,127 258,119 243,127 251,116"
          fill="var(--ill-fill)"
          stroke="var(--ill-star)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <polygon
          points="256,93 261.2,108.8 277,114 261.2,119.2 256,135 250.8,119.2 235,114 250.8,108.8"
          fill="var(--ill-fill)"
          stroke="var(--ill-primary)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="256" cy="114" r="3.6" fill="var(--gold)" />
        <circle cx="256" cy="88" r="2.2" fill="var(--ill-accent)" />
        <circle cx="256" cy="140" r="2.2" fill="var(--ill-accent)" />
        <circle cx="230" cy="114" r="2" fill="var(--gold)" />
        <circle cx="282" cy="114" r="2" fill="var(--gold)" />
      </g>

      <GiftBoxParts />
    </svg>
  );
}

function GiftBoxParts() {
  return (
    <>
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
        <rect x="120" y="96" width="80" height="58" rx="3" fill="var(--surface)" stroke="var(--ill-primary)" strokeWidth="2" />
        {/* Flat architectural right-half depth panel (zero gradient) */}
        <rect x="160" y="97" width="39" height="56" rx="2" fill="var(--ill-fill)" />
        {/* Crisp subtle wrapping stripes on lower box */}
        <line x1="132" y1="98" x2="132" y2="152" stroke="var(--hairline)" strokeWidth="1" />
        <line x1="143" y1="98" x2="143" y2="152" stroke="var(--hairline)" strokeWidth="1" />
        <line x1="177" y1="98" x2="177" y2="152" stroke="var(--hairline)" strokeWidth="1" />
        <line x1="188" y1="98" x2="188" y2="152" stroke="var(--hairline)" strokeWidth="1" />

        {/* Cross Ribbons */}
        <rect className="gift-ribbon-v" x="153" y="96" width="14" height="58" fill="var(--ill-accent)" />
        <rect x="120" y="119" width="80" height="12" fill="var(--ill-accent)" />
        {/* Crisp gold edge trim along ribbon center */}
        <line x1="160" y1="97" x2="160" y2="153" stroke="var(--gold)" strokeWidth="1" strokeDasharray="2 3" opacity="0.7" />
        {/* Re-stroke clean box perimeter */}
        <rect x="120" y="96" width="80" height="58" rx="3" stroke="var(--ill-primary)" strokeWidth="2" />

        {/* Lid + Layered Satin Bow + Swinging Gift Tag */}
        <g className="gift-lid">
          <rect x="114" y="79" width="92" height="17" rx="3" fill="var(--surface)" stroke="var(--ill-primary)" strokeWidth="2" />
          <rect x="160" y="80" width="45" height="15" rx="2" fill="var(--ill-fill)" />
          <rect x="153" y="79" width="14" height="17" fill="var(--ill-accent)" />
          <rect x="114" y="79" width="92" height="17" rx="3" stroke="var(--ill-primary)" strokeWidth="2" />

          {/* Flowing cut ribbon tails */}
          <path d="M 156 79 L 142 93 L 147 93 L 158 81 Z" fill="var(--ill-accent)" />
          <path d="M 164 79 L 178 93 L 173 93 L 162 81 Z" fill="var(--ill-accent)" />

          {/* Outer bow loops */}
          <path
            d="M 160 78 C 146 53, 121 58, 130 73 C 135 79, 150 78, 160 78 Z"
            fill="var(--ill-fill)"
            stroke="var(--ill-accent)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 160 78 C 174 53, 199 58, 190 73 C 185 79, 170 78, 160 78 Z"
            fill="var(--ill-fill)"
            stroke="var(--ill-accent)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Inner pleated bow loops */}
          <path
            d="M 158 77 C 149 64, 136 66, 141 74 C 144 77, 152 77, 158 77 Z"
            fill="var(--surface)"
            stroke="var(--gold)"
            strokeWidth="1.25"
          />
          <path
            d="M 162 77 C 171 64, 184 66, 179 74 C 176 77, 168 77, 162 77 Z"
            fill="var(--surface)"
            stroke="var(--gold)"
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

import { TicketMark, ZoneSparks } from './ChristmasArt';

/** Painted glass and gilt hardware. The drum stays in HTML so a number can
 * be announced just once and sized independently of the illustration. */
export function GlassOrnament({ fir }: { fir: boolean }) {
  return (
    <div className="ticket-result" id="revealedView" hidden>
      <div className="bauble">
        <svg className="glass" viewBox="0 0 300 300" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="gilt" x1="0" x2="1" y2=".22">
              <stop stopColor="#854e29"/><stop offset=".08" stopColor="#e4a344"/>
              <stop offset=".23" stopColor="#fff4b6"/><stop offset=".37" stopColor="#d78a37"/>
              <stop offset=".62" stopColor="#ffdc82"/><stop offset=".77" stopColor="#fffbd7"/>
              <stop offset=".92" stopColor="#e7a44d"/><stop offset="1" stopColor="#97531f"/>
            </linearGradient>
            <radialGradient id="opal" cx=".49" cy=".46" r=".55" fx=".38" fy=".3">
              <stop stopColor="#fffdf3"/><stop offset=".51" stopColor="#fffaf0"/>
              <stop offset=".78" stopColor="var(--stock)"/>
              <stop offset=".905" stopColor="var(--ill-primary)"/>
              <stop offset=".966" stopColor="var(--paper)"/><stop offset="1" stopColor="var(--print)"/>
            </radialGradient>
            <linearGradient id="crystal" x2=".28" y2="1">
              <stop stopColor="white"/><stop offset=".55" stopColor="white" stopOpacity=".4"/>
              <stop offset="1" stopColor="white" stopOpacity="0"/>
            </linearGradient>
            <clipPath id="globe"><circle cx="150" cy="150" r="141"/></clipPath>
          </defs>
          <circle cx="150" cy="-23" r="13" stroke="url(#gilt)" strokeWidth="5"/>
          <path d="M124 12v-23q0-5 5-5h42q5 0 5 5v23" fill="url(#gilt)" stroke="#fff1ba" strokeWidth="1.5"/>
          <path d="M131-10V5m8-15V5m8-15V5m8-15V5m8-15V5m8-15V5" stroke="#8f4e18" strokeOpacity=".44" strokeWidth="2"/>
          <circle cx="150" cy="150" r="147.5" fill="url(#opal)" stroke="url(#gilt)" strokeWidth="4.3"/>
          <g clipPath="url(#globe)">
            <path d="M-1 214 27 184 65 220 87 209 128 241 166 248 219 212 235 220 276 179 315 230V340H0Z"
              fill="var(--paper)" opacity=".17"/>
            <path d="M20 264Q62 198 127 242T282 215L300 318H0Z" fill="white" opacity=".8"/>
            <path d="M0 224Q51 267 119 257T300 223L300 306H0Z" fill="var(--paper-stripe)" opacity=".24"/>
            <path d="M47 246Q82 290 187 253T267 249L240 308H81Z" fill="#fffffc" opacity=".73"/>
            <path d="M-4 143Q38 99 129 118T308 65L285-38H28Z" fill="url(#crystal)" opacity=".65"/>
          </g>
          <circle cx="150" cy="150" r="140" stroke="#fffef0" strokeWidth="1.6"/>
          <circle cx="150" cy="150" r="133" stroke="#ba802b" strokeOpacity=".65" strokeDasharray=".6 6.2" strokeWidth="2.1" strokeLinecap="round"/>
          <path d="M26 114Q39 50 112 26Q50 58 26 114M260 205Q245 247 195 269Q229 249 260 205"
            fill="white"/>
          <ellipse cx="70" cy="56" rx="18" ry="7" transform="rotate(-38 70 56)" fill="white" opacity=".97"/>
          <path d="M119 46H131M169 46H181" stroke="#b4853b" strokeWidth="1.8" strokeLinecap="round"/>
          <g transform="translate(150 46) scale(1.05)" color="var(--print)">
            <TicketMark fir={fir} inset="#fff4d8"/>
          </g>
          <path d="M89 220Q150 239 211 220" stroke="#ac7830" strokeWidth="1.4"/>
          <path d="M150 218 153 226 161 229 153 232 150 240 147 232 139 229 147 226Z" fill="#b88038"/>
        </svg>
        <div className="number-caption">Deine Losnummer</div>
        <div className="number-window" aria-hidden="true">
          <div className="number-tick" id="numberReel" />
          <div className="big-number" id="bigNumber" data-testid="big-ticket-number" />
        </div>
        <div className="glass-shine" aria-hidden="true" />
      </div>
      <ZoneSparks />
    </div>
  );
}

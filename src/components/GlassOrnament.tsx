import { TicketMark, ZoneSparks } from './ChristmasArt';

/** Painted glass and gilt hardware. The drawn numerals and their particles
 * share the 300-unit coordinate system of the glass. */
export function GlassOrnament({ fir }: { fir: boolean }) {
  return (
    <div className="ticket-result" id="revealedView" hidden>
      <div className="hanger">
        <span className="thread" aria-hidden="true" />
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
              <linearGradient id="enamel" x1="0" x2=".28" y1="0" y2="1">
                <stop stopColor="var(--paper-shade)"/>
                <stop offset=".38" stopColor="var(--paper)"/>
                <stop offset=".68" stopColor="var(--print)"/>
                <stop offset="1" stopColor="var(--deep)"/>
              </linearGradient>
              <linearGradient id="crystal" x2=".28" y2="1">
                <stop stopColor="white"/><stop offset=".55" stopColor="white" stopOpacity=".4"/>
                <stop offset="1" stopColor="white" stopOpacity="0"/>
              </linearGradient>
              <clipPath id="globe"><circle cx="150" cy="150" r="141"/></clipPath>
            </defs>
            <circle cx="150" cy="-23" r="13" stroke="url(#gilt)" strokeWidth="5"/>
            <path d="M124 12v-23q0-5 5-5h42q5 0 5 5v23" fill="url(#gilt)" stroke="#fff1ba" strokeWidth="1.5"/>
            <path d="M124-10h52M123-4h54" stroke="url(#gilt)" strokeWidth="4" strokeLinecap="round"/>
            <path d="M131-10V5m8-15V5m8-15V5m8-15V5m8-15V5m8-15V5" stroke="#8f4e18" strokeOpacity=".44" strokeWidth="2"/>
            <circle cx="150" cy="150" r="147.5" fill="url(#opal)" stroke="url(#gilt)" strokeWidth="4.3"/>
            <g clipPath="url(#globe)">
              <path d="M-1 214 27 184 65 220 87 209 128 241 166 248 219 212 235 220 276 179 315 230V340H0Z"
                fill="var(--paper)" opacity=".17"/>
              <path d="M20 264Q62 198 127 242T282 215L300 318H0Z" fill="white" opacity=".8"/>
              <path d="M0 224Q51 267 119 257T300 223L300 306H0Z" fill="var(--paper-stripe)" opacity=".24"/>
              <g opacity=".83">
                <path d="M27 243 71 221 98 246 123 241 140 260 158 249 175 253 222 229 263 242V279H27Z" fill="var(--shade)" opacity=".67"/>
                <g transform="translate(82 252) scale(.25)"><use href="#chalet"/></g>
                <g transform="translate(100 248) scale(.32)"><use href="#chalet"/></g>
                <g transform="translate(166 257) scale(.24)"><use href="#lodge"/></g>
                <g transform="translate(183 248) scale(.31)"><use href="#chalet"/></g>
                <path d="M123 245V267H133V245Z" fill="var(--house)"/>
                <path d="M121 245 128 224 135 245Z" fill="var(--deep)" stroke="white" strokeWidth="1.2"/>
                <circle cx="128" cy="250" r="2.65" fill="#ffdb7d" stroke="var(--deep)" strokeWidth=".8"/>
                <use href="#glint" x="128" y="224" fill="#e69f36" transform="translate(64 112) scale(.5)"/>
                <path d="M59 261Q121 252 144 261T244 251L227 285H70Z" fill="var(--snow)"/>
              </g>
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
            <path d="M99 215Q150 224 201 215" stroke="#ac7830" strokeWidth="1.4"/>
            <path d="M150 211 153 217 159 220 153 222 150 229 147 222 141 220 147 217Z" fill="#b88038"/>
          </svg>
          <div className="number-caption">Deine Losnummer</div>
          <div className="number-window" id="bigNumber" data-testid="big-ticket-number" aria-hidden="true">
            <svg className="figures" viewBox="0 0 300 300" fill="url(#enamel)" fillRule="evenodd">
              <use className="figure-shadow" href="#figure-ink" />
              <g id="figure-ink" />
            </svg>
            <canvas className="figure-dust" />
            <span className="ticket-sr" />
          </div>
          <div className="glass-shine" aria-hidden="true" />
          <button className="swing-handle" type="button" aria-label="Kugel schwingen lassen" hidden />
        </div>
      </div>
      <ZoneSparks />
    </div>
  );
}

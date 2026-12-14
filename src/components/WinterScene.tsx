import { TicketMark } from './ChristmasArt';

/** The central 480 units frame the parcel. The mountain range continues past both
 * edges so landscape phones and desktops see more of the valley. */
function VillageDefs() {
  return (
    <defs>
      <radialGradient id="lantern">
        <stop stopColor="#ffe7ad" stopOpacity=".95" />
        <stop offset=".32" stopColor="#ffba58" stopOpacity=".45" />
        <stop offset="1" stopColor="#ff932c" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="window" x2="0" y2="1">
        <stop stopColor="#fff5c8"/><stop offset="1" stopColor="#ffad46"/>
      </linearGradient>
      <linearGradient id="peaks" x2="0" y2="1">
        <stop stopColor="var(--mountain)"/><stop offset="1" stopColor="#243554"/>
      </linearGradient>
      <linearGradient id="drift" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="226" y2="423">
        <stop stopColor="var(--snow)"/><stop offset=".23" stopColor="var(--ice)"/>
        <stop offset=".52" stopColor="#354974"/><stop offset=".9" stopColor="#0d1932"/><stop offset="1" stopColor="#0b152d"/>
      </linearGradient>
      <radialGradient id="snow-light">
        <stop stopColor="#fff0cf" stopOpacity=".9"/><stop offset="1" stopColor="var(--snow)" stopOpacity="0"/>
      </radialGradient>
      <path id="glint" d="M0 -9Q1 -1 7 0Q1 1 0 9Q-1 1 -7 0Q-1 -1 0 -9Z" />
      <g id="pane">
        <rect width="8" height="12" rx="1" fill="url(#window)" />
        <path stroke="#633941" strokeWidth="1" d="M4 0v12M0 5h8"/>
        <path stroke="var(--snow)" strokeWidth="1.8" strokeLinecap="round" d="M-1 12h10"/>
      </g>
      <g id="distant-house">
        <path d="M0 0 22-24 43 0v42H0z" fill="#354566"/>
        <path d="M22-24H50L70 0V42H42V0Z" fill="#1b2c4b"/>
        <path d="M0 0 22-24H50L70 0M22-24 43 0" stroke="var(--snow)" strokeWidth="4"/>
        <path d="M8 6h7v10H8zm18 0h7v10h-7zm23 0h6v10h-6zM8 25h7v10H8zm18 0h7v10h-7z" fill="#ffe2a6"/>
      </g>
      <g id="chalet">
        <path d="M4 0h62v44H4zM49-28h7v21h-7z" fill="#192741"/>
        <path d="M3 0 21-22 39 0v44H3z" fill="var(--house)"/>
        <path d="M0 2 21-25 43 2h28L50-25H21" fill="var(--shade)" stroke="#19253d" strokeWidth="4" strokeLinejoin="round"/>
        <path d="M0 0 21-25H50L70 0M21-25 42 0M49-28h8" stroke="var(--snow)" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 0V-8M6 4h30M6 22h30M11 4v18M31 4v18" stroke="#1b2647" strokeWidth="1.6"/>
        <circle cx="21" cy="-7" r="3" fill="#ffdd90"/>
        <use href="#pane" x="17" y="6"/><use href="#pane" x="45" y="5"/><use href="#pane" x="56" y="5"/>
        <use href="#pane" x="6" y="25"/><use href="#pane" x="28" y="25"/><use href="#pane" x="45" y="25"/>
        <path d="M16 42V31a5 5 0 0 1 10 0v11" fill="#17243d"/>
        <circle cx="22" cy="19" r="25" fill="url(#lantern)" opacity=".34" />
      </g>
      <g id="lodge">
        <path d="M1 0 42-26 83 0v38H1Z" fill="#222e49"/>
        <path d="M8 3H76V36H8Z" fill="var(--house)"/>
        <path d="M-3 0 42-30 87 0Z" fill="#19243d"/>
        <path d="M-3 0 42-30 87 0" stroke="var(--snow)" strokeWidth="5" strokeLinejoin="round"/>
        <use href="#pane" x="16" y="6"/><use href="#pane" x="60" y="6"/>
        <use href="#pane" x="31" y="6"/><use href="#pane" x="45" y="6"/>
        <path d="M4 23H80V30H4Z" fill="#1c2a43"/>
        <path d="M4 23H80" stroke="var(--snow)" strokeWidth="2"/>
        <circle cx="42" cy="-11" r="4" fill="#ffd288"/>
      </g>
      <g id="lamp">
        <path d="M0 0v35M-5 35h10" stroke="#182341" strokeWidth="2.7"/>
        <circle r="22" fill="url(#lantern)"/>
        <path d="M-5-6H5L3 5H-3Z" fill="#ffecb3" stroke="#372b39" strokeWidth="1.6"/>
        <path d="M-7-6 0-13 7-6Z" fill="#223251"/>
        <path d="M-6-7 0-12 6-7" stroke="#e2efff" strokeWidth="2" strokeLinecap="round"/>
      </g>
      <g id="ridge">
        <path d="M0 176 85 102 111 108 171 42 220 88 251 69 311 137 376 119 480 176V300H0Z" fill="url(#peaks)"/>
        <path d="M0 176 85 102 111 108 171 42 220 88 251 69 311 137 251 90 241 108 217 98 231 130 170 69 163 95 150 89 139 121 130 112 74 157 93 122Z" fill="var(--shade)"/>
        <path d="M171 42 157 74 147 78 117 103ZM171 42 207 90 183 74 181 62ZM251 69 274 104 249 83 234 88Z" fill="var(--snow)" opacity=".84"/>
      </g>
    </defs>
  );
}

function Valley() {
  return (
    <>
      <g className="scene-stars-top">
        <g className="crescent">
          <circle r="54" fill="url(#lantern)" opacity=".34"/>
          <path d="M6-18A19 19 0 1 0 18 7 18 18 0 0 1 6-18" fill="#fff1bc"/>
        </g>
        {[[82,61,1],[142,38,.56],[347,92,.71],[61,110,.48],[315,35,.45],[438,112,.53],[-80,84,.8],[534,68,.7]].map(([x,y,s]) =>
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><use className="twinkle" href="#glint" fill="#ffe1a3"/></g>
        )}
      </g>
      <g className="mountains">
        <use href="#ridge" x="-480" y="7" />
        <use href="#ridge" transform="translate(-60 42) scale(.96)" />
        <use href="#ridge" transform="translate(540 50) scale(-1 .86)" />
        <use href="#ridge" transform="translate(760 16) scale(-1 1.06)"/>
        <use href="#ridge" x="759"/>
        <path d="M-1400 178Q-176 84 78 151L277 210Q423 97 695 149T1880 167V305H-1400Z" fill="#253556"/>
        <path d="M-1400 148Q-75 102 150 183L249 237 419 162Q840 83 1880 186V295H-1400Z" fill="#172645"/>
      </g>
      <g className="village-far" opacity=".8">
        {Array.from({ length: 35 }, (_, i) =>
          <use key={i} className={i < 9 || i > 24 ? "outskirts" : undefined} href="#distant-house" transform={`translate(${i * 43 - 493} ${170 + i * 19 % 23}) scale(${.54 + (i % 3) * .14})`}/>
        )}
      </g>
      <path d="M-1500 200Q-162 161 78 190T481 186T1980 174V335H-1500Z" fill="var(--shade)"/>
      <g className="village-left">
        <g className="outskirts">
          <use href="#lodge" transform="translate(-312 178) scale(.93)"/>
          <use href="#chalet" transform="translate(-254 182) scale(.89)"/>
          <use href="#lamp" transform="translate(-174 183) scale(.75)"/>
          <use href="#lodge" transform="translate(-137 202) scale(1.18)"/>
          <use href="#chalet" transform="translate(-45 196) scale(1.07)"/>
        </g>
        <use href="#chalet" transform="translate(98 180) scale(.96)"/>
        <use href="#chalet" transform="translate(20 188) scale(1.33)"/>
        <use href="#chalet" transform="translate(86 216) scale(.8)"/>
        <use href="#lamp" transform="translate(57 214) scale(.95)"/>
      </g>
      <g className="village-right">
        <path d="M369 149h34v88h-34z" fill="#1d2841"/>
        <path d="M369 149h25v88h-25z" fill="var(--house)"/>
        <path d="M363 150 385 97 407 150Z" fill="#283854" stroke="var(--snow)" strokeWidth="3" strokeLinejoin="round"/>
        <path d="M385 97 393 150H405Z" fill="var(--shade)"/>
        <path d="M385 85V103" stroke="#efc271" strokeWidth="1.6"/>
        <use href="#glint" transform="translate(385 86) scale(.62)" fill="#ffde88"/>
        <circle cx="381.5" cy="164" r="9" fill="#ffe6aa" stroke="#382a41" strokeWidth="2"/>
        <path d="M381.5 157v7l5 2" stroke="#4f3840" strokeWidth="1.8"/>
        <use href="#pane" x="377" y="180"/>
        <use href="#chalet" transform="translate(320 195) scale(.82)"/>
        <use href="#chalet" transform="translate(396 189) scale(1.28)"/>
        <use href="#chalet" transform="translate(352 219) scale(.71)"/>
        <g className="outskirts">
          <use href="#lodge" transform="translate(472 186) scale(1.03)"/>
          <use href="#lamp" transform="translate(562 198) scale(.69)"/>
          <use href="#chalet" transform="translate(639 181) scale(-.84 .84)"/>
          <use href="#lodge" transform="translate(666 195) scale(.62)"/>
          <use href="#lamp" transform="translate(721 192) scale(.57)"/>
        </g>
        <use href="#lamp" transform="translate(425 204) scale(.91)"/>
      </g>
      <path d="M-1400 211Q-511 155-240 203T61 235T300 240Q404 211 513 224Q688 197 835 211T1880 155V355H-1400Z" fill="var(--shade)"/>
      <path d="M-1400 240Q-636 225-407 202T-65 239Q-13 228 83 246T342 241Q461 217 554 235Q711 189 859 215T1880 220V425H-1400Z" fill="url(#drift)"/>
      <path d="M-104 245Q38 229 164 287Q48 252 -104 245M584 249Q434 226 322 277Q460 252 584 249" fill="var(--snow)" opacity=".6"/>
      <g className="window-lights">
        {[[26,207],[455,218],[108,197],[378,191],[63,180],[404,211],[90,220],[355,209],[51,205],[381,163]].map(([x,y],i) =>
          <circle key={x} cx={x} cy={y} r={i===9?28:21} fill="url(#lantern)" style={{opacity:`clamp(0, (var(--k,0) * 10 - ${i}) * .82, .82)`}}/>
        )}
      </g>
      <ellipse cx="240" cy="282" rx="156" ry="28" fill="url(#snow-light)"/>
      <ellipse className="parcel-shadow" cx="240" cy="284" rx="104" ry="10" fill="#152744" opacity=".56"/>
    </>
  );
}

function WrapDefs() {
  return (
    <defs>
      <linearGradient id="wrap" x2="1" y2=".16">
        <stop stopColor="var(--paper-shade)"/><stop offset=".13" stopColor="var(--paper)"/>
        <stop offset=".47" stopColor="var(--paper-stripe)"/><stop offset=".88" stopColor="var(--paper)"/>
        <stop offset="1" stopColor="var(--paper-shade)"/>
      </linearGradient>
      <linearGradient id="silk">
        <stop stopColor="#af5e2e"/><stop offset=".09" stopColor="#ffc970"/><stop offset=".38" stopColor="#fff3ba"/>
        <stop offset=".71" stopColor="#ffc96b"/><stop offset="1" stopColor="#c47b3c"/>
      </linearGradient>
      <linearGradient id="satin" x2=".14" y2="1">
        <stop stopColor="#fff5c7"/><stop offset=".38" stopColor="#ffda82"/><stop offset=".78" stopColor="#ec9a48"/><stop offset="1" stopColor="#ab5724"/>
      </linearGradient>
      <radialGradient id="light-well">
        <stop stopColor="#fffce1"/><stop offset=".24" stopColor="#ffdb7a" stopOpacity=".84"/>
        <stop offset=".61" stopColor="#ffb951" stopOpacity=".28"/><stop offset="1" stopColor="#ffac41" stopOpacity="0"/>
      </radialGradient>
      <pattern id="star-paper" width="32" height="32" patternUnits="userSpaceOnUse">
        <use href="#glint" transform="translate(9 9) scale(.6)" fill="#fff6de"/>
        <circle cx="25" cy="25" r="1.6" fill="#fff6de"/>
        <circle cx="25" cy="9" r="1" fill="#fff6de"/>
      </pattern>
    </defs>
  );
}

function Parcel({ fir }: { fir: boolean }) {
  return (
    <g className="parcel-sway">
      <g className="scene-gift">
        <ellipse className="box-light" cx="240" cy="171" rx="145" ry="100" fill="url(#light-well)"/>
        <g className="gift-rays" fill="url(#satin)">
          <path d="M212 180 147 104 225 180 197 61 239 179 246 39 253 177 308 77 268 180 345 112 281 180Z" opacity=".4"/>
        </g>
        <g className="burst-stars" fill="#fff0b7">
          <use href="#glint" x="178" y="104"/><use href="#glint" x="291" y="71"/><use href="#glint" x="318" y="123"/>
        </g>
        <g className="parcel-base">
          <path d="M145 169H335V276L330 283H151L145 276Z" className="parcel-depth" fill="var(--paper-shade)"/>
          <rect x="144" y="164" width="192" height="121" rx="7" fill="url(#wrap)" stroke="var(--paper-edge)" strokeWidth="2"/>
          <rect x="146" y="172" width="188" height="111" rx="6" fill="url(#star-paper)" opacity=".38"/>
          <path d="M145 218H335V242H145Z" fill="url(#satin)"/>
          <path className="gift-ribbon-v" d="M222 167H258V285H222Z" fill="url(#silk)"/>
          <path d="M227 174V283M253 174V283" stroke="#af6125" strokeWidth="1.1" strokeDasharray="2 3" opacity=".6"/>
          <rect x="145" y="168" width="190" height="16" fill="#2b142f" opacity=".22" rx="4"/>
          <rect x="146" y="163" width="188" height="10" fill="#fff1b7" rx="5" className="box-light"/>
        </g>
        <g className="gift-lid">
          <rect x="133" y="137" width="214" height="36" rx="6" fill="url(#wrap)" stroke="var(--paper-edge)" strokeWidth="2.5"/>
          <path d="M222 137H258V173H222Z" fill="url(#silk)"/>
          <path d="M137 142H343" stroke="#fff9ed" strokeOpacity=".36" strokeWidth="2"/>
          <g className="bow">
            {[-1, 1].map(side => (
              <g key={side} transform={`translate(240 136) scale(${side} 1)`}>
                <path d="M-1-2C26-23 32-49 61-46Q80-45 78-22C77-4 48 4 0 1Z" fill="url(#satin)" stroke="#ffdf91" strokeWidth="2"/>
                <path d="M11-1Q56-33 70-22Q82-7 49-3Z" fill="#a75121"/>
                <path d="M9 0Q42 2 57 19L46 18 44 31Q27 11 -1 6Z" fill="url(#satin)"/>
                <path d="M13-7Q52-43 72-29" stroke="#fff7c0" strokeOpacity=".82" strokeWidth="2.3" strokeLinecap="round"/>
              </g>
            ))}
            <rect x="223" y="121" width="34" height="25" rx="9" fill="url(#silk)" stroke="#ffc46b" strokeWidth="1.6"/>
          </g>
          <g className="gift-tag-swing">
            <path d="M251 139Q270 147 299 166" stroke="#ffdb8d" strokeWidth="2.5" />
            <g transform="translate(299 166) rotate(18)">
              <path d="M-15 9 -7 0H7L15 9V43H-15Z" fill="#18203a" stroke="#ffdb8d" strokeWidth="2.4" strokeLinejoin="round"/>
              <circle cy="6" r="2" fill="#ffdc90"/>
              <g transform="translate(0 25)" color="var(--gold)"><TicketMark fir={fir} inset="#18203a" /></g>
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

export function WinterSceneSvg({ fir }: { fir: boolean }) {
  return (
    <>
    <svg className="christmas-svg" viewBox="0 0 480 380" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <VillageDefs />
      <Valley />
    </svg>
    <svg className="gift-plane" viewBox="0 0 480 380" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <WrapDefs />
      <Parcel fir={fir} />
    </svg>
    </>
  );
}

import { projectParcel } from '../guest/parcelProjection';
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
      <linearGradient id="foothills" x2="0" y2="1">
        <stop stopColor="#2b4165"/><stop offset=".46" stopColor="#152540"/>
      </linearGradient>
      <linearGradient id="drift" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="226" y2="423">
        <stop stopColor="var(--snow)"/><stop offset=".23" stopColor="var(--ice)"/>
        <stop offset=".52" stopColor="#354974"/><stop offset=".9" stopColor="#0d1932"/><stop offset="1" stopColor="#0b152d"/>
      </linearGradient>
      <radialGradient id="ground-shadow">
        <stop stopColor="#1b163b" stopOpacity=".91"/><stop offset=".57" stopColor="#1c2a57" stopOpacity=".64"/>
        <stop offset="1" stopColor="#112956" stopOpacity="0"/>
      </radialGradient>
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
        <path d="M-1400 145Q-472 72 -326 149T-21 143Q58 142 150 183L249 237 419 162Q519 118 664 139T983 107L1880 186V295H-1400Z" fill="url(#foothills)"/>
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
      <ellipse className="parcel-shadow" cx="240" cy="284" rx="155" ry="24" fill="url(#ground-shadow)"/>
      <ellipse className="foot-light" cx="240" cy="285" rx="196" ry="30" fill="url(#light-well)"/>
    </>
  );
}

function WrapDefs() {
  return (
    <defs>
      <linearGradient id="wrap" x2=".95" y2=".43">
        <stop stopColor="var(--deep)"/><stop offset=".045" stopColor="var(--paper-shade)"/>
        <stop offset=".16" stopColor="var(--paper)"/><stop offset=".32" stopColor="var(--paper-stripe)"/>
        <stop offset=".61" stopColor="var(--paper)"/><stop offset=".92" stopColor="var(--paper-shade)"/>
        <stop offset="1" stopColor="var(--deep)"/>
      </linearGradient>
      <linearGradient id="foil" x2="1" y2=".12">
        <stop stopColor="#ffe59e"/><stop offset=".35" stopColor="#fffcce"/>
        <stop offset=".65" stopColor="#e59335"/><stop offset="1" stopColor="#ffeea2"/>
      </linearGradient>
      <linearGradient id="paper-rim" x2=".26" y2="1">
        <stop stopColor="#fffcdd"/><stop offset=".43" stopColor="var(--paper-edge)"/>
        <stop offset=".76" stopColor="var(--paper-stripe)"/><stop offset="1" stopColor="var(--paper-edge)"/>
      </linearGradient>
      <linearGradient id="polish" x2=".8" y2=".35">
        <stop stopColor="#fffae1" stopOpacity="0"/><stop offset=".45" stopColor="#fff5c3" stopOpacity=".09"/>
        <stop offset=".57" stopColor="#fffce1" stopOpacity=".59"/>
        <stop offset=".61" stopColor="white" stopOpacity=".24"/><stop offset="1" stopColor="white" stopOpacity="0"/>
      </linearGradient>
      <clipPath id="parcel-edge"><rect width="174" height="109"/></clipPath>
      <clipPath id="lid-edge"><rect width="188" height="37"/></clipPath>
      <radialGradient id="knot-shadow">
        <stop stopColor="#370e22" stopOpacity=".75"/><stop offset="1" stopColor="#210522" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id="lid-surface" x2=".26" y2="1">
        <stop stopColor="var(--paper)"/><stop offset=".45" stopColor="var(--paper-stripe)"/>
        <stop offset="1" stopColor="var(--paper-edge)"/>
      </linearGradient>
      <linearGradient id="side-wrap" x2=".9" y2=".8">
        <stop stopColor="var(--paper-shade)"/><stop offset=".76" stopColor="var(--paper)"/>
        <stop offset="1" stopColor="var(--paper-shade)"/>
      </linearGradient>
      <linearGradient id="fold-shadow" x2="0" y2="1">
        <stop stopColor="#120e30" stopOpacity=".5"/><stop offset="1" stopColor="#130723" stopOpacity="0"/>
      </linearGradient>
      <linearGradient id="silk">
        <stop stopColor="#783014"/><stop offset=".035" stopColor="#ffdf80"/><stop offset=".08" stopColor="#ba591e"/>
        <stop offset=".24" stopColor="#ffc152"/><stop offset=".42" stopColor="#fff8b6"/>
        <stop offset=".64" stopColor="#ffda76"/><stop offset=".87" stopColor="#d87a1e"/>
        <stop offset=".96" stopColor="#ffdb6b"/><stop offset="1" stopColor="#8c3d12"/>
      </linearGradient>
      <linearGradient id="satin" x2=".04" y2="1">
        <stop stopColor="#f3932a"/><stop offset=".04" stopColor="#ffeb92"/>
        <stop offset=".29" stopColor="#fff6bb"/><stop offset=".58" stopColor="#ffcc57"/>
        <stop offset=".85" stopColor="#cc6115"/><stop offset=".93" stopColor="#ffab31"/><stop offset="1" stopColor="#913704"/>
      </linearGradient>
      <linearGradient id="curl" x2=".87" y2=".52">
        <stop stopColor="#ab4314"/><stop offset=".21" stopColor="#ff982d"/><stop offset=".43" stopColor="#fff7b2"/>
        <stop offset=".62" stopColor="#ffd358"/><stop offset=".89" stopColor="#e16b16"/><stop offset="1" stopColor="#aa3b0d"/>
      </linearGradient>
      <linearGradient id="fold" x2=".83" y2=".21">
        <stop stopColor="#ffd473"/><stop offset=".42" stopColor="#b45524"/><stop offset=".72" stopColor="#5f1c0c"/><stop offset="1" stopColor="#c86327"/>
      </linearGradient>
      <radialGradient id="light-well">
        <stop stopColor="#fffce1"/><stop offset=".24" stopColor="#ffdb7a" stopOpacity=".84"/>
        <stop offset=".61" stopColor="#ffb951" stopOpacity=".28"/><stop offset="1" stopColor="#ffac41" stopOpacity="0"/>
      </radialGradient>
      <radialGradient id="inside">
        <stop stopColor="#fffcda"/><stop offset=".74" stopColor="#ffd980"/><stop offset="1" stopColor="#ed9232"/>
      </radialGradient>
      <pattern id="star-paper" width="48" height="48" patternUnits="userSpaceOnUse">
        <path d="M12 3 13.45 10.55 21 12 13.45 13.45 12 21 10.55 13.45 3 12 10.55 10.55Z" fill="url(#foil)"/>
        <path d="M8 8 16 16M8 16 16 8" stroke="#fff4bc" strokeWidth="1.15"/>
        <use href="#glint" transform="translate(36 36) scale(.54)" fill="#fff5c4"/>
        <circle cx="36" cy="12" r="1.5" fill="#fff1bc"/>
        <circle cx="12" cy="36" r="1.1" fill="#fff3cd"/>
        <circle cx="26" cy="25" r=".75" fill="#fff3cd"/>
      </pattern>
    </defs>
  );
}

function SilkBow({ fir }: { fir: boolean }) {
  return (
    <>
      <ellipse cx="240" cy="135" rx="76" ry="15" fill="url(#knot-shadow)" />
      <g className="bow">
        <path d="M233 134Q186 133 170 165L185 162L190 175Q206 147 234 141" fill="#431735" opacity=".27"/>
        <path d="M238 134C211 122 173 134 155 167L176 160L184 176Q207 142 241 140" fill="url(#satin)" stroke="#ffdb7c"/>
        <path d="M232 135Q196 134 162 163Q197 129 232 135" fill="#fff3b1"/>
        <path d="M239 136Q194 141 184 174L179 160Q201 137 239 136" fill="url(#curl)"/>
        <path d="M240 132Q291 115 320 145L304 144L302 156Q280 133 238 140" fill="url(#curl)"/>
        <path d="M247 133Q288 122 308 141Q288 128 247 133" fill="#ffefac"/>
        <g transform="translate(239 133)">
          <g className="loop-left">
            <path d="M-1 1C-35-9-98-3-88-39C-74-84-39-65-22-35Z" fill="url(#curl)" stroke="#ffe096" strokeWidth="1.8"/>
            <path d="M-85-39C-73-76-42-67-26-35C-46-66-72-68-85-39" fill="#fffacc"/>
            <path d="M-8-4C-32-12-85-7-84-30C-78-51-40-21-8-4Z" fill="url(#fold)"/>
            <path d="M-80-32Q-75-45-49-32M-56-50Q-36-44-13-15" stroke="#fff4be" strokeWidth="2" strokeLinecap="round"/>
            <path d="M-79-22C-68-10-27-10-13-4Q-78-7-79-22" fill="#ef892b"/>
          </g>
          <g className="loop-right">
            <path d="M-7 0C16-40 62-78 78-36C95-1 39-1-7 0Z" fill="url(#curl)" stroke="#ffe196" strokeWidth="1.7"/>
            <path d="M14-10Q57-55 76-29Q63-61 14-10" fill="#ffab36"/>
            <path d="M5-3C36-17 68-45 74-25C78-7 38-1 5-3Z" fill="url(#fold)"/>
            <path d="M15-8C45-27 68-39 73-25M20-26C40-49 57-47 62-42" stroke="#fff2b3" strokeWidth="2" strokeLinecap="round"/>
            <path d="M13-2Q70-6 74-23Q75-6 13-2" fill="#fc9429"/>
          </g>
          <path d="M-16-9Q-14-19 10-15Q18-14 16 6Q14 13-13 9Q-18 7-16-9Z" fill="url(#silk)" stroke="#ffda87" strokeWidth="1.5"/>
          <path d="M-10-11Q-2-14 8-11" stroke="#fffbc9" strokeWidth="2" strokeLinecap="round"/>
          <path d="M-12 6Q-3 10 13 5Q-1 5 -12 6" fill="#b05a1d"/>
          <use className="silk-glint" href="#glint" x="-9" y="-11" fill="#fffdeb"/>
        </g>
      </g>
      <g className="gift-tag-swing">
        <path d="M250 138Q274 144 288 168" stroke="#6b3724" strokeWidth="3.3"/>
        <path d="M250 137Q274 143 288 167" stroke="#ffe995" strokeWidth="2"/>
        <g transform="translate(289 163) rotate(16)">
          <path d="M-13 12 -5 3H7L16 11V45H-13Z" fill="#140f28" opacity=".3"/>
          <path d="M-14 9 -6 0H6L14 9V41H-14Z" fill="var(--deep)" stroke="url(#foil)" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M-11 12V38H11V12" stroke="#ffd577" strokeWidth=".75" opacity=".6"/>
          <circle cy="6" r="2" fill="#ffdc90"/>
          <g transform="translate(0 24)" color="var(--gold)"><TicketMark fir={fir} inset="#18203a" /></g>
        </g>
      </g>
    </>
  );
}

function Parcel({ fir }: { fir: boolean }) {
  const { box, lid } = projectParcel(0, 0);
  return (
    <g className="parcel-sway">
      <g className="backlight">
        <ellipse cx="240" cy="178" rx="183" ry="157" fill="url(#light-well)"/>
      </g>
      <g className="scene-gift">
        <g className="box-side" transform={box.right}>
          <rect width="124" height="109" fill="url(#side-wrap)"/>
          <rect width="124" height="109" fill="url(#star-paper)" opacity=".5"/>
          <path d="M0 43H124V66H0Z" fill="url(#satin)"/>
          <rect x="46" width="32" height="109" fill="url(#silk)"/>
          <rect width="124" height="109" fill="#171133" opacity=".29"/>
          <rect width="124" height="26" fill="url(#fold-shadow)"/>
          <path d="M124 0V109H0" stroke="url(#paper-rim)" strokeWidth="1.7"/>
        </g>
        <g className="box-front" transform={box.front}>
          <rect width="174" height="109" fill="url(#wrap)"/>
          <rect width="174" height="109" fill="url(#star-paper)" opacity=".65"/>
          <path d="M0 44H174V69H0Z M68 0V109H107V0Z" fill="#22092e" opacity=".34"/>
          <path d="M0 43H174V66H0Z" fill="url(#satin)"/>
          <path d="M2 46H172M2 62H172" stroke="#a8611a" strokeWidth="1" opacity=".63" strokeDasharray="2 2"/>
          <path d="M2 47H172" stroke="#fffbd4" strokeWidth="1"/>
          <rect x="70" width="34" height="109" fill="url(#silk)"/>
          <path d="M75 0V109M99 0V109" stroke="#a64d19" strokeWidth="1.1" strokeDasharray="2 3" opacity=".56"/>
          <g clipPath="url(#parcel-edge)">
            <path className="reflection" d="M0-5H90V115H0Z" fill="url(#polish)"/>
          </g>
          <rect width="174" height="25" fill="url(#fold-shadow)"/>
          <path d="M0 0V109H174V0" stroke="url(#paper-rim)" strokeWidth="1.45"/>
        </g>
        <g className="box-top" transform={box.top}>
          <rect width="174" height="124" fill="url(#inside)" stroke="#fff4c2" strokeWidth="3"/>
        </g>
        <ellipse className="box-light" cx="240" cy="161" rx="146" ry="99" fill="url(#light-well)"/>
        <g className="gift-rays" fill="url(#satin)">
          <path d="M212 167 144 83 225 166 188 52 239 168 246 39 253 167 308 77 268 169 345 112 281 169Z" opacity=".54"/>
        </g>
        <g className="burst-stars" fill="#fff0b7">
          <use href="#glint" x="170" y="106"/><use href="#glint" x="287" y="64"/><use href="#glint" x="316" y="119"/>
        </g>
        <g className="gift-lid">
          <g className="lid-side" transform={lid.right}>
            <rect width="138" height="37" fill="url(#side-wrap)"/>
            <rect x="53" width="32" height="37" fill="url(#silk)"/>
            <rect width="138" height="37" fill="#171133" opacity=".23"/>
            <path d="M0 37H138V0" stroke="url(#paper-rim)" strokeWidth="1.9"/>
          </g>
          <g className="lid-front" transform={lid.front}>
            <rect width="188" height="37" fill="url(#wrap)"/>
            <rect x="77" width="34" height="37" fill="url(#silk)"/>
            <path d="M82 0V37M106 0V37" stroke="#a64d19" strokeWidth="1.1" strokeDasharray="2 3" opacity=".56"/>
          <g clipPath="url(#lid-edge)">
            <path className="reflection" d="M0-5H90V45H0Z" fill="url(#polish)"/>
          </g>
          <path d="M0 0V37H188V0" stroke="url(#paper-rim)" strokeWidth="1.7"/>
            <path d="M4 5H184" stroke="#fff8d9" strokeWidth="1.3" opacity=".54"/>
          </g>
          <g className="lid-top" transform={lid.top}>
            <rect width="188" height="138" fill="url(#lid-surface)" stroke="url(#paper-rim)" strokeWidth="3"/>
            <rect x="77" width="34" height="138" fill="url(#silk)"/>
            <rect y="53" width="188" height="32" fill="url(#satin)"/>
            <path d="M0 0H188V138" stroke="#fff3c5" strokeWidth="3"/>
          </g>
          <SilkBow fir={fir}/>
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

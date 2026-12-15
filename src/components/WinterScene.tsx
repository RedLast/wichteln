import { TicketMark } from './ChristmasArt';

/** A scored paper star. Each point has a light and a shade cut from the
 * same sheet. Instances share the paths, but rotate about their own pins. */
function StarCuts() {
  return (
    <defs>
      <g id="folded-star">
        {Array.from({ length: 8 }, (_, i) => {
          const tip = i % 2 ? 37 : 50;
          return (
            <g key={i} transform={`rotate(${i * 45})`}>
              <path d={`M0 0 -7.5 -18 0 -${tip}Z`} fill={i % 2 ? 'var(--fold)' : 'var(--pale)'} />
              <path d={`M0 0 7.5 -18 0 -${tip}Z`} fill={i % 2 ? 'var(--shade)' : 'var(--accent)'} />
              <path d={`M0 -9 0 -${tip - 1}`} stroke="#fff5ce" strokeOpacity=".56" strokeWidth=".85"/>
              <path d={`M0 -13 -3.2 -20 0 -${tip - 9} 3.2 -20Z`} fill="#122823" />
              <path d={`M0 -14V-${tip - 12}`} stroke="#e9b564" strokeWidth="1.3" />
            </g>
          );
        })}
        <circle r="10.5" fill="#15302a" />
        <circle r="7" fill="#bc7f38" />
        <circle r="6" cy="-1" fill="#f3cb7c" />
        <circle r="2.6" cy="-1" fill="#633e22" />
      </g>
      <g id="foil">
        <path d="M0 -12 3 -3 11 0 3 3 0 12 -3 3 -11 0 -3 -3Z" fill="#efb95f"/>
        <path d="M0 -12V0L-3 -3ZM0 0H11L3 -3ZM-3 3L0 0V12Z" fill="#ffebae" />
      </g>
      <g id="paper-ball">
        <path d="M-5 -19V-24H5V-19" fill="#e1ae57" />
        <circle r="20" fill="var(--accent)" />
        <path d="M0 -20A20 20 0 0 0 0 20Q-21 0 0 -20" fill="var(--pale)"/>
        <path d="M0 -20A20 20 0 0 1 0 20Q21 0 0 -20" fill="var(--shade)"/>
        <path d="M-19.8 0 0 -9 19.8 0 0 9Z" fill="#12503c" stroke="#f8d599" strokeWidth="1.6"/>
        <circle r="3" fill="#f9d79a"/>
      </g>
    </defs>
  );
}

function SideStar({ right }: { right: boolean }) {
  return (
    <g transform={right ? 'translate(421 272) scale(.86)' : 'translate(59 262)'}>
      <g className="pin">
        <g className={right ? 'rosette right-star' : 'rosette left-star'}>
          <circle fill="none" r="52" stroke="var(--accent)" strokeOpacity=".68" strokeDasharray="3 5.17" strokeWidth="1.5" />
          <use href="#folded-star" />
          <circle cy="-52" r="4.3" fill="#edc47a" />
          <circle cy="52" r="4.3" fill="#edc47a" />
          <circle cx="-52" r="4.3" fill="#4dba86" />
          <circle cx="52" r="4.3" fill="#4dba86" />
        </g>
      </g>
    </g>
  );
}

export function PaperOrnaments() {
  return (
    <svg className="paper-ornaments" viewBox="0 0 480 440" aria-hidden="true">
      <StarCuts />
      <path d="M49 381C49 114 171 86 240 86S431 114 431 381" stroke="var(--pale)" opacity=".29" strokeWidth="1.3" strokeDasharray="3 6" fill="none"/>
      <path d="M17 382H463" stroke="#899e88" strokeOpacity=".4"/>
      <path d="M79 382Q119 374 175 378L317 377Q373 376 412 382Z" fill="#020c09" opacity=".8"/>
      <path d="M28 382 55 378 78 382M390 382 409 378 445 382" fill="var(--accent)" opacity=".38" />
      {[false,true].map(right => (
        <g key={String(right)} transform={`translate(${right ? 434 : 46} 0)`}>
          <g className={right ? 'hanger-right' : 'hanger-left'}>
            <path d="M0 0V116" stroke="#c49b58" strokeWidth="1.5"/>
            <circle cy="3" r="2.8" fill="#deb469"/>
            <circle cy="102" r="2.7" fill="#deb469"/>
            <g transform="translate(0 134)">
              {right ? (
                <>
                  <path d="M-5 -17V-23H5V-17" fill="#f4c778"/>
                  <path d="M0 -19A19 19 0 1 0 .01 -19M0 -13A13 13 0 1 1 -.01 -13" fillRule="evenodd" fill="var(--fold)"/>
                  <circle r="18" stroke="var(--pale)" strokeWidth="1.6" fill="none"/>
                  <use href="#foil" transform="scale(.68)" />
                </>
              ) : <use href="#paper-ball"/>}
            </g>
          </g>
        </g>
      ))}
      <SideStar right={false} />
      <SideStar right />
      <g className="foil-spray">
        <g className="crown">
          <use href="#foil" transform="translate(240 42) scale(1.7)" />
          <use href="#foil" transform="translate(106 94) scale(.8)" />
          <use href="#foil" transform="translate(378 85) scale(.94)" />
          <path d="M148 43 152 54 163 58 152 62 148 73 144 62 133 58 144 54ZM323 40 328 54 342 59 328 64 323 78 318 64 304 59 318 54Z" fill="var(--accent)"/>
        </g>
        <use href="#foil" transform="translate(94 337) scale(.68)" />
        <use href="#foil" transform="translate(388 345) scale(.72)" />
        <g className="edge-specks">
          <path d="M107 163 110 170 117 173 110 176 107 183 104 176 97 173 104 170ZM380 183 382 188 387 190 382 192 380 197 378 192 373 190 378 188Z" fill="var(--fold)"/>
          {[[87,43],[172,94],[206,60],[281,50],[350,101],[398,48],[63,185],[426,204],[38,345],[441,328]].map(([x,y],i) =>
            <circle key={x} cx={x} cy={y} r={i%3 === 0 ? 2 : 3.2} fill={i%3===0 ? 'var(--pale)' : '#d6a652'}/>)}
        </g>
      </g>
    </svg>
  );
}

function RibbonLoop({ right }: { right?: boolean }) {
  return (
    <g transform={right ? 'translate(480 0) scale(-1 1)' : undefined}>
      <g className={right ? 'ribbon-right' : 'ribbon-left'}>
        <path fill="#061a14" d="M240 191C205 138 172 114 156 138S150 188 185 193Z"/>
        <path fill="#09553b" d="M240 186C187 201 138 188 144 149L151 127Q159 124 169 135L171 158Q179 171 240 186Z"/>
        <path fill="#118956" d="M237 180C182 191 152 175 148 155Q148 172 165 186 187 198 238 186Z"/>
        <path fill="#1eaa6b" d="M240 181C212 134 163 95 148 132 144 141 142 154 146 166 154 128 191 142 231 185Z"/>
        <path fill="#4ebe84" d="M148 132Q163 98 210 146C166 118 155 129 145 146Z"/>
        <path fill="#046140" d="M231 183C204 159 175 131 154 150Q177 122 236 181Z"/>
        <path d="M147 146C153 116 188 121 234 179M150 167Q165 197 231 184" stroke="#eac478" strokeWidth="2" fill="none"/>
        <path d="M229 180Q183 142 172 161C166 177 202 182 229 180Z" fill="none" stroke="#eabe68" strokeWidth="3.3"/>
      </g>
    </g>
  );
}

function GiftTag({ fir }: { fir: boolean }) {
  return (
    <g className="gift-tag-swing">
      <path d="M244 182Q295 191 306 237" stroke="#61402a" strokeWidth="3.8" fill="none"/>
      <path d="M244 182Q296 191 306 237" stroke="#ffda88" strokeWidth="2" fill="none"/>
      <g transform="translate(306 237) rotate(21)">
        <path d="M-25 9 -10 -6H10L25 9V65H-25Z" fill="#412029" opacity=".34" transform="translate(3 5)"/>
        <path d="M-25 9 -10 -6H10L25 9V65H-25Z" fill="#ffecc7"/>
        <path d="M-21 11 -9 -2H9L21 11V61H-21Z" stroke="#cd9448" strokeWidth="1.15" fill="none"/>
        <circle cy="3" r="4" fill="#543827" stroke="#d8a34e" strokeWidth="2" />
        <g transform="translate(0 34) scale(1.45)" color="var(--ink-print)"><TicketMark fir={fir} inset="#ffecc7" /></g>
      </g>
    </g>
  );
}

export function WinterSceneSvg({ fir }: { fir: boolean }) {
  return (
    <svg className="parcel-art" viewBox="0 0 480 440" aria-hidden="true">
      <defs>
        <pattern id="block-print" patternUnits="userSpaceOnUse" x="134" y="221" width="36" height="36">
          <path d="M18 9 20.4 15.6 27 18 20.4 20.4 18 27 15.6 20.4 9 18 15.6 15.6Z" fill="var(--pale)"/>
          <path d="M0 3V0H3ZM33 0H36V3ZM0 33V36H3ZM33 36H36V33Z" fill="var(--shade)"/>
        </pattern>
        <g id="selvage">
          <path fill="#066144" d="M-25 0H25V161H-25Z" />
          <path fill="#11925b" d="M-23 0H21V161H-23Z" />
          <path fill="#18a668" d="M-23 0H-11V161H-23Z" />
          <path d="M-18 1V159M17 1V159" stroke="#ffda87" strokeWidth="1.6" strokeDasharray="4.5 3.6"/>
        </g>
      </defs>
      <g className="gift-plane">
        <g className="gift-case">
          <rect x="134" y="221" width="212" height="162" rx="3" fill="var(--shade)" />
          <path d="M134 222H346V376H134Z" fill="var(--fold)"/>
          <path d="M134 222H240V376H134Z" fill="var(--accent)"/>
          <path d="M134 222H346V376H134Z" fill="url(#block-print)" opacity=".57"/>
          <path d="M135 376 186 325H193L143 376ZM346 376 295 325H288L338 376Z" fill="var(--pale)" opacity=".34"/>
          <path d="M135 376 186 325H135ZM346 376 295 325H346Z" fill="var(--shade)" opacity=".17"/>
          <path d="M134 222H137V374H134Z" fill="var(--pale)"/>
          <path d="M341 222H346V376H341Z" fill="var(--shade)" opacity=".48"/>
          <path d="M135 278H346V331H135Z" opacity=".23" fill="var(--deep)"/>
          <use href="#selvage" transform="translate(134 299) rotate(-90) scale(1 1.317)"/>
          <use href="#selvage" transform="translate(240 222)"/>
          <path d="M134 222H346V247H134Z" fill="#321728" className="lid-shadow"/>
          <path d="M134 222H346" fill="none" stroke="#ffe0a6" strokeWidth="2.4" />
        </g>
        <g className="opening-stars" fill="#ffdb88">
          <use href="#foil" transform="translate(190 198) scale(.75)" />
          <use href="#foil" transform="translate(287 188)" />
          <circle r="2.5" cx="265" cy="210"/>
          <circle r="3" cx="316" cy="199"/>
        </g>
        <g className="gift-lid">
          <RibbonLoop />
          <RibbonLoop right />
          <rect x="123" y="182" width="234" height="52" rx="4" fill="var(--shade)"/>
          <rect x="123" y="181" width="234" height="48" rx="3" fill="var(--accent)"/>
          <path d="M126 181H354L350 184H127V228H123V184Z" fill="var(--pale)"/>
          <path d="M123 226H357V230H123Z" fill="var(--fold)" />
          <path d="M131 182H211L167 226H126V187Z" fill="var(--pale)" opacity=".19"/>
          <path d="M133 190H347M133 221H347" stroke="var(--pale)" fill="none" strokeWidth="1.4"/>
          <path d="M215 181H265V234H215Z" fill="#119258"/>
          <path d="M215 181H227V234H215ZM260 181H265V234H260Z" fill="#076143"/>
          <g className="tails">
            <path d="M242 191 189 257 185 235 162 236 221 181Z" fill="#08603c"/>
            <path d="M232 190 189 257 185 235 225 186Z" fill="#0c824a"/>
            <path d="M238 190 281 251 287 232 309 233 256 181Z" fill="#11804f"/>
            <path d="M245 187 287 232 309 233 256 181Z" fill="#1daa68"/>
            <path d="M222 187 174 231M255 186 297 228" stroke="#ffe0a3" strokeWidth="1.8" />
          </g>
          <GiftTag fir={fir}/>
          <rect x="219" y="166" width="42" height="39" rx="6" fill="#074731"/>
          <rect x="222" y="166" width="36" height="34" rx="4" fill="#d79c45"/>
          <path d="M223 168H257L251 175 225 196Z" fill="#ffdb88"/>
          <path d="M228 170H252V195H228Z" fill="none" stroke="#ffedb9" strokeWidth="1.4"/>
          <path d="M240 173 242 180 250 182.5 242 185 240 192 238 185 230 182.5 238 180Z" fill="#166041"/>
        </g>
      </g>
    </svg>
  );
}

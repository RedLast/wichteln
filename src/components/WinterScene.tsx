import { TicketMark } from './ChristmasArt';
import { projectParcel } from '../guest/parcelProjection';

const initial = projectParcel(0, 0);

// Paper and two selvages of the satin follow each local face in projection.
function Wrap({ side = false, lid = false }: { side?: boolean; lid?: boolean }) {
  const w = (side ? 124 : 174) + (lid ? 14 : 0);
  const h = lid ? 37 : 109;
  const x = w / 2 - 17;
  return (
    <g>
      <rect width={w} height={h} fill={side ? 'var(--edge)' : 'var(--paper)'} />
      <g stroke="none">
        {!side && <path d={lid ? 'M0 0H182L77 14 29 32 0 34Z' : 'M0 0H163L30 99 0 104Z'} fill="#ffefc0" opacity=".29"/>}
        {!side && !lid && <path d="M0 109L111 102 174 61V109Z" fill="var(--shade)" opacity=".6"/>}
        {side && <path d={'M0 0H' + w + 'L0 ' + h + 'Z'} fill="#331b33" opacity=".22"/>}
        {!lid && <path d={'M0 0V109H' + w + 'V104L5 106Z'} fill="#462234" opacity=".26"/>}
        {!side && !lid && <path d="M5 8 6 55 7 28 9 23 9 11ZM9 97 6 96 10 92 8 95 18 90Z" fill="#ffffcf" opacity=".48"/>}
        {!side && <path d={'M1 1V' + h + 'L4 13 40 1Z'} fill="#fff1ba"/>}
      </g>
      <g transform={`translate(${x} 0)`}>
        <rect x="3" width="36" height={h} fill="#321321" stroke="none" opacity=".34" />
        <rect width="34" height={h} fill={side ? 'var(--dark)' : 'var(--cloth)'} strokeWidth="1.1"/>
        <g stroke="none">
          <path d={'M1 0H29L21 ' + h + 'H0Z'} fill="var(--mid)" opacity={side ? .26 : .88}/>
          {!side && <path d={lid ? 'M1 1H32L21 5 1 11Z' : 'M3 19 24 11 14 109H5Z'} fill="var(--light)" opacity=".45"/>}
          <path d={'M2 0H4V' + h + 'H2ZM30 0H31V' + h + 'H30Z'} fill={side ? '#b88450' : '#f5bc68'}/>
        </g>
      </g>
      <rect width={w} height={h} fill="url(#amber-edge)" stroke="none" />
      {!lid && (
        <path className="rim-shade" d={side ? 'M0 0H124V10L0 21Z' : 'M0 0H174V21L153 19 148 20 48 14 33 16 0 13Z'}
          stroke="none" fill="#260f27" opacity=".51" />
      )}
      <path d={`M0 0H${w}V${h}H0Z`} fill="none" />
    </g>
  );
}

function Bow({ fir }: { fir: boolean }) {
  return (
    <g className="silk">
      <g className="ribbon-ends">
        <path fill="var(--dark)" d="M240 129Q199 111 165 133L191 134 187 142Q214 129 240 129M245 128Q284 108 317 126L302 128 304 136Z"/>
        <path fill="var(--mid)" d="M231 126C217 133 198 127 182 136S181 177 144 194L164 197 165 210C209 183 186 148 226 142L241 130Z"/>
        <path fill="var(--cloth)" stroke="none" d="M163 195Q183 177 185 155L192 150 197 151C187 165 196 186 166 208Z"/>
        <path fill="var(--light)" stroke="none" d="M178 144 184 137 206 134 218 136 194 140 189 145 185 143 177 149Z"/>
        <path fill="none" stroke="#f6bd72" strokeWidth="1" d="M149 194C182 177 169 143 188 138L224 132M167 204C198 177 181 143 220 140"/>
        <path fill="var(--cloth)" d="M242 129C254 146 275 134 276 155S269 191 294 206L292 189 309 187C286 171 311 137 273 132Z"/>
        <path fill="var(--mid)" stroke="none" d="M257 137Q287 136 290 142L296 152Q281 150 284 184L280 175Q284 144 257 137Z"/>
        <path fill="var(--light)" stroke="none" d="M272 143Q282 137 292 147L295 152 288 149 278 151Z"/>
        <path fill="none" stroke="#e8aa57" strokeWidth="1" d="M291 201C265 174 299 148 258 137M303 185C288 169 306 145 281 137"/>
      </g>
      <g className="loop-left">
        <path fill="var(--cloth)" d="M238 121C221 90 189 60 166 74 157 80 153 94 151 110 147 130 182 137 206 135L234 132Z"/>
        <path fill="var(--dark)" d="M225 128Q191 137 164 124C140 111 165 91 188 102Q211 111 225 128Z"/>
        <path stroke="none" fill="var(--mid)" d="M154 99C160 76 176 69 189 74S213 90 228 115L196 98 181 92 166 93Z"/>
        <path stroke="none" fill="var(--light)" d="M161 97 167 78 175 74 172 92 177 75 188 76 182 94 179 91 169 91Z"/>
        <path fill="url(#amber-edge)" stroke="none" d="M238 121C221 90 189 60 166 74 157 80 153 94 151 110 147 130 182 137 206 135L234 132Z"/>
        <path className="satin-glint" stroke="none" fill="#fff0bd" d="M166 90 167 81 171 77 170 80Z"/>
        <path stroke="none" fill="var(--mid)" d="M161 119C175 132 193 129 201 128L184 123 172 113Z"/>
        <path fill="none" stroke="#ffca7b" strokeWidth="1.1" d="M153 107C166 73 211 115 229 125M158 92Q176 48 227 110"/>
        <path fill="var(--dark)" stroke="none" d="M230 124 196 95 222 112 210 88 236 120Z"/>
      </g>
      <g className="loop-right">
        <path fill="var(--cloth)" d="M244 122Q278 64 302 64C319 62 328 91 330 104 335 128 276 133 248 132Z"/>
        <path fill="var(--dark)" d="M257 128C268 114 313 78 326 100S281 132 257 128Z"/>
        <path fill="var(--mid)" stroke="none" d="M253 120C270 90 308 40 321 88Q301 77 269 107L270 101Z"/>
        <path fill="var(--light)" stroke="none" d="M281 92 292 69 304 66 302 74 305 66 309 68 305 86 301 87 300 81 297 87Z"/>
        <path className="satin-glint" fill="#fff0be" stroke="none" d="M284 81 289 72 294 70 290 74Z"/>
        <path fill="var(--cloth)" stroke="none" d="M271 125Q310 125 324 110L298 114Z"/>
        <path fill="none" stroke="#ffcc7b" strokeWidth="1.1" d="M253 126C275 105 316 73 327 100M260 103Q299 50 315 75"/>
        <path fill="var(--dark)" stroke="none" d="M250 129 261 107 255 120 284 101Z"/>
      </g>
      <g className="gift-tag-swing">
        <path d="M239 128Q221 128 234 155Q239 166 239 174" fill="none" strokeWidth="3" />
        <path d="M239 128Q221 128 234 155Q239 166 239 174" fill="none" stroke="#ffc975" strokeWidth="1.25"/>
        <g transform="rotate(-16 238 172)">
          <path fill="#371a26" stroke="none" opacity=".32" d="M225 185 237 170H252L263 183V229H225Z"/>
          <path fill="#ffe4a7" d="M219 178 230 166H246L257 178V223H219Z"/>
          <path fill="#fff4d4" stroke="none" d="M220 178 231 167H245L256 179V195L220 216Z"/>
          <path stroke="#b37a3f" strokeWidth=".8" fill="none" d="M222 180 233 169H244L254 180V220H222Z"/>
          <circle cx="238" cy="173" r="3" fill="#a66439" strokeWidth="1"/>
          <g transform="translate(238 197)" stroke="none" color="var(--ink-print)"><TicketMark fir={fir} inset="#ffe3a2" /></g>
        </g>
      </g>
      <path fill="var(--cloth)" d="M224 127Q225 106 238 110L252 113Q261 118 250 137L229 138Z"/>
      <path fill="var(--mid)" stroke="none" d="M227 124Q226 110 240 111L250 114Q243 116 242 130L230 134Z"/>
      <path fill="var(--light)" stroke="none" d="M227 127Q227 110 243 113L238 117 237 115 231 128Z"/>
      <path fill="none" stroke="#ffd68a" strokeWidth="1.15" d="M229 118Q235 111 251 117M230 135 248 134"/>
    </g>
  );
}

export function WinterSceneSvg({ fir }: { fir: boolean }) {
  return (
    <svg className="parcel-art" viewBox="0 0 480 380" aria-hidden="true">
      <defs>
        <linearGradient id="amber-edge" x1="0" x2="1" y1=".1" y2=".6">
          <stop stopColor="#ffae49" stopOpacity=".39" />
          <stop offset=".18" stopColor="#ffb360" stopOpacity=".13" />
          <stop offset=".48" stopColor="#e95316" stopOpacity="0" />
          <stop offset="1" stopColor="#1f0e2b" stopOpacity=".28" />
        </linearGradient>
        <radialGradient id="warm-pool">
          <stop stopColor="#ffba58" stopOpacity=".52" />
          <stop offset="1" stopColor="#f07e35" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="inside" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ffe7a7"/>
          <stop offset="1" stopColor="#b8481b"/>
        </linearGradient>
        <linearGradient id="lamplight" x2="0" y2="1">
          <stop stopColor="#ffca7b" stopOpacity="0"/>
          <stop offset="1" stopColor="#fff6c1"/>
        </linearGradient>
      </defs>
      <g className="parcel-shadow">
        <ellipse cx="227" cy="268" rx="200" ry="49" fill="url(#warm-pool)" />
        <path d="M130 278 238 250 358 261 445 302 319 295Z" fill="#260e12" opacity=".57" />
        <ellipse cx="249" cy="278" rx="113" ry="10" fill="#200d0f" opacity=".46" />
      </g>
      <g className="gift-plane" stroke="#26111b" strokeWidth="1.65" strokeLinejoin="round">
        <g className="box-top" transform={initial.box.top}>
          <path fill="#ae6842" d="M0 0H174V124H0Z" />
          <path fill="#431d24" stroke="none" d="M4 3H170V120H4Z"/>
          <path fill="url(#inside)" className="inside-light" stroke="none" d="M5 4H169V117H5Z"/>
        </g>
        <g className="box-side" transform={initial.box.right}><Wrap side /></g>
        <g className="box-front" transform={initial.box.front}><Wrap /></g>
        <path className="lid-light" stroke="none" d="M129 166 99 84 232 129 373 63 336 164 309 179Z" fill="url(#lamplight)"/>
        <g className="gift-lid">
          <g className="lid-side" transform={initial.lid.right}><Wrap side lid /></g>
          <g className="lid-front" transform={initial.lid.front}><Wrap lid /></g>
          <g className="lid-top" transform={initial.lid.top}>
            <path d="M0 0H188V138H0Z" fill="#ffedc8"/>
            <path d="M0 47H188V82H0Z" fill="var(--cloth)"/>
            <path d="M77 0H111V138H77Z" fill="var(--mid)"/>
            <path d="M80 0V138M108 0V138" stroke="#ffd381" fill="none" />
            <path d="M32 93 47 23 119 7 162 56 149 107 89 47Z" fill="#461833" opacity=".52" stroke="none" />
          </g>
          <Bow fir={fir} />
        </g>
      </g>
    </svg>
  );
}

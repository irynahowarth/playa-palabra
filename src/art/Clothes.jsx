// Every garment is drawn once, in the same coordinates as the big child, so it
// can be worn. `flat` gives the version for the washing line and cards.
import { COLOR } from '../data/words.js'

const mix = (hex, to, f) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - f) + parseInt(to.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('')
const tones = (hex) => hex === '#ffffff'
  ? { c: '#ffffff', d: '#cfd6ea', x: '#8f9cc4', l: '#f1f4fc' }
  : { c: hex, d: mix(hex, '#2a2250', 0.24), x: mix(hex, '#2a2250', 0.45), l: mix(hex, '#ffffff', 0.45) }

const BODY = 'M304 366C276 372 260 392 266 422L282 566H478L494 422C500 392 484 372 456 366C430 392 330 392 304 366Z'
const NECK = 'M330 366C340 412 420 412 430 366'
const SLEEVES = { worn: ['M300 406L176 462L122 356', 'M460 406L588 452L640 536'], flat: ['M300 408L214 548', 'M460 408L546 548'] }

const Sleeve = ({ d, t, w = 68 }) => <path d={d} fill="none" stroke={t} strokeWidth={w} strokeLinejoin="round" />
const Side = ({ t }) => <path d="M456 366C484 372 500 392 494 422L478 566H440C456 500 462 430 440 374Z" fill={t.d} opacity=".7" />

function Camiseta({ t }) {
  return (
    <g>
      <Sleeve d="M306 404L226 440" t={t.c} w={76} /><Sleeve d="M454 404L534 434" t={t.d} w={76} />
      <path d={BODY} fill={t.c} /><Side t={t} />
      <path d={NECK} fill="none" stroke={t.x} strokeWidth="9" />
      <path d="M380 424L393 452L424 456L401 477L407 508L380 493L353 508L359 477L336 456L367 452Z" fill={t.l === '#f1f4fc' ? '#ffcb1f' : '#fff'} opacity=".95" />
    </g>
  )
}
function Jersey({ t, flat }) {
  const [a, b] = SLEEVES[flat ? 'flat' : 'worn']
  return (
    <g>
      <Sleeve d={a} t={t.c} /><Sleeve d={b} t={t.d} />
      <path d={BODY} fill={t.c} /><Side t={t} />
      <path d="M271 456L298 484L325 456L352 484L380 456L408 484L435 456L462 484L489 456" fill="none" stroke={t.x} strokeWidth="13" strokeLinejoin="round" />
      <path d="M275 492L298 514L325 488L352 514L380 488L408 514L435 488L462 514L485 492" fill="none" stroke="#fff" strokeWidth="10" strokeLinejoin="round" />
      <path d="M281 552H479V582Q479 588 472 588H288Q281 588 281 582Z" fill={t.x} />
      <path d={NECK} fill="none" stroke={t.x} strokeWidth="22" />
    </g>
  )
}
function Coat({ t, flat, long }) {
  const [a, b] = SLEEVES[flat ? 'flat' : 'worn']
  const hem = long ? 712 : 588
  return (
    <g>
      <Sleeve d={a} t={t.c} w={76} /><Sleeve d={b} t={t.d} w={76} />
      <path d={`M304 362C270 368 252 392 258 424L${long ? 252 : 272} ${hem}H${long ? 508 : 488}L502 424C508 392 490 368 456 362C430 392 330 392 304 362Z`} fill={t.c} />
      <path d={`M456 362C490 368 508 392 502 424L${long ? 508 : 488} ${hem}H446C462 560 466 430 444 372Z`} fill={t.d} opacity=".8" />
      <path d={`M380 392V${hem}`} stroke={t.x} strokeWidth={long ? 6 : 11} strokeDasharray={long ? undefined : '9 5'} />
      {long ? (
        <>
          <g fill="#ffd98a" stroke={t.x} strokeWidth="4">{[440, 500, 560, 620].map((y) => <circle key={y} cx="402" cy={y} r="11" />)}</g>
          <path d="M284 596h52v44h-52zM424 596h52v44h-52z" fill={t.d} stroke={t.x} strokeWidth="5" strokeLinejoin="round" />
          <path d="M318 366C330 412 430 412 442 366" fill="none" stroke="#fff3dc" strokeWidth="38" strokeLinecap="round" /><path d="M318 366C330 412 430 412 442 366" fill="none" stroke="#e6d2ae" strokeWidth="6" strokeDasharray="3 13" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M318 360L376 410L336 440L300 380ZM442 360L384 410L424 440L460 380Z" fill={t.d} stroke={t.x} strokeWidth="5" strokeLinejoin="round" />
          <path d="M298 480h48v36q-24 14 -48 0zM414 480h48v36q-24 14 -48 0z" fill={t.d} stroke={t.x} strokeWidth="5" strokeLinejoin="round" />
          <path d={`M273 568H487V594H271Z`} fill={t.x} />
        </>
      )}
    </g>
  )
}
function Vestido({ t }) {
  return (
    <g>
      <Sleeve d="M306 402L246 430" t={t.c} w={66} /><Sleeve d="M454 402L514 428" t={t.d} w={66} />
      <path d="M304 366C280 372 268 392 274 420L294 520L222 716Q300 740 380 728Q460 740 538 716L466 520L486 420C492 392 480 372 456 366C430 392 330 392 304 366Z" fill={t.c} />
      <path d="M456 366C480 372 492 392 486 420L466 520L538 716Q500 730 462 732C470 640 430 560 436 520C450 460 456 420 440 374Z" fill={t.d} opacity=".7" />
      <path d="M292 508H468V534H292Z" fill={t.x} />
      <g fill={t.l === '#f1f4fc' ? '#ff8fb0' : '#fff'} opacity=".9">{[[320, 590], [380, 570], [440, 600], [290, 660], [350, 640], [412, 660], [474, 670], [330, 440], [420, 450], [376, 470], [320, 700], [390, 706]].map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r="8" />)}</g>
      <path d={NECK} fill="none" stroke={t.x} strokeWidth="9" />
    </g>
  )
}
function Falda({ t }) {
  return (
    <g>
      <path d="M288 552L236 690Q380 726 524 690L472 552Z" fill={t.c} />
      <path d="M472 552L524 690Q490 700 450 704L436 552Z" fill={t.d} opacity=".75" />
      <path d="M322 576L298 698M362 576L352 708M402 576L410 708M440 576L464 700" stroke={t.x} strokeWidth="6" strokeLinecap="round" opacity=".8" />
      <path d="M284 540H476V572H280Z" fill={t.x} />
    </g>
  )
}
function Pantalones({ t }) {
  return (
    <g>
      <path d="M286 544H474L492 802Q492 812 482 812H398L380 640L362 812H278Q268 812 268 802Z" fill={t.c} />
      <path d="M474 544L492 802Q492 812 482 812H452C466 720 458 620 442 544Z" fill={t.d} opacity=".75" /><path d="M380 640L362 812H338C356 750 366 700 380 640Z" fill={t.d} opacity=".75" />
      <path d="M284 540H476L478 570H282Z" fill={t.x} />
      <circle cx="380" cy="555" r="8" fill="#ffd98a" /><path d="M380 572V636" stroke={t.x} strokeWidth="5" />
      <path d="M296 574Q300 604 328 606M464 574Q460 604 432 606" fill="none" stroke={t.x} strokeWidth="5" strokeLinecap="round" />
      <path d="M269 790H364L362 812H278Q268 812 268 802ZM396 790H491L492 802Q492 812 482 812H398Z" fill={t.d} />
    </g>
  )
}
function Banador({ t }) {
  return (
    <g>
      <path d="M318 372L322 430M442 372L438 430" stroke={t.x} strokeWidth="18" strokeLinecap="round" />
      <path d="M306 424Q380 470 454 424C478 440 470 480 466 510C466 550 476 570 482 590C440 596 412 624 404 660H356C348 624 320 596 278 590C284 570 294 550 294 510C290 480 282 440 306 424Z" fill={t.c} />
      <path d="M454 424C478 440 470 480 466 510C466 550 476 570 482 590C460 594 442 602 430 614C440 560 446 480 440 432Z" fill={t.d} opacity=".75" />
      <path d="M294 510q14 -16 29 0t29 0t29 0t29 0t29 0t27 0M290 542q15 -16 30 0t30 0t30 0t30 0t30 0t30 0" fill="none" stroke={t.l === '#f1f4fc' ? '#2b78dc' : '#fff'} strokeWidth="8" strokeLinecap="round" />
    </g>
  )
}
function Bufanda({ t }) {
  return (
    <g>
      <path d="M404 382L424 548L484 540L456 372Z" fill={t.d} />
      <path d="M414 460L470 452M419 496L476 488" stroke={t.l} strokeWidth="14" />
      <path d="M427 548v22M443 546v22M459 544v22M475 541v22" stroke={t.x} strokeWidth="7" strokeLinecap="round" />
      <path d="M302 350C300 330 330 328 380 340C430 328 460 330 458 350C466 384 440 404 380 404C320 404 294 384 302 350Z" fill={t.c} />
      <path d="M334 338L322 392M372 344L366 402M412 340L418 400" stroke={t.l} strokeWidth="14" />
      <path d="M302 362C300 390 330 406 380 406C430 406 460 390 458 362C440 384 320 384 302 362Z" fill={t.d} opacity=".6" />
    </g>
  )
}

const SOCK = 'M288 730H364V838C364 862 344 864 322 864H268C230 864 232 824 260 815C280 809 288 804 288 792Z'
const SHOE = 'M284 802H366V850H226C222 830 236 822 256 817C274 812 284 812 284 802Z'
const BOOT = 'M278 706H370V850H222C218 828 234 820 254 815C272 810 280 806 280 788Z'
const SOLE = 'M222 846H370V860Q370 868 362 868H234Q222 868 222 846Z'
const FOOT = {
  calcetines: (t) => <><path d={SOCK} fill={t.c} /><path d="M346 730H364V838C364 862 344 864 322 864H290C340 856 348 830 346 730Z" fill={t.d} opacity=".8" /><path d="M288 744H364M288 768H364" stroke={t.x} strokeWidth="9" /><path d="M238 836Q252 846 246 860" fill="none" stroke={t.x} strokeWidth="7" strokeLinecap="round" /></>,
  zapatos: (t) => <><path d={SHOE} fill={t.c} /><path d="M340 802H366V850H330Z" fill={t.d} /><path d={SOLE} fill={t.l === '#f1f4fc' ? '#8f9cc4' : '#fff6e6'} /><path d="M222 846H370" stroke={t.x} strokeWidth="5" /><path d="M262 820L276 836M280 814L294 830M298 808L310 824" stroke={t.l === '#f1f4fc' ? '#8f9cc4' : '#fff'} strokeWidth="7" strokeLinecap="round" /></>,
  botas: (t) => <><path d={BOOT} fill={t.c} /><path d="M344 706H370V850H326C344 800 348 760 344 706Z" fill={t.d} /><path d="M274 700H374V728H274Z" fill={t.x} /><path d={SOLE} fill={t.x} /><path d="M296 744V790" stroke={t.l} strokeWidth="9" strokeLinecap="round" /></>,
  sandalias: (t) => <><path d="M234 850C240 816 276 812 290 850Z" fill="none" stroke={t.c} strokeWidth="15" strokeLinejoin="round" /><path d="M292 850C296 816 316 806 356 810V850" fill="none" stroke={t.c} strokeWidth="15" strokeLinejoin="round" /><path d="M356 810V850" stroke={t.d} strokeWidth="15" /><circle cx="326" cy="814" r="7" fill="#ffd98a" stroke={t.x} strokeWidth="3" /><path d="M222 846H370V862Q370 870 362 870H234Q222 870 222 846Z" fill="#b57a43" /></>,
}
function Feet({ id, t, flat }) {
  const F = FOOT[id]
  return flat
    ? <><g transform="translate(92 -34)">{F(t)}</g>{F(t)}</>
    : <>{F(t)}<g transform="translate(760 0) scale(-1 1)">{F(t)}</g></>
}

export function Glove({ x, y, r, flip, hex }) {
  const t = tones(hex)
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -1 : 1} 1)`}>
      <g stroke={t.c} strokeWidth="25" strokeLinecap="round"><path d="M-17 -10L-27 -42M-3 -14L-5 -52M12 -12L16 -48M25 -4L36 -32M-22 10L-46 -6" /></g>
      <path d="M-34 0C-34 -30 38 -30 38 4L30 44H-24Z" fill={t.c} /><path d="M38 4L30 44H8C22 30 26 10 20 -14C32 -14 38 -6 38 4Z" fill={t.d} opacity=".8" />
      <rect x="-32" y="32" width="68" height="22" rx="9" fill={t.x} />
    </g>
  )
}
export function Hat({ hex }) {
  const t = tones(hex)
  return (
    <g>
      <circle cx="380" cy="6" r="30" fill={t.l} /><path d="M360 -8l8 8M392 -12l-6 10M398 12l-10 -2M366 20l8 -6" stroke={t.d} strokeWidth="5" strokeLinecap="round" />
      <path d="M244 140C232 -10 528 -10 516 140Z" fill={t.c} /><path d="M516 140C524 60 470 22 420 24C462 50 474 90 470 140Z" fill={t.d} opacity=".75" />
      <path d="M306 104C312 70 326 48 344 36M366 108V32M430 108C430 70 424 48 412 34" fill="none" stroke={t.x} strokeWidth="6" strokeLinecap="round" opacity=".55" />
      <rect x="232" y="106" width="296" height="50" rx="24" fill={t.x} /><path d="M268 118v26M304 118v26M340 118v26M376 118v26M412 118v26M448 118v26M484 118v26" stroke={t.c} strokeWidth="8" strokeLinecap="round" />
    </g>
  )
}

const DRAW = {
  camiseta: Camiseta, jersey: Jersey, vestido: Vestido, falda: Falda, pantalones: Pantalones, banador: Banador, bufanda: Bufanda,
  chaqueta: Coat, abrigo: (p) => <Coat {...p} long />,
}
// The part of the drawing to show when it is on its own.
const BOX = {
  camiseta: '176 346 408 244', jersey: '160 346 440 260', chaqueta: '160 346 440 262', abrigo: '150 338 460 390', vestido: '206 352 348 392',
  falda: '226 528 308 192', pantalones: '256 530 248 292', banador: '264 356 232 316', bufanda: '286 320 210 260', gorro: '218 -34 324 200',
  calcetines: '214 686 254 188', zapatos: '208 758 268 120', botas: '208 658 268 220', sandalias: '208 758 268 122', guantes: '-108 -78 216 142',
}
const SLOT = {
  calcetines: 'socks', pantalones: 'legs', falda: 'legs', zapatos: 'feet', botas: 'feet', sandalias: 'feet', camiseta: 'shirt', jersey: 'shirt',
  chaqueta: 'coat', abrigo: 'coat', bufanda: 'neck', gorro: 'head', guantes: 'hands',
}
export const slotOf = (id) => SLOT[id] // dresses and swimsuits only hang on the line
export const DEFAULT_COLOR = {
  camiseta: 'rojo', pantalones: 'azul', falda: 'morado', vestido: 'amarillo', jersey: 'verde', chaqueta: 'azul', abrigo: 'rojo', bufanda: 'amarillo',
  gorro: 'morado', guantes: 'verde', calcetines: 'rojo', zapatos: 'morado', botas: 'amarillo', sandalias: 'azul', banador: 'verde',
}

const ORDER = ['calcetines', 'pantalones', 'falda', 'zapatos', 'botas', 'sandalias', 'camiseta', 'jersey', 'chaqueta', 'abrigo', 'bufanda']
// outfit: { bufanda: '#f0402f', ... }. The hat and gloves are drawn by the
// child, because they move with the head and hands.
export function Worn({ outfit }) {
  return ORDER.filter((id) => outfit[id]).map((id) => {
    const D = DRAW[id], t = tones(outfit[id])
    return <g key={id} className="put-on">{D ? <D t={t} /> : <Feet id={id} t={t} />}</g>
  })
}

export default function Garment({ id, color, ...rest }) {
  const hex = COLOR[color ?? DEFAULT_COLOR[id]].hex
  const D = DRAW[id], t = tones(hex)
  return (
    <svg viewBox={BOX[id]} aria-hidden="true" {...rest}>
      {id === 'gorro' ? <Hat hex={hex} />
        : id === 'guantes' ? <><Glove x={-52} y={6} r={-8} hex={hex} flip /><Glove x={52} y={6} r={8} hex={hex} /></>
        : D ? <D t={t} flat /> : <Feet id={id} t={t} flat />}
    </svg>
  )
}

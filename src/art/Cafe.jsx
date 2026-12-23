// Pictures for El chiringuito: dishes, money, the stall and its decorations.
import { AWNINGS } from '../data/cafe.js'

const INK = '#2a2250'
const shine = (d, w = 6) => <path d={d} fill="none" stroke="#fff" strokeWidth={w} strokeLinecap="round" opacity=".65" />
const plate = <><ellipse cx="60" cy="98" rx="55" ry="13" fill="#fff" stroke="#c9d3ea" strokeWidth="4" /><ellipse cx="60" cy="96" rx="38" ry="7" fill="#e6ecf7" /></>
const cone = (a, b, bits) => <><path d="M32 60L60 116L88 60Z" fill="#eda24e" /><path d="M42 66L68 98M36 72L62 110M78 66L52 98M84 72L58 110" stroke="#c97a2b" strokeWidth="4" strokeLinecap="round" /><circle cx="60" cy="38" r="33" fill={a} /><path d="M93 38A33 33 0 0 1 60 71C52 71 44 68 38 62C70 62 82 34 72 7A33 33 0 0 1 93 38Z" fill={b} /><path d="M26 54H94Q98 60 94 66H26Q22 60 26 54Z" fill="#d98435" />{shine('M36 34C37 26 42 20 50 17')}{bits}</>
const ICE = [[44, 50], [66, 58], [50, 74], [70, 80], [58, 34]]
// ice: 0 none, 1 normal, 2 lots
const glass = (drink, dark, top, ice, bits) => <>
  <path d="M28 26H92L84 108Q83 114 77 114H43Q37 114 36 108Z" fill="#e9f7ff" />
  <path d={`M${30 + (top - 26) * 0.1} ${top}H${90 - (top - 26) * 0.1}L83 105Q82 110 77 110H43Q38 110 37 105Z`} fill={drink} />
  <path d={`M76 ${top}H${90 - (top - 26) * 0.1}L83 105Q82 110 77 110H68Z`} fill={dark} />
  {ICE.slice(0, [0, 2, 5][ice]).map(([x, y], i) => <rect key={i} x={x - 9} y={y - 9} width="19" height="19" rx="4" fill="#fff" fillOpacity=".85" stroke="#8fc9ea" strokeWidth="3" transform={`rotate(${i * 25 - 20} ${x} ${y})`} />)}
  {bits}
  <path d="M28 26H92L84 108Q83 114 77 114H43Q37 114 36 108Z" fill="none" stroke="#a9cfe6" strokeWidth="4" strokeLinejoin="round" />
</>
const straw = <path d="M62 60L74 8L92 4" fill="none" stroke="#f0503c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

function Burger({ x }) {
  // Stacked from the bottom up, so taking something out closes the gap.
  const layers = [[13, <path key="b" d="M14 0H106V5Q106 14 96 14H24Q14 14 14 5Z" fill="#e09a45" />], [14, <rect key="m" x="12" y="0" width="96" height="15" rx="7" fill="#7a4022" />]]
  for (let i = 0; i < x.queso; i++) layers.push([7, <path key={`q${i}`} d="M12 0H108V6L92 7L80 17L68 7H12Z" fill="#ffc72e" />])
  for (let i = 0; i < x.tomate; i++) layers.push([8, <g key={`t${i}`}><rect x="15" y="0" width="42" height="9" rx="4.500" fill="#f04a2c" /><rect x="62" y="0" width="42" height="9" rx="4.500" fill="#f04a2c" /></g>])
  for (let i = 0; i < x.lechuga; i++) layers.push([8, <path key={`l${i}`} d="M8 4Q14 -4 22 3Q30 -4 38 3Q46 -4 54 3Q62 -4 70 3Q78 -4 86 3Q94 -4 102 3Q110 -3 112 5Q104 15 96 8Q88 15 80 8Q72 15 64 8Q56 15 48 8Q40 15 32 8Q24 15 16 8Q9 12 8 4Z" fill="#55bd4c" />])
  let y = 112
  return <>{layers.map(([h, el], i) => { y -= h; return <g key={i} transform={`translate(0 ${y})`}>{el}</g> })}
    <g transform={`translate(0 ${y - 34})`}><path d="M12 34C8 -10 112 -10 108 34Z" fill="#eba951" /><path d="M108 34C110 12 88 1 70 1C92 8 94 24 90 34Z" fill="#cf8332" /><g fill="#fff3cf"><ellipse cx="40" cy="14" rx="4" ry="2.500" /><ellipse cx="60" cy="8" rx="4" ry="2.500" /><ellipse cx="78" cy="16" rx="4" ry="2.500" /><ellipse cx="56" cy="21" rx="4" ry="2.500" /></g></g></>
}

const ART = {
  'fresa-h': () => cone('#ff8fb0', '#ea6a92', <g fill="#e5304a"><circle cx="52" cy="38" r="4" /><circle cx="68" cy="28" r="4" /><circle cx="64" cy="46" r="4" /></g>),
  'choco-h': () => cone('#8a5230', '#6b3c20', <g fill="#4b2712"><path d="M50 36l9 -4l2 6l-9 4zM66 22l8 3l-2 6l-8 -3zM64 44l8 -2l2 6l-8 2z" /></g>),
  zumo: ({ hielo = 1 }) => glass('#ffa62b', '#f08c12', 36, hielo, <>{straw}<circle cx="28" cy="28" r="17" fill="#ff9a1f" /><circle cx="28" cy="28" r="12.500" fill="#ffd08a" /><path d="M28 16V40M16 28H40M20 20L36 36M36 20L20 36" stroke="#ff9a1f" strokeWidth="2.500" /></>),
  limonada: ({ hielo = 1 }) => glass('#fff2a0', '#f5e077', 36, hielo, <>{straw}<circle cx="28" cy="28" r="17" fill="#ffd91f" /><circle cx="28" cy="28" r="12.500" fill="#fff8c4" /><path d="M28 16V40M16 28H40M20 20L36 36M36 20L20 36" stroke="#ffd91f" strokeWidth="2.500" /><path d="M78 26C80 12 94 8 102 14C100 26 90 32 78 26Z" fill="#46b65b" /></>),
  hamburguesa: ({ queso = 1, tomate = 1, lechuga = 1 }) => <Burger x={{ queso, tomate, lechuga }} />,
  patatas: () => <><g strokeLinecap="butt" strokeWidth="11">{[[34, 60, 22, 18], [46, 60, 42, 8], [58, 60, 60, 14], [70, 60, 78, 6], [82, 60, 96, 20], [40, 60, 32, 28], [66, 60, 70, 22]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b}L${c} ${d}`} stroke={i % 2 ? '#ffdb5c' : '#f5bd34'} />)}</g><path d="M20 46Q60 66 100 46L90 108Q89 114 83 114H37Q31 114 30 108Z" fill="#f0503c" /><path d="M100 46L90 108Q89 114 83 114H70L84 53Z" fill="#c93a28" /><path d="M44 58L48 114M66 58L64 114" stroke="#fff" strokeWidth="7" opacity=".85" /></>,
  agua: () => <><rect x="47" y="4" width="26" height="13" rx="4" fill="#1f5fb4" /><path d="M49 17H71V28C84 36 86 44 86 54V106Q86 114 78 114H42Q34 114 34 106V54C34 44 36 36 49 28Z" fill="#b5e4fb" /><path d="M72 29C84 36 86 44 86 54V106Q86 114 78 114H70Q76 70 72 29Z" fill="#86cbee" /><rect x="34" y="58" width="52" height="30" fill="#2b78dc" /><path d="M60 62C60 62 50 73 50 78A10 8 0 0 0 70 78C70 73 60 62 60 62Z" fill="#fff" />{shine('M43 50C43 44 45 41 49 38', 5)}</>,
  tortilla: () => <>{plate}<ellipse cx="60" cy="86" rx="42" ry="9" fill="#d99a4e" /><path d="M18 78H102V86Q60 100 18 86Z" fill="#c07f36" /><path d="M18 78Q60 62 102 78Q60 92 18 78Z" fill="#f6dcae" /><path d="M26 50L88 40L98 62V76L34 82Z" fill="#ffdf73" /><path d="M26 50L88 40L98 62L34 68Z" fill="#e8a83a" /><path d="M34 68L98 62V76L34 82Z" fill="#ffe48a" /><path d="M44 73h10M62 71h9M80 69h8" stroke="#fff6d2" strokeWidth="5" strokeLinecap="round" /><path d="M62 58V14" stroke="#c98d4e" strokeWidth="5" strokeLinecap="round" /><circle cx="62" cy="14" r="8" fill="#5e9d3a" /></>,
  pizza: () => <><path d="M10 26Q60 -4 110 26L60 116Z" fill="#ffcf4d" /><path d="M110 26L60 116L56 109Q88 60 92 18Z" fill="#f2b52c" /><path d="M6 28Q60 -8 114 28Q116 36 108 39Q60 10 12 39Q4 36 6 28Z" fill="#d98a3a" /><g fill="#e23c2c"><circle cx="42" cy="42" r="11" /><circle cx="74" cy="46" r="11" /><circle cx="58" cy="74" r="10" /></g><g fill="#3f9d38"><ellipse cx="59" cy="54" rx="7" ry="4" transform="rotate(30 59 54)" /><ellipse cx="66" cy="92" rx="6" ry="3.500" transform="rotate(-40 66 92)" /></g></>,
  bocadillo: () => <><path d="M8 66Q8 88 28 88H94Q112 88 112 66Z" fill="#d9964a" /><path d="M4 58H116L106 68L92 74L78 67L62 76L46 67L30 74L12 68Z" fill="#ffc72e" /><path d="M8 58C6 34 24 28 40 28H82C100 28 114 36 112 58Z" fill="#eba951" /><path d="M112 58C114 36 100 28 82 28H74C94 34 98 46 96 58Z" fill="#cf8332" /><path d="M32 34L42 50M54 33L64 49M76 33L86 49" stroke="#ffe6b8" strokeWidth="7" strokeLinecap="round" /></>,
  'sandia-t': () => <><path d="M60 8L112 92Q60 122 8 92Z" fill="#2c8f45" /><path d="M60 8L106 84Q60 110 14 84Z" fill="#d9f3b4" /><path d="M60 8L101 77Q60 100 19 77Z" fill="#f4495a" /><path d="M60 8L101 77Q88 84 76 87Q80 50 60 8Z" fill="#d63048" /><g fill={INK}>{[[60, 38], [48, 58], [70, 58], [38, 76], [60, 78], [82, 74]].map(([x, y]) => <ellipse key={x + '-' + y} cx={x} cy={y} rx="3.200" ry="5" />)}</g></>,
  croquetas: () => <>{plate}{[[34, 76, -12], [84, 78, 14], [60, 82, 0], [46, 56, 10], [74, 56, -12], [60, 37, 4]].map(([x, y, a]) => <g key={x + '-' + y} transform={`rotate(${a} ${x} ${y})`}><rect x={x - 19} y={y - 12} width="38" height="24" rx="12" fill="#d98a3a" /><path d={`M${x - 14} ${y + 8}H${x + 8}Q${x + 19} ${y + 6} ${x + 18} ${y - 4}Q${x + 22} ${y + 12} ${x + 7} ${y + 12}H${x - 7}Q${x - 12} ${y + 12} ${x - 14} ${y + 8}Z`} fill="#b26620" /><circle cx={x - 8} cy={y - 3} r="2" fill="#ffd28c" /><circle cx={x + 3} cy={y - 5} r="2" fill="#ffd28c" /></g>)}</>,
  churros: () => <><g fill="none" strokeLinecap="round">{[[36, 66, 26, 20], [54, 66, 52, 12], [72, 66, 82, 18]].map(([a, b, c, d]) => <g key={a}><path d={`M${a} ${b}L${c} ${d}`} stroke="#c9782c" strokeWidth="17" /><path d={`M${a} ${b}L${c} ${d}`} stroke="#eaa04c" strokeWidth="9" /><path d={`M${a} ${b}L${c} ${d}`} stroke="#fff3d6" strokeWidth="3" strokeDasharray="1 9" /></g>)}</g><path d="M22 54H86L78 114H30Z" fill="#fff" /><path d="M86 54L78 114H64L70 54Z" fill="#d6e0f0" /><path d="M28 72H84M30 90H81" stroke="#2f7fd0" strokeWidth="6" /><path d="M80 84H114Q114 112 97 112Q80 112 80 84Z" fill="#fff" stroke="#c9d3ea" strokeWidth="3" /><ellipse cx="97" cy="85" rx="16" ry="6" fill="#6b3c20" /></>,
  batido: () => glass('#a06a42', '#7f4f2e', 42, 0, <><path d="M62 40L78 4" stroke="#2f7fd0" strokeWidth="7" strokeLinecap="round" /><path d="M24 40C20 26 36 22 42 26C46 12 72 12 76 26C88 20 100 30 96 40Q60 50 24 40Z" fill="#fff" /><path d="M96 40Q60 50 24 40Q60 40 88 30Q98 32 96 40Z" fill="#dfe6f2" /><circle cx="52" cy="14" r="8" fill="#e5304a" /></>),
}
export const Dish = ({ id, x = {}, ...rest }) => <svg viewBox="0 0 120 120" aria-hidden="true" {...rest}>{ART[id]?.(x)}</svg>

// ── money ──
const NOTE = { 500: ['#a9b8b4', '#80938e', '#e4ebe8'], 1000: ['#f08a7c', '#d0604f', '#ffe2dc'], 2000: ['#6fa8e6', '#3f78bd', '#dcebfc'] }
export function Money({ v }) {
  const n = NOTE[v]
  const text = { fontWeight: 800, textAnchor: 'middle', fill: INK }
  if (n) return <svg viewBox="0 0 160 100" className="money note" aria-hidden="true"><rect x="4" y="10" width="152" height="80" rx="9" fill={n[0]} stroke={INK} strokeWidth="5" /><path d="M94 84V44Q94 24 114 24Q134 24 134 44V84" fill="none" stroke={n[1]} strokeWidth="9" /><circle cx="48" cy="50" r="28" fill={n[2]} /><text x="48" y="64" fontSize="40" {...text}>{v / 100}</text><text x="114" y="80" fontSize="26" {...text}>€</text></svg>
  const [out, inn] = v === 100 ? ['#f3c33c', '#e3e8ef'] : v === 200 ? ['#dfe5ec', '#f3c33c'] : ['#f3c33c', '#f8d566']
  return <svg viewBox="0 0 100 100" className="money coin" aria-hidden="true"><circle cx="50" cy="50" r="45" fill={out} stroke={INK} strokeWidth="5" /><circle cx="50" cy="50" r="31" fill={inn} />{v === 50 ? <text x="50" y="66" fontSize="42" {...text}>50</text> : <text x="50" y="66" fontSize="46" {...text}>{v / 100}€</text>}</svg>
}

// ── the stall ──
const BULBS = ['#ffc928', '#f0503c', '#7bdc66', '#6fc4f5', '#ff8fb0']
const RAINBOW = ['#f0503c', '#ff9a1f', '#ffc928', '#56b947', '#2f7fd0', '#9355d6']
export function Awning({ kind }) {
  const colors = kind === 'arcoiris' ? RAINBOW : AWNINGS[kind]
  return <div className="awning" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ background: colors[i % colors.length] }} />)}</div>
}
const arc = (x) => 8 + 46 * Math.sin(((x % 300) / 300) * Math.PI)
export const Hangings = ({ deco }) => <svg viewBox="0 0 1200 110" className="hangings" aria-hidden="true"><Strings deco={deco} /></svg>
function Strings({ deco }) {
  const xs = Array.from({ length: 24 }, (_, i) => 25 + i * 50)
  return (
    <>
      {deco.includes('banderines') && <g transform="translate(0 -4)">{xs.map((x, i) => <path key={x} transform={`translate(${x} ${arc(x) * 0.7})`} d="M-19 0H19L0 38Z" fill={RAINBOW[i % 6]} />)}</g>}
      {deco.includes('luces') && <g><path d={[0, 300, 600, 900].map((x) => `M${x} 6Q${x + 150} 98 ${x + 300} 6`).join('')} fill="none" stroke={INK} strokeWidth="4" />{xs.map((x, i) => <g key={x} transform={`translate(${x} ${arc(x)})`}><circle cy="12" r="17" fill={BULBS[i % 5]} opacity=".35" /><circle cy="12" r="10" fill={BULBS[i % 5]} /><rect x="-5" y="-4" width="10" height="8" fill={INK} /></g>)}</g>}
    </>
  )
}
export const Flowers = (p) => <svg viewBox="0 0 100 130" aria-hidden="true" {...p}><path d="M50 84V40M50 80Q30 70 26 50M50 80Q72 70 76 48" stroke="#3a9a3f" strokeWidth="7" fill="none" strokeLinecap="round" />{[[50, 30, '#ff5f95'], [24, 46, '#ffc928'], [78, 44, '#f0503c']].map(([x, y, f]) => <g key={x}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} r="10" cx={x + Math.sin((a * Math.PI) / 180) * 12} cy={y - Math.cos((a * Math.PI) / 180) * 12} fill={f} />)}<circle cx={x} cy={y} r="8" fill="#fff3b8" /></g>)}<path d="M22 80H78L70 126H30Z" fill="#d9683c" /><path d="M78 80L70 126H56L62 80Z" fill="#b84f28" /><rect x="17" y="74" width="66" height="14" rx="5" fill="#ea7d50" /></svg>
export const Board = (p) => <svg viewBox="0 0 90 300" aria-hidden="true" {...p}><path d="M45 4C76 50 84 110 82 170C80 240 66 290 45 296C24 290 10 240 8 170C6 110 14 50 45 4Z" fill="#ffc928" /><path d="M45 4C76 50 84 110 82 170C80 240 66 290 45 296Z" fill="#f0a91d" /><path d="M9 140Q45 120 81 140V170Q45 150 9 170Z" fill="#f0503c" /><path d="M8 184Q45 164 82 184V200Q45 180 9 200Z" fill="#fff" /><path d="M45 8V292" stroke="#8a5a22" strokeWidth="3" /></svg>
export const APRON = { rojo: ['#f0503c', '#c93a28'], azul: ['#3b8de0', '#2468ac'], amarillo: ['#ffcf3a', '#e0a412'] }
export const ApronShape = ({ kind }) => { const [a, b] = APRON[kind]; return <g><path d="M-20 -34Q0 -56 20 -34" fill="none" stroke={b} strokeWidth="6" /><path d="M-22 -34H22L26 -8Q44 -4 44 6L38 40Q0 52 -38 40L-44 6Q-44 -4 -26 -8Z" fill={a} /><path d="M-20 10H20V24Q20 32 12 32H-12Q-20 32 -20 24Z" fill={b} /><path d="M0 -26l3 6l7 1l-5 5l1 7l-6 -3l-6 3l1 -7l-5 -5l7 -1z" fill="#fff" /></g> }

const Gift = () => <svg viewBox="0 0 120 120" aria-hidden="true"><rect x="16" y="50" width="88" height="58" rx="8" fill="#cbbfe0" /><rect x="10" y="34" width="100" height="22" rx="7" fill="#b7a8d2" /><rect x="50" y="34" width="20" height="74" fill="#efe8f8" /><path d="M60 34C40 32 32 14 44 10C54 8 60 24 60 34C60 24 66 8 76 10C88 14 80 32 60 34Z" fill="none" stroke="#efe8f8" strokeWidth="8" /></svg>
// One picture for anything that can be won: "dish:pizza", "awning:azul"…
export function Prize({ gift }) {
  if (!gift) return <Gift />
  const [kind, id] = gift.split(':')
  if (kind === 'dish') return <Dish id={id} />
  if (kind === 'apron') return <svg viewBox="-60 -62 120 120" aria-hidden="true"><ApronShape kind={id} /></svg>
  if (kind === 'awning') {
    const c = id === 'arcoiris' ? RAINBOW : AWNINGS[id]
    return <svg viewBox="0 0 120 120" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${6 + i * 18} 26H${24 + i * 18}V80A9 9 0 0 1 ${6 + i * 18} 80Z`} fill={c[i % c.length]} />)}<rect x="4" y="20" width="112" height="10" rx="5" fill={INK} /></svg>
  }
  if (id === 'flores') return <Flowers />
  if (id === 'tabla') return <Board />
  return <svg viewBox="0 -20 150 120" aria-hidden="true"><Strings deco={[id]} /></svg>
}

export const CafePic = () => (
  <svg viewBox="0 0 300 200" aria-hidden="true">
    <path d="M34 60H46V190H34ZM254 60H266V190H254Z" fill="#b06f35" />
    <svg x="70" y="62" width="62" height="62" viewBox="0 0 120 120">{ART.zumo({})}</svg><svg x="168" y="62" width="62" height="62" viewBox="0 0 120 120">{ART.hamburguesa({})}</svg><svg x="124" y="72" width="54" height="54" viewBox="0 0 120 120">{ART['fresa-h']()}</svg>
    <rect x="22" y="124" width="256" height="16" rx="6" fill="#e0a052" /><path d="M32 140H268V192H32Z" fill="#c98d4e" /><path d="M80 140V192M128 140V192M176 140V192M224 140V192" stroke="#a96f35" strokeWidth="4" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${10 + i * 28} 14H${38 + i * 28}V56A14 14 0 0 1 ${10 + i * 28} 56Z`} fill={i % 2 ? '#fff6e6' : '#f0503c'} />)}
    <rect x="6" y="8" width="288" height="12" rx="6" fill={INK} />
  </svg>
)

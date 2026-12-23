// Two hands: the palm on the left, the back (with nails) on the right.
// The right one is the left one mirrored, so x becomes 760 - x.
import { POSITIONS } from '../data/positions.js'
import Zones from './Zones.jsx'

const SKIN = '#f3b58b', SKIN_D = '#e2976b', INK = '#2a2250'
const m = (x) => 760 - x
// base x,y → tip x,y (left hand)
const FINGERS = { menique: [92, 480, 58, 304], anular: [142, 462, 128, 212], corazon: [194, 456, 204, 172], indice: [246, 466, 288, 216], pulgar: [244, 600, 350, 478] }
const line = ([a, b, c, d], f = (x) => x) => `M${f(a)} ${b}L${f(c)} ${d}`
const both = (id) => ({ shapes: [['l', line(FINGERS[id]), 62], ['l', line(FINGERS[id], m), 62]] })
const NAIL = Object.entries(FINGERS).map(([id, [, , x, y]]) => [id, m(x), y])

export const PARTS = {
  muneca: { shapes: [['l', 'M170 730V776', 130], ['l', 'M590 730V776', 130]] },
  palma: { shapes: [['p', 'M70 470H262L276 640Q268 690 220 690H120Q76 690 70 640Z']] },
  menique: both('menique'), anular: both('anular'), corazon: both('corazon'), indice: both('indice'), pulgar: both('pulgar'),
  nudillos: { shapes: [['l', 'M670 484L618 466L566 460L512 474', 58]] },
  unas: { shapes: NAIL.map(([, x, y]) => ['c', x, y - 4, 27]), also: NAIL.map(([id]) => id) },
}

function HandShape() {
  return (
    <g>
      <path d="M112 640H228V800H112Z" fill={SKIN} /><path d="M206 660H228V800H206Z" fill={SKIN_D} />
      <g stroke={SKIN} strokeLinecap="round"><g strokeWidth="50">{['menique', 'anular', 'corazon', 'indice'].map((f) => <path key={f} d={line(FINGERS[f])} />)}</g><path d={line(FINGERS.pulgar)} strokeWidth="56" /></g>
      <path d="M66 480Q68 456 92 456H246Q270 456 272 480L278 620Q276 696 216 700H124Q74 696 70 640Z" fill={SKIN} />
      <path d="M117 470L112 420M168 462L166 400M220 464L232 402" stroke={SKIN_D} strokeWidth="6" strokeLinecap="round" />
      <path d="M104 762H236V850H104Z" fill="#1693a5" /><path d="M96 748H244V784H96Z" rx="8" fill="#ffd34d" /><path d="M212 784H236V850H212Z" fill="#0f7484" />
    </g>
  )
}

export default function Hands({ mood, ...zones }) {
  return (
    <svg viewBox="10 120 740 730" className="child" role="img" aria-label="Two hands">
      <g className="head" style={{ transformOrigin: '380px 850px' }}>
        <HandShape />
        <path d="M250 520C190 540 176 610 196 680M88 540C130 560 190 540 232 506M84 590C120 606 160 600 184 584" fill="none" stroke={SKIN_D} strokeWidth="8" strokeLinecap="round" />
        <g stroke={SKIN_D} strokeWidth="5" strokeLinecap="round"><path d="M62 398l28 -6M54 350l26 -6M118 372h32M114 296h32M184 344h34M186 262h34M246 386l32 6M258 306l32 6" /></g>
        <g transform="translate(760 0) scale(-1 1)"><HandShape /></g>
        {NAIL.map(([id, x, y]) => <g key={id} transform={`translate(${x} ${y - 4}) rotate(${id === 'pulgar' ? -40 : id === 'indice' ? -9 : id === 'menique' ? 10 : 0})`}><rect x="-14" y="-17" width="28" height="33" rx="13" fill="#ffd9d2" stroke="#e58f86" strokeWidth="4" /><path d="M-7 -9Q0 -14 7 -9" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" /></g>)}
        <g fill="none" stroke="#c97c50" strokeWidth="6" strokeLinecap="round">{[[668, 484], [618, 466], [566, 460], [513, 472]].map(([x, y]) => <path key={x} d={`M${x - 14} ${y - 4}Q${x} ${y - 14} ${x + 14} ${y - 4}M${x - 11} ${y + 8}Q${x} ${y + 1} ${x + 11} ${y + 8}`} />)}</g>
      </g>
      <Zones parts={PARTS} at={POSITIONS.hand} {...zones} />
    </svg>
  )
}

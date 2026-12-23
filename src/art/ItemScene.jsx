// Loose things to choose from: clothes on a washing line, food on a market
// stall, or balloons. items = [{ key, id, color }], 4 or 9 of them.
import Garment from './Clothes.jsx'
import Food from './Food.jsx'
import { COLOR } from '../data/words.js'

const INK = '#2a2250'
const W = 740, H = 850

export function Balloon({ color, ...rest }) {
  const hex = COLOR[color].hex, white = color === 'blanco'
  return (
    <svg viewBox="0 0 120 150" aria-hidden="true" {...rest}>
      <path d="M60 112Q50 126 62 136T58 150" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M60 6C92 6 108 30 106 56C104 84 78 104 60 106C42 104 16 84 14 56C12 30 28 6 60 6Z" fill={hex} stroke={white ? '#a9b4d4' : 'none'} strokeWidth="3" />
      <path d="M106 56C104 84 78 104 60 106C54 105 47 102 41 98C76 92 96 58 84 16C100 24 107 40 106 56Z" fill={INK} opacity=".16" /><path d="M52 106H68L72 116H48Z" fill={hex} stroke={INK} strokeOpacity=".35" strokeWidth="3" strokeLinejoin="round" />
      <path d="M32 50C33 36 40 28 50 24" fill="none" stroke={white ? '#dfe5f5' : '#fff'} strokeWidth="9" strokeLinecap="round" opacity=".75" />
    </svg>
  )
}

export function Item({ topic, id, color, ...rest }) {
  if (topic === 'colors') return <Balloon color={id} {...rest} />
  if (topic === 'food') return <Food id={id} {...rest} />
  return <Garment id={id} color={color} {...rest} />
}

export default function ItemScene({ topic, items, glow, wrong, onPick }) {
  const cols = items.length > 4 ? 3 : 2
  const rows = Math.ceil(items.length / cols)
  const line = topic === 'clothes', stall = topic === 'food'
  const top = stall ? 150 : line ? 40 : 10
  const cw = (W - 60) / cols, ch = (H - top - 20) / rows
  const pad = cols === 3 ? 20 : 40
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="child items" role="img" aria-label="Choose one">
      {stall && <Stall rows={rows} top={top} ch={ch} />}
      {line && <>
        <path d="M18 850V26M722 850V26" stroke="#8a5730" strokeWidth="16" strokeLinecap="round" /><circle cx="18" cy="22" r="13" fill="#ffc928" /><circle cx="722" cy="22" r="13" fill="#ffc928" />
        {Array.from({ length: rows }, (_, r) => <path key={r} d={`M18 ${top + r * ch}Q370 ${top + r * ch + 34} 722 ${top + r * ch}`} fill="none" stroke="#fff" strokeWidth="6" />)}
      </>}
      {items.map((it, i) => {
        const c = i % cols, r = Math.floor(i / cols)
        const x = 30 + c * cw, y = top + r * ch
        const w = cw - pad * 2, h = ch - (line ? 44 : stall ? 62 : 24)
        const state = glow === it.key ? 'glow' : wrong === it.key ? 'wrong' : ''
        const hang = line ? 14 + (cols === 3 && c === 1 ? 6 : 0) : stall ? 12 : 8
        return (
          <g key={it.key} data-item={it.key} className={`item ${state}`} onPointerDown={onPick && ((e) => { e.preventDefault(); onPick(it.key, { x: e.clientX, y: e.clientY }) })}>
            <rect x={x + 6} y={y + 4} width={cw - 12} height={ch - 8} rx="34" className="item-bg" />
            <g className={line ? 'item-swing' : topic === 'colors' ? 'item-float' : 'item-sit'} style={{ transformOrigin: `${x + cw / 2}px ${y + (line ? 0 : ch)}px`, '--d': `${(i % 4) * -0.6}s` }}>
              <Item topic={topic} id={it.id} color={it.color} x={x + pad} y={y + hang} width={w} height={h} preserveAspectRatio={line ? 'xMidYMin' : 'xMidYMax'} />
              {line && <g fill="#ffc928" stroke={INK} strokeWidth="3"><rect x={x + cw / 2 - 40} y={y + hang - 14} width="12" height="30" rx="4" /><rect x={x + cw / 2 + 28} y={y + hang - 14} width="12" height="30" rx="4" /></g>}
            </g>
          </g>
        )
      })}
    </svg>
  )
}

function Stall({ rows, top, ch }) {
  return (
    <g>
      <path d="M14 90H34V850H14ZM706 90H726V850H706Z" fill="#8a5730" />
      <rect x="30" y="100" width="680" height="750" fill="#6d4526" />
      {Array.from({ length: rows }, (_, r) => {
        const y = top + (r + 1) * ch
        return <g key={r}><rect x="34" y={y - ch + 8} width="672" height={ch - 40} fill="#fff1d6" /><path d={`M24 ${y - 46}H716V${y - 6}H24Z`} fill="#d99a55" /><path d={`M24 ${y - 28}H716`} stroke="#a8703f" strokeWidth="5" /><path d={`M24 ${y - 46}H716V${y - 38}H24Z`} fill="#efb877" /></g>
      })}
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 92.5 + (4 - i) * 5} 10H${(i + 1) * 92.5 + (3 - i) * 5}L${(i + 1) * 92.5} 104a46.25 40 0 0 1 -92.5 0Z`} fill={i % 2 ? '#fff6e6' : '#f0503c'} />)}
      <path d="M0 104H740" stroke={INK} strokeWidth="5" opacity=".15" />
    </g>
  )
}

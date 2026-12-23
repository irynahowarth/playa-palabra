// The invisible touch areas, highlights and yellow rings laid over a drawing.
// Shapes: [type, ...numbers]  c = circle, e = ellipse, l = thick line, p = path
// `parts` lists big shapes first and small ones last: the last one wins the tap.
// A part's `also` (one per shape) names something it lies on, e.g. a fingernail
// is on a finger, and tapping it is right for either.
const INK = '#2a2250'

export function Shape({ s, ...rest }) {
  const [t, ...n] = s
  if (t === 'c') return <circle cx={n[0]} cy={n[1]} r={n[2]} {...rest} />
  if (t === 'e') return <ellipse cx={n[0]} cy={n[1]} rx={n[2]} ry={n[3]} {...rest} />
  if (t === 'l')
    return <path d={n[0]} {...rest} fill="none" stroke={rest.fill} strokeWidth={n[1]} strokeLinecap="round" strokeLinejoin="round" pointerEvents="stroke" />
  return <path d={n[0]} {...rest} />
}

export default function Zones({ parts, at, markers, glow, wrong, onPart, ring = 35 }) {
  const press = (id, also) => onPart && ((e) => { e.preventDefault(); e.stopPropagation(); onPart(id, { also, x: e.clientX, y: e.clientY }) })
  return (
    <>
      <defs><filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9" /></filter></defs>
      {parts[glow]?.shapes.map((s, i) => <Shape key={i} s={s} className="part-glow" filter="url(#soft)"
        {...(ring > 35 ? { fill: 'none', stroke: '#ffe14d', strokeWidth: 30 } : { fill: '#ffe14d' })} /> /* round a face, not over it */)}
      {parts[wrong]?.shapes.map((s, i) => <Shape key={i} s={s} fill="#ffffff" className="part-wrong" />)}
      {onPart && Object.entries(parts).map(([id, p]) => p.shapes.map((s, i) => (
        <Shape key={id + i} s={s} fill="transparent" data-part={id} onPointerDown={press(id, p.also?.[i])} style={{ cursor: 'pointer' }} />
      )))}
      {markers?.map((id, i) => {
        const [x, y] = at[id]
        return (
          <g key={id} data-marker={id} className="marker" style={{ '--d': `${i * 0.18}s` }} onPointerDown={press(id)}>
            <circle cx={x} cy={y} r={Math.max(58, ring)} fill="transparent" />
            <g className="marker-ring" style={{ transformOrigin: `${x}px ${y}px` }}>
              <circle cx={x} cy={y} r={ring} fill="#fff" fillOpacity={ring > 35 ? 0 : 0.22} stroke={INK} strokeWidth="14" />
              <circle cx={x} cy={y} r={ring} fill="none" stroke="#ffe14d" strokeWidth="8" />
            </g>
          </g>
        )
      })}
    </>
  )
}

// The family tree. Everyone is related to the child marked "YO".
import { POSITIONS } from '../data/positions.js'
import Zones from './Zones.jsx'

const INK = '#2a2250', AT = POSITIONS.family, R = 60
const LOOK = {
  abuelo: { skin: '#f0b48c', hair: '#d9dbe6', style: 'bald', shirt: '#4c8f5a', glasses: 1, tache: 1, bg: '#cfeaf7' },
  abuela: { skin: '#f6c39c', hair: '#d9dbe6', style: 'bun', shirt: '#b45bc0', glasses: 1, bg: '#ffe0ea' },
  tio: { skin: '#dc9a6c', hair: '#2f2430', style: 'short', shirt: '#f29a2e', beard: 1, bg: '#cfeaf7' },
  tia: { skin: '#f3b58b', hair: '#c9562b', style: 'curly', shirt: '#2f9e8f', bg: '#ffe0ea' },
  madre: { skin: '#f6c39c', hair: '#6b3520', style: 'long', shirt: '#f0503c', bg: '#ffe0ea' },
  padre: { skin: '#eeb088', hair: '#4a2a1c', style: 'short', shirt: '#2b78dc', tache: 1, bg: '#cfeaf7' },
  prima: { skin: '#e3a578', hair: '#b04a26', style: 'pigtails', shirt: '#ffcb1f', kid: 1, bg: '#ffe0ea' },
  primo: { skin: '#e3a578', hair: '#2f2430', style: 'spiky', shirt: '#56b947', kid: 1, bg: '#cfeaf7' },
  hermano: { skin: '#f3b58b', hair: '#8a4a2c', style: 'short', shirt: '#9355d6', kid: 1, bg: '#cfeaf7' },
  hermana: { skin: '#f6c39c', hair: '#6b3520', style: 'pony', shirt: '#ff8fb0', kid: 1, bg: '#ffe0ea' },
  yo: { skin: '#f3b58b', hair: '#6b3520', style: 'short', shirt: '#f0503c', kid: 1, bg: '#fff2b8' },
  bebe: { skin: '#f9cba6', hair: '#8a4a2c', style: 'curl', shirt: '#8edcc0', kid: 1, dummy: 1, bg: '#fff' },
}

const FRONT = {
  short: 'M-31 -6C-38 -48 38 -48 31 -6C25 -17 12 -23 2 -23C-12 -22 -24 -16 -31 -6Z',
  long: 'M-32 2C-38 -48 38 -48 32 2C26 -14 8 -20 -4 -28C-10 -16 -26 -12 -32 2Z',
  spiky: 'M-31 -6L-38 -28L-24 -26L-22 -44L-8 -33L2 -48L11 -33L25 -43L25 -26L38 -27L31 -6C20 -20 -20 -20 -31 -6Z',
}
FRONT.bun = FRONT.pony = FRONT.pigtails = FRONT.curly = FRONT.long

function Person({ skin, hair, style, shirt, glasses, tache, beard, dummy, kid }) {
  return (
    <g transform={kid ? 'translate(0 7) scale(.94)' : undefined}>
      {style === 'long' && <path d="M-40 34C-52 -58 52 -58 40 34Q0 46 -40 34Z" fill={hair} />}
      {style === 'bun' && <circle cx="0" cy="-43" r="14" fill={hair} />}
      {style === 'curly' && <g fill={hair}>{[[-36, 14], [-40, -6], [-34, -26], [-18, -40], [2, -44], [22, -39], [35, -25], [40, -5], [36, 15]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="14" />)}</g>}
      {style === 'pigtails' && <g fill={hair}><ellipse cx="-43" cy="4" rx="12" ry="20" /><ellipse cx="43" cy="4" rx="12" ry="20" /></g>}
      {style === 'pony' && <path d="M22 -34C58 -40 58 6 42 30C38 14 36 -8 22 -18Z" fill={hair} />}
      <path d="M-50 70C-48 40 -24 34 0 34C24 34 48 40 50 70Z" fill={shirt} />
      <path d="M-11 20H11V38Q0 48 -11 38Z" fill={skin} /><path d="M-11 27Q0 35 11 27V31Q0 40 -11 32Z" fill={INK} opacity=".14" />
      <circle cx="-31" cy="0" r="7" fill={skin} /><circle cx="31" cy="0" r="7" fill={skin} />
      <path d="M0 -36C20 -36 31 -22 31 -3C31 18 18 31 0 31C-18 31 -31 18 -31 -3C-31 -22 -20 -36 0 -36Z" fill={skin} />
      {beard && <path d="M-31 0C-32 44 32 44 31 0C24 12 14 10 0 10C-14 10 -24 12 -31 0Z" fill={hair} />}
      {style === 'bald' ? <g fill={hair}><ellipse cx="-31" cy="-11" rx="7" ry="12" /><ellipse cx="31" cy="-11" rx="7" ry="12" /></g>
        : style === 'curl' ? <path d="M-8 -34C-6 -48 12 -46 8 -34C6 -28 -2 -30 0 -36" fill="none" stroke={hair} strokeWidth="6" strokeLinecap="round" />
        : <path d={FRONT[style]} fill={hair} />}
      <g fill={INK}><circle cx="-12" cy="0" r="4.6" /><circle cx="12" cy="0" r="4.6" /></g><g fill="#fff"><circle cx="-10.5" cy="-1.6" r="1.6" /><circle cx="13.5" cy="-1.6" r="1.6" /></g>
      <g fill="#f58a78" opacity=".55"><circle cx="-20" cy="10" r="5" /><circle cx="20" cy="10" r="5" /></g>
      {glasses && <path d="M-22 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M2 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M-2 -1h4" fill="none" stroke={INK} strokeWidth="3" />}
      {dummy ? <g><circle cx="0" cy="16" r="9" fill="#2b78dc" /><circle cx="0" cy="16" r="4" fill="#fff" /></g>
        : <path d="M-9 14Q0 25 9 14Z" fill={beard ? '#fff' : '#7c1f3a'} stroke={beard ? '#fff' : '#7c1f3a'} strokeWidth="2" strokeLinejoin="round" />}
      {tache && <path d="M0 9C-6 5 -14 8 -16 14C-9 15 -4 14 0 12C4 14 9 15 16 14C14 8 6 5 0 9Z" fill={hair} />}
    </g>
  )
}

const Frame = ({ id, x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={R + 5} fill={INK} opacity=".18" cy="5" /><circle r={R} fill={LOOK[id].bg} />
    <g clipPath="url(#frame)"><Person {...LOOK[id]} /></g>
    <circle r={R} fill="none" stroke={id === 'yo' ? '#ffc928' : '#fff'} strokeWidth="9" />
  </g>
)
const circle = (id, r = R) => ({ shapes: [['c', ...AT[id], r]] })
export const PARTS = Object.fromEntries(Object.keys(AT).map((id) => [id, circle(id, ['bebe', 'gato', 'perro'].includes(id) ? 68 : 62)]))
const YO = [535, 490]

export default function Tree({ mood, ...zones }) {
  return (
    <svg viewBox="10 16 740 850" className="child" role="img" aria-label="A family tree">
      <defs><clipPath id="frame"><circle r={R} /></clipPath></defs>
      <path d="M330 860C356 760 350 660 340 560H440C430 660 424 760 456 860Z" fill="#a8703f" /><path d="M408 560H440C430 660 424 760 456 860H420C404 760 404 660 408 560Z" fill="#8a5730" />
      <g fill="#3f9d4f"><circle cx="380" cy="120" r="190" /><circle cx="140" cy="300" r="180" /><circle cx="620" cy="300" r="180" /><circle cx="190" cy="480" r="165" /><circle cx="560" cy="480" r="185" /><circle cx="380" cy="380" r="230" /></g>
      <g fill="#58b863"><circle cx="370" cy="110" r="160" /><circle cx="140" cy="290" r="150" /><circle cx="610" cy="290" r="150" /><circle cx="190" cy="466" r="138" /><circle cx="560" cy="466" r="156" /><circle cx="380" cy="360" r="200" /></g>
      <g fill="none" stroke="#fff6e6" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
        <path d="M300 96H460M380 96V190M230 230V190H530V230M90 290H230M530 290H670M160 290V390M90 430V390H230V430M600 290V390M400 430V390H670V430M535 390V430" />
      </g>
      {['abuelo', 'abuela', 'tio', 'tia', 'madre', 'padre', 'prima', 'primo', 'hermano', 'hermana'].map((id) => <Frame key={id} id={id} x={AT[id][0]} y={AT[id][1]} />)}
      <Frame id="yo" x={YO[0]} y={YO[1]} />
      <g transform={`translate(${YO[0]} ${YO[1] + 66})`}><rect x="-36" y="-19" width="72" height="40" rx="18" fill="#ffc928" stroke={INK} strokeWidth="5" /><text textAnchor="middle" y="11" fontSize="30" fontWeight="800" fill={INK}>YO</text></g>
      {/* on the grass */}
      <g transform="translate(600 740)">
        <ellipse cx="0" cy="72" rx="86" ry="14" fill={INK} opacity=".2" />
        <g transform="translate(0 -18)"><Person {...LOOK.bebe} /></g>
        <path d="M-74 18H74L60 66Q56 76 44 76H-44Q-56 76 -60 66Z" fill="#e0a052" /><path d="M-68 34H68M-64 52H64" stroke="#b87531" strokeWidth="6" /><path d="M-80 14Q-80 4 -70 4H70Q80 4 80 14Q80 26 70 26H-70Q-80 26 -80 14Z" fill="#fff6e6" />
      </g>
      <g transform="translate(240 790)">
        <ellipse cx="0" cy="62" rx="66" ry="11" fill={INK} opacity=".2" />
        <path d="M44 40C70 34 72 10 62 0" fill="none" stroke="#c98a4e" strokeWidth="14" strokeLinecap="round" />
        <path d="M-40 60C-44 10 44 10 40 60Z" fill="#dba063" /><path d="M-20 60C-22 34 22 34 20 60Z" fill="#fff1dc" />
        <path d="M0 -58C30 -58 42 -38 40 -14C38 10 20 20 0 20C-20 20 -38 10 -40 -14C-42 -38 -30 -58 0 -58Z" fill="#dba063" />
        <path d="M-30 -52C-58 -50 -60 -10 -46 4C-34 -2 -34 -30 -30 -52ZM30 -52C58 -50 60 -10 46 4C34 -2 34 -30 30 -52Z" fill="#8a5730" />
        <ellipse cx="0" cy="2" rx="21" ry="16" fill="#fff1dc" /><ellipse cx="0" cy="-7" rx="9" ry="6.5" fill={INK} /><path d="M-9 7Q0 14 9 7" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" /><path d="M-6 11H6V19Q0 27 -6 19Z" fill="#ff8398" />
        <g fill={INK}><circle cx="-16" cy="-22" r="6" /><circle cx="16" cy="-22" r="6" /></g><g fill="#fff"><circle cx="-14" cy="-24" r="2" /><circle cx="18" cy="-24" r="2" /></g>
      </g>
      <g transform="translate(100 790)">
        <ellipse cx="0" cy="62" rx="60" ry="11" fill={INK} opacity=".2" />
        <path d="M-34 52C-66 50 -66 14 -52 6" fill="none" stroke="#7d86a5" strokeWidth="13" strokeLinecap="round" />
        <path d="M-36 60C-40 12 40 12 36 60Z" fill="#98a1be" /><path d="M-17 60C-19 36 19 36 17 60Z" fill="#fff" />
        <path d="M-40 -18L-38 -62L-14 -46H14L38 -62L40 -18C42 10 20 20 0 20C-20 20 -42 10 -40 -18Z" fill="#98a1be" /><path d="M-32 -48L-31 -34L-22 -42ZM32 -48L31 -34L22 -42Z" fill="#ffb7c4" />
        <path d="M-9 -44V-32M0 -46V-30M9 -44V-32" stroke="#6b7494" strokeWidth="5" strokeLinecap="round" />
        <g fill="#fff"><circle cx="-16" cy="-15" r="9" /><circle cx="16" cy="-15" r="9" /></g><g fill={INK}><circle cx="-15" cy="-14" r="6" /><circle cx="15" cy="-14" r="6" /></g>
        <path d="M-5 -3H5L0 3Z" fill="#ff8398" /><path d="M0 3Q-5 10 -11 6M0 3Q5 10 11 6" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" /><path d="M-26 0L-48 -4M-26 6L-46 10M26 0L48 -4M26 6L46 10" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <Zones ring={64} parts={PARTS} at={AT} {...zones} />
    </svg>
  )
}

// The four animal buddies. All share the same eyes, cheeks and flat shading so
// they look like one family. mood: 'idle' | 'happy' | 'oops'

import { APRON, ApronShape } from './Cafe.jsx'

export const BUDDIES = {
  flamenco: { name: 'Flamingo', color: '#ff7fa3' },
  pulpo: { name: 'Octopus', color: '#9b6bdf' },
  gecko: { name: 'Gecko', color: '#56b947' },
  cangrejo: { name: 'Crab', color: '#f2603c' },
}

const INK = '#2a2250'

function Eyes({ x1, x2, y, r = 17, mood }) {
  return (
    <g>
      {[x1, x2].map((x, i) => (
        <g key={i} className="blink" style={{ transformOrigin: `${x}px ${y}px` }}>
          {mood === 'happy' ? (
            <path
              d={`M${x - r * 0.75} ${y + r * 0.3} Q${x} ${y - r * 1.05} ${x + r * 0.75} ${y + r * 0.3}`}
              fill="none" stroke={INK} strokeWidth={r * 0.38} strokeLinecap="round"
            />
          ) : (
            <>
              <circle cx={x} cy={y} r={r} fill="#fff" />
              <circle cx={x + (mood === 'oops' ? 0 : 1)} cy={y + (mood === 'oops' ? r * 0.25 : 1)} r={r * 0.62} fill={INK} />
              <circle cx={x + r * 0.26} cy={y - r * 0.22} r={r * 0.22} fill="#fff" />
            </>
          )}
        </g>
      ))}
    </g>
  )
}

function Mouth({ x, y, w = 16, mood }) {
  if (mood === 'happy')
    return (
      <g>
        <path d={`M${x - w} ${y - 3} Q${x} ${y} ${x + w} ${y - 3} Q${x + w * 0.8} ${y + w * 1.15} ${x} ${y + w * 1.15} Q${x - w * 0.8} ${y + w * 1.15} ${x - w} ${y - 3}Z`} fill="#7c1f3a" />
        <ellipse cx={x} cy={y + w * 0.8} rx={w * 0.5} ry={w * 0.32} fill="#ff8fa0" />
      </g>
    )
  const d = mood === 'oops'
    ? `M${x - w * 0.6} ${y + 5} Q${x - w * 0.2} ${y - 2} ${x} ${y + 4} T${x + w * 0.6} ${y + 3}`
    : `M${x - w * 0.8} ${y} Q${x} ${y + w * 0.9} ${x + w * 0.8} ${y}`
  return <path d={d} fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
}

const Cheeks = ({ x1, x2, y, fill }) => (
  <g fill={fill} opacity=".75">
    <ellipse cx={x1} cy={y} rx="11" ry="7" />
    <ellipse cx={x2} cy={y} rx="11" ry="7" />
  </g>
)

function Flamenco({ mood }) {
  return (
    <g>
      <g fill="none" stroke="#e8557f" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M128 190V250M128 250h-20M128 250h16" />
        <path d="M148 188L174 212L136 222" />
      </g>
      <path d="M196 128C226 118 232 134 222 146C234 148 230 164 214 166Z" fill="#e8557f" />
      <path d="M70 150C72 116 112 104 150 110C190 114 216 130 214 154C210 188 168 204 130 200C94 197 68 182 70 150Z" fill="#ff8fb0" />
      <path d="M70 150C68 182 94 197 130 200C168 204 210 188 214 154C190 180 110 186 70 150Z" fill="#f36d95" />
      <g className="wing" style={{ transformOrigin: '120px 140px' }}>
        <path d="M112 132C140 118 184 124 198 146C190 156 180 156 174 153C172 166 158 168 152 163C142 174 118 168 112 132Z" fill="#ffb7cb" />
        <path d="M134 142C150 138 164 142 174 153M126 150C138 150 146 154 152 163" fill="none" stroke="#f36d95" strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="M92 158C50 150 48 118 74 104C92 94 92 84 88 72" fill="none" stroke="#ff8fb0" strokeWidth="27" strokeLinecap="round" />
      <ellipse cx="88" cy="58" rx="43" ry="39" fill="#ff8fb0" />
      <path d="M80 22C76 6 90 2 92 14C98 2 112 8 102 22Z" fill="#e8557f" />
      {/* beak, facing the viewer's left */}
      <path d="M58 60C38 56 20 66 18 84C17 95 27 98 32 90C40 82 54 86 64 80Z" fill="#ffd9a0" />
      <path d="M19 78C15 92 24 100 32 90C34 87 37 85 40 84C32 83 25 82 19 78Z" fill={INK} />
      {mood === 'happy' && <path d="M36 88C44 98 58 96 64 81C54 85 44 84 36 88Z" fill="#7c1f3a" />}
      <Eyes x1={70} x2={107} y={50} r={15} mood={mood} />
      <Cheeks x1={72} x2={116} y={74} fill="#f0557f" />
    </g>
  )
}

function Pulpo({ mood }) {
  return (
    <g>
      <g fill="none" stroke="#7f4fc7" strokeWidth="25" strokeLinecap="round">
        <path d="M80 176C66 214 40 206 30 226" />
        <path d="M160 176C174 214 200 206 210 226" />
      </g>
      <g fill="none" stroke="#9b6bdf" strokeWidth="27" strokeLinecap="round">
        <g className="wave-l" style={{ transformOrigin: '60px 158px' }}><path d="M64 158C34 170 14 150 22 126" /></g>
        <g className="wave-r" style={{ transformOrigin: '180px 158px' }}><path d="M176 158C206 170 226 150 218 126" /></g>
        <path d="M94 180C92 214 72 220 74 238" />
        <path d="M146 180C148 214 168 220 166 238" />
        <path d="M120 184V238" />
      </g>
      <g fill="#d9c2ff">
        <circle cx="120" cy="214" r="5" /><circle cx="120" cy="230" r="4" />
        <circle cx="84" cy="214" r="5" /><circle cx="156" cy="214" r="5" />
        <circle cx="25" cy="146" r="5" /><circle cx="215" cy="146" r="5" />
      </g>
      <path d="M120 14C180 14 206 60 200 106C197 134 186 148 186 166C186 192 54 192 54 166C54 148 43 134 40 106C34 60 60 14 120 14Z" fill="#a97bea" />
      <path d="M200 106C197 134 186 148 186 166C186 192 54 192 54 166C54 160 53 155 51 149C96 172 172 160 200 106Z" fill="#8f5dd6" />
      <ellipse cx="82" cy="48" rx="20" ry="11" fill="#cdaeff" transform="rotate(-34 82 48)" />
      <circle cx="158" cy="44" r="7" fill="#8f5dd6" /><circle cx="174" cy="62" r="5" fill="#8f5dd6" />
      <Eyes x1={90} x2={150} y={96} r={22} mood={mood} />
      <Mouth x={120} y={126} w={17} mood={mood} />
      <Cheeks x1={64} x2={176} y={124} fill="#ff8fc0" />
    </g>
  )
}

function Gecko({ mood }) {
  return (
    <g>
      <path d="M150 206C196 226 226 196 214 164C206 144 180 150 184 170C186 180 196 180 198 173" fill="none" stroke="#3f9d38" strokeWidth="19" strokeLinecap="round" />
      <g fill="none" stroke="#3f9d38" strokeWidth="24" strokeLinecap="round">
        <path d="M90 206C64 208 58 228 62 238" /><path d="M150 206C176 208 182 228 178 238" />
      </g>
      <g fill="#8ede6a">
        {[46, 60, 74, 164, 178, 192].map((x) => <circle key={x} cx={x} cy="244" r="9" />)}
      </g>
      <path d="M120 112C164 112 170 160 166 196C162 232 78 232 74 196C70 160 76 112 120 112Z" fill="#5fc44f" />
      <path d="M120 134C146 134 150 166 147 194C144 220 96 220 93 194C90 166 94 134 120 134Z" fill="#e6f7a8" />
      <path d="M97 172H143M96 190H144" stroke="#c9e683" strokeWidth="5" strokeLinecap="round" />
      <g fill="none" stroke="#5fc44f" strokeWidth="20" strokeLinecap="round">
        <g className="wave-l" style={{ transformOrigin: '84px 146px' }}><path d="M84 146C60 150 44 136 40 116" /></g>
        <path d="M156 146C176 156 180 172 166 184" />
      </g>
      <g fill="#8ede6a" className="wave-l" style={{ transformOrigin: '84px 146px' }}>
        <circle cx="26" cy="110" r="9" /><circle cx="39" cy="101" r="9" /><circle cx="53" cy="108" r="9" />
      </g>
      <path d="M66 40C70 14 98 14 104 32H136C142 14 170 14 174 40C196 54 204 82 186 102C168 122 72 122 54 102C36 82 44 54 66 40Z" fill="#6fd35d" />
      <path d="M195 74C194 98 160 117 120 117C80 117 46 98 45 74C42 86 45 94 54 102C72 122 168 122 186 102C195 93 198 84 195 74Z" fill="#4fae43" />
      <g fill="#ffd34d"><circle cx="120" cy="46" r="7" /><circle cx="104" cy="58" r="4.5" /><circle cx="137" cy="58" r="4.5" /></g>
      <Eyes x1={84} x2={156} y={46} r={22} mood={mood} />
      <Mouth x={120} y={86} w={24} mood={mood} />
      <Cheeks x1={64} x2={176} y={84} fill="#ff9d7a" />
    </g>
  )
}

function Claw({ flip }) {
  return (
    <g transform={flip ? 'translate(240 0) scale(-1 1)' : undefined}>
      <g className="wave-l" style={{ transformOrigin: '58px 160px' }}>
        <path d="M62 164C40 160 32 142 36 122" fill="none" stroke="#d9481f" strokeWidth="17" strokeLinecap="round" />
        <path d="M34 126C6 118 2 82 24 62C26 78 32 84 40 86C40 74 46 66 56 62C72 86 62 122 34 126Z" fill="#f77048" />
        <path d="M34 126C16 121 9 105 11 88C22 108 46 110 63 92C62 110 51 124 34 126Z" fill="#dd4e28" />
      </g>
    </g>
  )
}

function Cangrejo({ mood }) {
  return (
    <g>
      <g fill="none" stroke="#d9481f" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
        <path d="M64 196L34 204L26 230M78 210L54 222L50 242M176 196L206 204L214 230M162 210L186 222L190 242" />
      </g>
      <Claw /><Claw flip />
      <path d="M94 136V98M146 136V98" stroke="#f77048" strokeWidth="13" strokeLinecap="round" />
      <path d="M120 124C182 124 202 158 194 186C186 218 154 226 120 226C86 226 54 218 46 186C38 158 58 124 120 124Z" fill="#f77048" />
      <path d="M195 172C186 202 150 208 120 208C90 208 54 202 45 172C44 177 45 182 46 186C54 218 86 226 120 226C154 226 186 218 194 186C195 182 196 177 195 172Z" fill="#dd4e28" />
      <ellipse cx="84" cy="146" rx="18" ry="8" fill="#ffa27e" transform="rotate(-18 84 146)" />
      <g fill="#ffc53d"><circle cx="120" cy="140" r="6" /><circle cx="138" cy="144" r="4" /><circle cx="152" cy="151" r="3.5" /></g>
      <circle cx="94" cy="88" r="26" fill="#f77048" /><circle cx="146" cy="88" r="26" fill="#f77048" />
      <Eyes x1={94} x2={146} y={88} r={20} mood={mood} />
      <Mouth x={120} y={176} w={22} mood={mood} />
      <Cheeks x1={74} x2={166} y={178} fill="#ffb08a" />
    </g>
  )
}

// Things from the shop. Each is drawn around 0,0 and placed on every buddy at
// its own spot: [x, y, size].
const SPOTS = {
  flamenco: { head: [88, 26, 0.92], eyes: [88, 50, 0.72], neck: [66, 112, 0.7] },
  pulpo: { head: [120, 26, 1.25], eyes: [120, 96, 1.15], neck: [120, 160, 1.25] },
  gecko: { head: [120, 26, 1.05], eyes: [120, 46, 1.38], neck: [120, 122, 1] },
  cangrejo: { head: [120, 66, 1.05], eyes: [120, 88, 1.02], neck: [120, 208, 1.1] },
}
const APRON_AT = { flamenco: [138, 158, 0.85], pulpo: [120, 184, 1], gecko: [120, 176, 0.95], cangrejo: [120, 186, 0.95] }
const GOLD = '#ffc928', GOLD_D = '#d98a00'
const lens = (fill, r = 21) => <><circle cx="-26" cy="0" r={r} fill={fill} /><circle cx="26" cy="0" r={r} fill={fill} /></>
const WEAR = {
  paja: <><ellipse cx="0" cy="4" rx="58" ry="12" fill="#f2cf7a" /><path d="M-32 2C-32 -42 32 -42 32 2Q0 12 -32 2Z" fill="#ffe09a" /><path d="M-33 -10Q0 2 33 -10V2Q0 13 -33 2Z" fill="#f0503c" /><path d="M-58 4Q0 26 58 4Q30 20 0 20Q-30 20 -58 4Z" fill="#d9ac4c" /></>,
  flor: <g transform="translate(26 4)"><g fill="#ff5f95">{[0, 72, 144, 216, 288].map((a) => <circle key={a} r="13" cx={Math.sin((a * Math.PI) / 180) * 15} cy={-Math.cos((a * Math.PI) / 180) * 15} />)}</g><circle r="10" fill={GOLD} /><path d="M-22 14C-40 12 -42 26 -34 30C-26 30 -20 24 -22 14Z" fill="#46b65b" /></g>,
  gorra: <><path d="M-34 6C-36 -40 36 -40 34 6Z" fill="#2f7fd0" /><path d="M-34 6C-60 4 -70 14 -66 20C-40 12 -10 12 34 6Z" fill="#1f5fa3" /><circle cx="0" cy="-30" r="5" fill="#fff" /><path d="M0 -12l4 8l9 1l-7 6l2 9l-8 -4l-8 4l2 -9l-7 -6l9 -1z" fill="#fff" transform="translate(0 -4) scale(.8)" /></>,
  pirata: <><path d="M-62 8C-50 -8 -34 -40 0 -44C34 -40 50 -8 62 8C30 -4 -30 -4 -62 8Z" fill={INK} /><path d="M-62 8C-30 -4 30 -4 62 8C30 14 -30 14 -62 8Z" fill={GOLD} /><circle cx="0" cy="-22" r="10" fill="#fff" /><g fill={INK}><circle cx="-4" cy="-23" r="2.6" /><circle cx="4" cy="-23" r="2.6" /></g><path d="M-5 -13H5V-8H-5Z" fill="#fff" /></>,
  corona: <><path d="M-34 8L-40 -30L-19 -14L0 -40L19 -14L40 -30L34 8Q0 18 -34 8Z" fill={GOLD} stroke={GOLD_D} strokeWidth="4" strokeLinejoin="round" /><circle cx="0" cy="-4" r="6" fill="#f0503c" /><circle cx="-20" cy="-1" r="4.5" fill="#2f7fd0" /><circle cx="20" cy="-1" r="4.5" fill="#2f7fd0" /></>,
  sol: <>{lens(INK)}<path d="M-8 -3Q0 -9 8 -3" fill="none" stroke={INK} strokeWidth="6" /><path d="M-38 4L-24 -12M14 4L28 -12" stroke="#7d86b8" strokeWidth="6" strokeLinecap="round" /></>,
  corazones: <>{[-26, 26].map((x) => <path key={x} transform={`translate(${x} 0)`} d="M0 21C-34 2 -24 -24 -8 -20Q0 -18 0 -10Q0 -18 8 -20C24 -24 34 2 0 21Z" fill="#ff4f7e" fillOpacity=".82" stroke="#c91f54" strokeWidth="4" />)}<path d="M-7 -4H7" stroke="#c91f54" strokeWidth="5" /></>,
  buceo: <><path d="M52 -8C66 -8 68 -20 66 -58" fill="none" stroke="#ff9a1f" strokeWidth="10" strokeLinecap="round" /><rect x="-54" y="-25" width="108" height="48" rx="22" fill="#9be3ff" fillOpacity=".4" stroke="#1693a5" strokeWidth="8" /><path d="M-36 -10L-26 -16" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></>,
  pajarita: <><path d="M0 0L-32 -17V17ZM0 0L32 -17V17Z" fill="#f0503c" stroke="#b8301f" strokeWidth="4" strokeLinejoin="round" /><circle r="9" fill="#ff7a66" stroke="#b8301f" strokeWidth="4" /><g fill="#fff"><circle cx="-20" cy="0" r="3.5" /><circle cx="20" cy="0" r="3.5" /></g></>,
  collar: <>{[-44, -30, -15, 0, 15, 30, 44].map((x, i) => <g key={x} transform={`translate(${x} ${18 - (x * x) / 90})`}><circle r="11" fill={['#ff5f95', '#ffc928', '#fff', '#ff9a1f'][i % 4]} /><circle r="4" fill={i % 4 === 1 ? '#f0503c' : GOLD} /></g>)}</>,
  medalla: <><path d="M-24 -20L0 14L24 -20" fill="none" stroke="#2f7fd0" strokeWidth="11" strokeLinejoin="round" /><circle cx="0" cy="22" r="17" fill={GOLD} stroke={GOLD_D} strokeWidth="4" /><path d="M0 11l3.4 7l7.6 1l-5.5 5.3l1.3 7.7l-6.8 -3.7l-6.8 3.7l1.3 -7.7l-5.5 -5.3l7.6 -1z" fill="#fff" /></>,
}
export const SHOP = [
  { id: 'flor', slot: 'head', price: 10, name: 'Flower' }, { id: 'pajarita', slot: 'neck', price: 10, name: 'Bow tie' },
  { id: 'gorra', slot: 'head', price: 15, name: 'Cap' }, { id: 'sol', slot: 'eyes', price: 20, name: 'Sunglasses' },
  { id: 'collar', slot: 'neck', price: 20, name: 'Flower necklace' }, { id: 'paja', slot: 'head', price: 25, name: 'Straw hat' },
  { id: 'buceo', slot: 'eyes', price: 30, name: 'Snorkel' }, { id: 'corazones', slot: 'eyes', price: 35, name: 'Heart glasses' },
  { id: 'pirata', slot: 'head', price: 40, name: 'Pirate hat' }, { id: 'medalla', slot: 'neck', price: 50, name: 'Medal' },
  { id: 'corona', slot: 'head', price: 60, name: 'Crown' },
]
export const Accessory = ({ id }) => <svg viewBox="-72 -62 144 112" aria-hidden="true">{WEAR[id]}</svg>

const ART = { flamenco: Flamenco, pulpo: Pulpo, gecko: Gecko, cangrejo: Cangrejo }

export default function Buddy({ kind, mood = 'idle', className = '', wear, apron }) {
  const Art = ART[kind] ?? Pulpo
  return (
    <svg viewBox="0 0 240 260" className={`buddy buddy-${mood} ${className}`} aria-hidden="true">
      <ellipse cx="120" cy="248" rx="80" ry="9" fill="#2a2250" opacity=".16" />
      <g className="buddy-body"><Art mood={mood} />
        {APRON[apron] && <g transform={`translate(${(APRON_AT[kind] ?? APRON_AT.pulpo).slice(0, 2).join(' ')}) scale(${(APRON_AT[kind] ?? APRON_AT.pulpo)[2]})`}><ApronShape kind={apron} /></g>}
        {['neck', 'eyes', 'head'].map((slot) => {
          if (!WEAR[wear?.[slot]]) return null
          const [x, y, s] = (SPOTS[kind] ?? SPOTS.pulpo)[slot]
          return <g key={slot} transform={`translate(${x} ${y}) scale(${s})`}>{WEAR[wear[slot]]}</g>
        })}</g>
    </svg>
  )
}

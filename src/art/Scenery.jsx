// Shared pieces of the seaside town, and the two backdrops made from them.
// Backdrops fill the screen (edges may be cropped), so nothing you must tap
// lives in here.

const WALL = '#fff4e0', WALL_D = '#f0dcc0', ROOF = '#e2683c', ROOF_D = '#c4512a', BLUE = '#2f7fd0', INK = '#2a2250'

function Sky({ id }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3fb4ee" /><stop offset=".7" stopColor="#a9e3f7" /><stop offset="1" stopColor="#fdf0c8" />
        </linearGradient>
        <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1787c4" /><stop offset="1" stopColor="#35c3cf" />
        </linearGradient>
      </defs>
      <rect x="-200" y="-200" width="1580" height="800" fill={`url(#${id}-sky)`} />
    </>
  )
}

const Sun = ({ x, y }) => (
  <g>
    <circle cx={x} cy={y} r="92" fill="#fff3b0" opacity=".45" className="sun-halo" style={{ transformOrigin: `${x}px ${y}px` }} />
    <circle cx={x} cy={y} r="60" fill="#ffd84d" />
    <circle cx={x - 14} cy={y - 14} r="38" fill="#ffe788" />
  </g>
)

const Cloud = ({ x, y, s = 1, d = 60 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g className="cloud" style={{ '--t': `${d}s` }}>
      <path d="M0 40C-30 40 -34 4 -4 4C2 -28 48 -32 60 -6C84 -20 112 0 104 20C124 24 120 42 100 42Z" fill="#fff" />
      <path d="M-20 30C10 40 80 38 112 28C114 38 108 42 100 42H0C-10 42 -18 38 -20 30Z" fill="#dff1fa" />
    </g>
  </g>
)

function Window({ x, y, w = 24, h = 36, open }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill="#3a4c7a" />
      <path d={`M${x + 4} ${y + 6}L${x + w - 8} ${y + 4}L${x + 4} ${y + h * 0.55}Z`} fill="#7f98cc" />
      {open && <>
        <rect x={x - 12} y={y - 1} width="12" height={h + 2} rx="2" fill={BLUE} />
        <rect x={x + w} y={y - 1} width="12" height={h + 2} rx="2" fill={BLUE} />
        <path d={`M${x - 9} ${y + 8}h6M${x - 9} ${y + 16}h6M${x - 9} ${y + 24}h6M${x + w + 3} ${y + 8}h6M${x + w + 3} ${y + 16}h6M${x + w + 3} ${y + 24}h6`} stroke="#1f5fa3" strokeWidth="2.5" />
      </>}
    </g>
  )
}

function House({ x, y, w, h, color = WALL, shade = WALL_D, roof = 'tile', balcony, wins = 2 }) {
  const gap = w / wins
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={color} />
      <rect x={x + w - 16} y={y} width="16" height={h} fill={shade} />
      {roof === 'tile' ? (
        <>
          <path d={`M${x - 10} ${y + 6}L${x + 14} ${y - 34}H${x + w - 14}L${x + w + 10} ${y + 6}Z`} fill={ROOF} />
          <path d={`M${x - 10} ${y + 6}H${x + w + 10}V${y + 14}H${x - 10}Z`} fill={ROOF_D} />
          <path d={Array.from({ length: Math.floor(w / 18) }, (_, i) => `M${x + 14 + i * 18} ${y - 28}v28`).join('')} stroke={ROOF_D} strokeWidth="4" strokeLinecap="round" opacity=".7" />
        </>
      ) : (
        <rect x={x - 6} y={y - 10} width={w + 12} height="14" rx="4" fill={shade} />
      )}
      {Array.from({ length: wins }, (_, i) => <Window key={i} x={x + gap * i + gap / 2 - 14} y={y + 34} open />)}
      {balcony && (
        <g>
          <rect x={x + 12} y={y + 78} width={w - 28} height="6" rx="3" fill={INK} />
          <path d={Array.from({ length: Math.floor((w - 28) / 9) }, (_, i) => `M${x + 16 + i * 9} ${y + 60}v20`).join('')} stroke={INK} strokeWidth="2.5" />
          <rect x={x + 12} y={y + 57} width={w - 28} height="4" rx="2" fill={INK} />
          {[0.22, 0.5, 0.76].map((f, i) => (
            <g key={i}><circle cx={x + w * f} cy={y + 56} r="8" fill="#e8347a" /><circle cx={x + w * f + 9} cy={y + 60} r="6" fill="#ff6fa3" /><circle cx={x + w * f - 7} cy={y + 62} r="5" fill="#4fae43" /></g>
          ))}
        </g>
      )}
    </g>
  )
}

function Church({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width="150" height="170" fill={WALL} /><rect x="130" y="0" width="20" height="170" fill={WALL_D} />
      <path d="M6 2C6 -74 144 -74 144 2Z" fill="#2a78c9" />
      <path d="M144 2C144 -40 112 -58 82 -56C112 -44 122 -20 120 2Z" fill="#1d5ea6" />
      <path d="M75 -56C50 -44 40 -22 40 2M75 -56C84 -40 88 -20 88 2" fill="none" stroke="#fff" strokeWidth="5" opacity=".75" />
      <path d="M75 -58V-88M65 -78H85" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <rect x="-56" y="-70" width="58" height="240" fill={WALL} /><rect x="-10" y="-70" width="12" height="240" fill={WALL_D} />
      <path d="M-64 -66L-27 -112L10 -66Z" fill={ROOF} />
      <path d="M-42 -14V-34C-42 -52 -14 -52 -14 -34V-14Z" fill="#3a4c7a" />
      <path d="M-28 -40C-20 -40 -19 -26 -17 -22H-39C-37 -26 -36 -40 -28 -40Z" fill="#ffd34d" />
      <circle cx="75" cy="44" r="18" fill="#3a4c7a" /><path d="M75 26V62M57 44H93" stroke={WALL} strokeWidth="4" />
    </g>
  )
}

export const Palm = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-12 0C-6 -90 -2 -170 22 -248L40 -244C24 -170 18 -90 18 0Z" fill="#b57a43" />
    <path d="M6 0C10 -90 18 -170 34 -246L40 -244C24 -170 18 -90 18 0Z" fill="#935d2f" />
    <path d="M-6 -40Q6 -32 17 -40M-3 -86Q8 -78 19 -86M2 -132Q12 -124 23 -132M8 -178Q18 -170 29 -178" fill="none" stroke="#7d4d25" strokeWidth="5" strokeLinecap="round" />
    <g className="palm" style={{ transformOrigin: '31px -246px' }}>
      <path d="M31 -246C-10 -300 -70 -290 -98 -232C-60 -256 -20 -252 31 -246Z" fill="#2f9447" />
      <path d="M31 -246C70 -304 134 -290 158 -230C120 -256 84 -250 31 -246Z" fill="#2f9447" />
      <path d="M31 -246C-20 -262 -64 -222 -66 -168C-40 -206 -6 -226 31 -246Z" fill="#46b65b" />
      <path d="M31 -246C82 -260 126 -220 126 -164C102 -204 68 -226 31 -246Z" fill="#46b65b" />
      <path d="M31 -246C10 -310 40 -350 86 -352C62 -322 52 -290 31 -246Z" fill="#46b65b" />
      <circle cx="22" cy="-238" r="11" fill="#8a4f22" /><circle cx="42" cy="-236" r="11" fill="#74401a" />
    </g>
  </g>
)

export const Parasol = ({ x, y, s = 1, a = '#f0503c', b = '#fff6e6', tilt = -10 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
    <rect x="-5" y="-170" width="10" height="180" rx="4" fill="#fff6e6" />
    <path d="M-120 -140C-110 -230 110 -230 120 -140Z" fill={a} />
    <path d="M-72 -140C-68 -190 -40 -206 0 -208C-24 -190 -28 -168 -28 -140ZM72 -140C68 -190 40 -206 0 -208C24 -190 28 -168 28 -140Z" fill={b} />
    <path d="M-120 -140q12 14 24 0q12 14 24 0q11 14 22 0q11 14 22 0q14 14 28 0q14 14 28 0q11 14 22 0q11 14 22 0q12 14 24 0Z" fill={a} />
    <circle cx="0" cy="-212" r="8" fill="#ffd34d" />
  </g>
)

function Boat({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><g className="boat">
      <path d="M0 -8V-96L52 -14Z" fill="#fff" /><path d="M-8 -14V-78L-42 -14Z" fill="#f0503c" />
      <path d="M-56 -8H64L48 18H-40Z" fill={INK} /><path d="M-56 -8H64L61 -2H-53Z" fill="#ffd34d" />
    </g></g>
  )
}

const Waves = ({ y, o = 0.5 }) => (
  <g className="waves" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity={o} fill="none">
    {[60, 260, 430, 640, 830, 1040].map((x, i) => <path key={x} d={`M${x} ${y + (i % 3) * 17}q14 -9 28 0t28 0`} />)}
  </g>
)

const Shell = ({ x, y, r = 0, c = '#ff9fb0' }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M0 14C-26 8 -26 -18 0 -20C26 -18 26 8 0 14Z" fill={c} /><path d="M0 12V-16M-3 11L-14 -12M3 11L14 -12" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8" />
  </g>
)

const Starfish = ({ x, y, r = 0 }) => (
  <path transform={`translate(${x} ${y}) rotate(${r})`} d="M0 -24L7 -8L24 -6L11 5L15 22L0 13L-15 22L-11 5L-24 -6L-7 -8Z" fill="#ff8a3c" stroke="#ff8a3c" strokeWidth="8" strokeLinejoin="round" />
)

function Bucket({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-34 -46Q0 -96 34 -46" fill="none" stroke="#fff6e6" strokeWidth="7" />
      <path d="M-40 -48H40L30 20H-30Z" fill="#2f7fd0" /><path d="M20 -48H40L30 20H14Z" fill="#1f5fa3" />
      <path d="M-42 -54H42V-40H-42Z" fill="#ffd34d" />
      <path d="M58 22L84 -52" stroke="#a8652e" strokeWidth="9" strokeLinecap="round" /><path d="M46 4L70 14L60 44Q40 40 40 26Z" fill="#f0503c" />
    </g>
  )
}

export function TownBackdrop() {
  return (
    <svg className="backdrop" viewBox="0 0 1180 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Sky id="t" />
      <Sun x={1010} y={128} />
      <Cloud x={90} y={90} s={1.1} d={70} /><Cloud x={800} y={190} s={0.8} d={90} /><Cloud x={330} y={190} s={0.6} d={80} />
      <Town />
      {/* promenade */}
      <rect x="-200" y="494" width="1580" height="42" fill="#f7e3c0" />
      <path d="M-200 500H1380" stroke="#fff" strokeWidth="8" />
      <path d={Array.from({ length: 40 }, (_, i) => `M${-190 + i * 40} 504v24`).join('')} stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      <rect x="-200" y="526" width="1580" height="14" fill="#d9b98a" />
      {/* sand */}
      <rect x="-200" y="538" width="1580" height="500" fill="#ffdc94" />
      <path d="M-200 600C100 570 300 640 620 606C900 576 1100 640 1380 600V1100H-200Z" fill="#fbcf7c" />
      <path d="M-200 730C200 690 420 770 700 736C980 704 1100 760 1380 730V1100H-200Z" fill="#f4c06a" />
      <Palm x={24} y={610} s={1.05} /><Palm x={1160} y={612} s={1.05} flip />
      <Shell x={92} y={760} r={-20} /><Starfish x={1096} y={764} r={14} /><Shell x={1030} y={792} r={24} c="#fff0f3" /><Starfish x={170} y={796} r={-10} />
    </svg>
  )
}

export function BeachBackdrop() {
  return (
    <svg className="backdrop" viewBox="0 0 1180 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Sky id="b" />
      <Sun x={500} y={176} />
      <Cloud x={120} y={130} d={80} /><Cloud x={980} y={150} s={0.8} d={65} />
      {/* headland with a little town */}
      <g transform="translate(790 236) scale(.52)">
        <path d="M-160 300C-90 170 60 140 160 170C330 110 620 150 900 300Z" fill="#58ad72" />
        <House x={90} y={130} w={110} h={150} /><Church x={290} y={110} /><House x={440} y={140} w={120} h={140} color="#ffc2b0" shade="#ee9f8b" />
        <House x={560} y={170} w={110} h={120} color="#ffe9a8" shade="#eccf7c" roof="flat" />
      </g>
      <rect x="-200" y="380" width="1580" height="240" fill="url(#b-sea)" />
      <Waves y={412} /><Waves y={480} o={0.35} />
      <Boat x={490} y={436} s={0.8} />
      <path className="foam" d="M-200 560C-60 540 60 580 200 562C340 544 460 586 600 566C740 546 880 588 1020 564C1140 546 1260 580 1380 560V640H-200Z" fill="#fff" />
      <path d="M-200 584C-40 566 70 602 210 586C350 570 470 608 610 590C750 572 880 610 1020 588C1140 570 1260 600 1380 584V1100H-200Z" fill="#ffdc94" />
      <path d="M-200 700C100 660 340 740 640 706C900 678 1100 736 1380 700V1100H-200Z" fill="#fbcf7c" />
      <Parasol x={1165} y={690} s={0.95} tilt={8} />
      <path d="M1010 716L1170 700L1210 748L1040 768Z" fill="#2f7fd0" /><path d="M1040 713L1068 710L1100 762L1070 765ZM1096 707L1124 704L1158 755L1128 758Z" fill="#fff6e6" />
      <Bucket x={470} y={770} />
      <Shell x={990} y={792} r={18} /><Starfish x={400} y={792} r={12} />
    </svg>
  )
}

function Town() {
  return (
    <>
      <path d="M-200 420C-60 290 90 250 250 320C400 220 560 230 700 320C840 240 1010 270 1380 400V560H-200Z" fill="#7cc58b" />
      <path d="M-200 450C20 350 200 350 380 400C560 330 800 340 1380 450V560H-200Z" fill="#58ad72" />
      <House x={-60} y={330} w={130} h={180} color="#ffd9a8" shade="#eebd84" balcony />
      <House x={70} y={290} w={120} h={220} balcony />
      <House x={190} y={350} w={110} h={160} color="#ffc2b0" shade="#ee9f8b" roof="flat" />
      <Church x={378} y={330} />
      <House x={528} y={356} w={120} h={150} color="#ffe9a8" shade="#eccf7c" />
      <House x={648} y={308} w={130} h={200} balcony />
      <House x={778} y={350} w={110} h={160} color="#a9dcef" shade="#83bfd8" roof="flat" />
      <House x={888} y={320} w={130} h={190} color="#ffc2b0" shade="#ee9f8b" balcony />
      <House x={1018} y={300} w={120} h={210} />
      <House x={1138} y={350} w={130} h={160} color="#ffe9a8" shade="#eccf7c" balcony />
    </>
  )
}

const Pot = ({ x, y, s = 1, c = '#e8347a' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g fill="#46a65b"><circle cx="-24" cy="-62" r="22" /><circle cx="22" cy="-64" r="24" /><circle cx="0" cy="-80" r="26" /></g>
    <g fill={c}><circle cx="-28" cy="-70" r="11" /><circle cx="4" cy="-92" r="12" /><circle cx="28" cy="-74" r="11" /><circle cx="-4" cy="-62" r="10" /></g>
    <path d="M-34 -48H34L24 10H-24Z" fill="#d9683a" /><path d="M12 -48H34L24 10H8Z" fill="#b84f26" /><rect x="-40" y="-56" width="80" height="16" rx="5" fill="#ea8350" />
  </g>
)
const Flower = ({ x, y, c }) => <g transform={`translate(${x} ${y})`}><path d="M0 0V26" stroke="#2f8a42" strokeWidth="5" /><g fill={c}><circle cx="-8" cy="0" r="7" /><circle cx="8" cy="0" r="7" /><circle cx="0" cy="-8" r="7" /><circle cx="0" cy="8" r="7" /></g><circle r="5" fill="#ffd84d" /></g>
const svg = { className: 'backdrop', viewBox: '0 0 1180 820', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true }

export function TerraceBackdrop() {
  return (
    <svg {...svg}>
      <Sky id="r" /><Sun x={320} y={140} /><Cloud x={90} y={110} s={0.9} d={70} /><Cloud x={620} y={80} s={0.8} d={85} />
      <defs><linearGradient id="r-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1787c4" /><stop offset="1" stopColor="#35c3cf" /></linearGradient></defs>
      <rect x="-200" y="430" width="1580" height="160" fill="url(#r-sea)" /><Waves y={456} o={0.4} /><Boat x={400} y={474} s={0.8} />
      <rect x="-200" y="560" width="1580" height="100" fill="#5aa9dc" /><rect x="-200" y="548" width="1580" height="22" fill="#fff" /><rect x="-200" y="642" width="1580" height="20" fill="#3f8cc2" />
      <rect x="-200" y="660" width="1580" height="400" fill="#dd8557" />
      <path d={Array.from({ length: 30 }, (_, i) => `M${-1200 + i * 120} 1060L${190 + (i - 10) * 60} 660`).join('') + 'M-200 712H1380M-200 782H1380'} stroke="#c56d40" strokeWidth="5" />
      <Pot x={440} y={740} s={1.1} /><Pot x={36} y={650} s={0.7} c="#ffcb1f" />
    </svg>
  )
}

export function MarketBackdrop() {
  return (
    <svg {...svg}>
      <Sky id="m" /><Sun x={310} y={130} /><Cloud x={100} y={90} d={70} /><Cloud x={560} y={120} s={0.7} d={85} />
      <Town />
      <rect x="-200" y="506" width="1580" height="600" fill="#f3d9ae" />
      <path d={[540, 590, 655, 735].map((y) => `M-200 ${y}H1380`).join('') + Array.from({ length: 26 }, (_, i) => `M${-1400 + i * 160} 1060L${-60 + i * 50} 506`).join('')} stroke="#e2bf8a" strokeWidth="5" fill="none" />
      <Pot x={440} y={650} s={0.9} c="#ff8fb0" />
      <path d="M-200 60Q200 190 600 60" fill="none" stroke="#fff" strokeWidth="4" />
      {Array.from({ length: 10 }, (_, i) => { const x = -10 + i * 82, t = (x + 200) / 800, y = 60 + 260 * t * (1 - t) * 0.97; return <path key={i} d={`M${x - 15} ${y - 2}H${x + 15}L${x} ${y + 34}Z`} fill={['#f0503c', '#ffc928', '#2f7fd0', '#56b947'][i % 4]} /> })}
    </svg>
  )
}

export function GardenBackdrop() {
  return (
    <svg {...svg}>
      <Sky id="g" /><Sun x={300} y={140} /><Cloud x={90} y={110} d={70} /><Cloud x={1010} y={70} s={0.8} d={85} />
      <path d="M-200 470C0 360 220 380 420 440C640 370 900 370 1380 470V700H-200Z" fill="#9ad58c" />
      <g transform="translate(20 300) scale(.8)"><House x={0} y={130} w={170} h={160} balcony /></g>
      <path d="M-200 540C100 500 400 560 700 530C960 506 1180 540 1380 520V1100H-200Z" fill="#7ac96b" /><path d="M-200 680C160 640 420 710 760 680C1000 660 1180 690 1380 670V1100H-200Z" fill="#63b857" />
      {[[40, 600, '#fff'], [190, 566, '#ff8fb0'], [420, 610, '#fff'], [452, 760, '#ff8fb0'], [410, 700, '#ffb347'], [30, 780, '#ffb347'], [1150, 620, '#fff'], [1130, 770, '#ff8fb0']].map(([x, y, c]) => <Flower key={`${x},${y}`} x={x} y={y} c={c} />)}
    </svg>
  )
}

// Sunny rays, for close-ups and cards where the background should stay quiet.
export function RaysBackdrop({ a = '#4fc1ee', b = '#66cdf3' }) {
  return (
    <svg {...svg}>
      <rect x="-200" y="-200" width="1580" height="1300" fill={a} />
      <path d={Array.from({ length: 14 }, (_, i) => { const t = (i * Math.PI) / 7, r = 1400, p = (k) => `${780 + r * Math.cos(k)} ${430 + r * Math.sin(k)}`; return `M780 430L${p(t)}L${p(t + Math.PI / 14)}Z` }).join('')} fill={b} />
      <path d="M-200 740C60 700 300 770 600 736C880 706 1120 760 1380 720V1100H-200Z" fill="#ffdc94" /><path d="M-200 786C120 750 380 810 700 780C960 758 1180 800 1380 776V1100H-200Z" fill="#fbcf7c" />
    </svg>
  )
}

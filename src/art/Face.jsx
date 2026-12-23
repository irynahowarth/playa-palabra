// The child's face close up, winking and with the tongue out, so that every
// part of it can be seen and touched.
import { POSITIONS } from '../data/positions.js'
import Zones from './Zones.jsx'

const SKIN = '#f3b58b', SKIN_D = '#e2976b', HAIR = '#6b3520', HAIR_L = '#8a4a2c', INK = '#2a2250'
const FRINGE = 'M92 330C60 60 260 10 390 40C540 10 712 80 668 330C650 262 628 232 596 206C560 232 520 214 498 190C462 226 400 226 372 188C336 228 280 226 254 194C226 232 180 226 160 214C130 236 108 270 92 330Z'
const LIPS = 'M256 560C300 536 350 542 380 552C410 542 460 536 504 560C500 640 440 676 380 676C320 676 260 640 256 560Z'
const OPEN_LASHES = 'M178 384L148 362M194 358L170 326M222 340L208 304M254 333L254 296M288 339L302 304'
const SHUT_LASHES = 'M448 432L432 462M480 446L472 480M512 450L512 486M544 446L552 480M576 432L592 462'

export const PARTS = {
  flequillo: { shapes: [['p', FRINGE]] },
  frente: { shapes: [['p', 'M150 236C260 250 500 250 610 236C626 262 622 278 600 276C500 262 260 262 160 276C138 278 134 262 150 236Z'], ['e', 380, 256, 110, 44]] },
  mejilla: { shapes: [['e', 186, 520, 76, 66], ['e', 574, 520, 76, 66]] },
  pecas: { shapes: [['e', 192, 512, 66, 50]] },
  barbilla: { shapes: [['e', 380, 762, 104, 50]] },
  ceja: { shapes: [['l', 'M176 304Q240 262 306 290', 50], ['l', 'M454 312Q520 286 584 322', 50]] },
  pupila: { shapes: [['c', 256, 408, 42]] },
  pestanas: { shapes: [['l', 'M164 366Q180 326 256 316Q296 318 310 332', 46], ['l', 'M440 456Q512 490 584 456', 46]] },
  parpado: { shapes: [['e', 512, 396, 82, 46]] },
  labios: { shapes: [['p', 'M236 556C290 520 350 530 380 540C410 530 470 520 524 556C520 660 440 700 380 700C320 700 240 660 236 556Z']] },
  dientes: { shapes: [['e', 380, 576, 100, 27]] },
  lengua: { shapes: [['p', 'M312 618C320 596 440 596 448 618V690C448 744 312 744 312 690Z']] },
}

export default function Face({ mood, ...zones }) {
  return (
    <svg viewBox="20 10 720 850" className="child" role="img" aria-label="A child's face">
      <g className="head" style={{ transformOrigin: '380px 800px' }}>
        <path d="M280 740H480V880H280Z" fill={SKIN_D} />
        <path d="M120 900C140 820 240 810 290 812C330 850 430 850 470 812C520 810 620 820 640 900Z" fill="#f0503c" />
        <path d="M80 380C40 120 720 120 680 380C690 500 670 560 640 590H120C90 560 70 500 80 380Z" fill={HAIR} />
        <ellipse cx="84" cy="430" rx="50" ry="70" fill={SKIN} /><ellipse cx="676" cy="430" rx="50" ry="70" fill={SKIN} />
        <path d="M66 402Q98 424 76 462M694 402Q662 424 684 462" fill="none" stroke={SKIN_D} strokeWidth="11" strokeLinecap="round" />
        <path d="M380 90C560 90 668 220 668 410C668 640 540 822 380 822C220 822 92 640 92 410C92 220 200 90 380 90Z" fill={SKIN} />
        <path d="M666 450C650 660 530 822 380 822C230 822 110 660 94 450C130 640 250 774 380 774C510 774 630 640 666 450Z" fill={SKIN_D} opacity=".5" />
        <path d="M346 766Q380 786 414 766" fill="none" stroke={SKIN_D} strokeWidth="9" strokeLinecap="round" />
        <path d={FRINGE} fill={HAIR} />
        <path d="M150 150C200 90 280 74 350 80M430 84C500 78 570 104 610 156" fill="none" stroke={HAIR_L} strokeWidth="18" strokeLinecap="round" />
        <ellipse cx="190" cy="522" rx="66" ry="44" fill="#f58a78" opacity=".45" /><ellipse cx="574" cy="522" rx="66" ry="44" fill="#f58a78" opacity=".65" />
        <g fill="#b8683c">{[[148, 506], [176, 490], [206, 502], [234, 488], [160, 532], [192, 524], [222, 530], [180, 550], [246, 514]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" />)}</g>
        <path d="M176 304Q240 262 306 290M454 312Q520 286 584 322" fill="none" stroke={HAIR} strokeWidth="21" strokeLinecap="round" />
        {/* open eye */}
        <path d={OPEN_LASHES} stroke={INK} strokeWidth="10" strokeLinecap="round" />
        <ellipse cx="246" cy="404" rx="76" ry="74" fill="#fff" />
        <path d="M172 388C190 312 302 312 320 388" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <circle cx="256" cy="408" r="50" fill="#3b7a4b" /><circle cx="256" cy="408" r="29" fill={INK} /><circle cx="276" cy="388" r="13" fill="#fff" />
        {/* closed eye */}
        <path d={SHUT_LASHES} stroke={INK} strokeWidth="10" strokeLinecap="round" />
        <path d="M436 412C440 330 584 330 588 412C560 452 464 452 436 412Z" fill="#eda27c" />
        <path d="M436 412C464 452 560 452 588 412" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" />
        <path d="M460 376Q512 346 564 376" fill="none" stroke={SKIN_D} strokeWidth="8" strokeLinecap="round" />
        <path d="M350 478Q380 508 410 478" fill="none" stroke="#cf7d52" strokeWidth="14" strokeLinecap="round" />
        {/* mouth */}
        <path d={LIPS} fill="#7c1f3a" stroke="#d9546a" strokeWidth="26" strokeLinejoin="round" />
        <path d="M276 562C320 556 440 556 484 562C478 582 470 594 462 600H298C290 594 282 582 276 562Z" fill="#fff" />
        <path d="M324 560V598M362 558V600M400 558V600M438 560V598" stroke="#d3d9ea" strokeWidth="5" />
        <path d="M312 630C320 604 440 604 448 630V690C448 744 312 744 312 690Z" fill="#ff8398" /><path d="M448 640V690C448 744 312 744 312 690C340 716 420 716 448 640Z" fill="#ea6480" opacity=".6" />
        <path d="M380 624V694" stroke="#d9546a" strokeWidth="8" strokeLinecap="round" />
      </g>
      <Zones parts={PARTS} at={POSITIONS.face} {...zones} />
    </svg>
  )
}

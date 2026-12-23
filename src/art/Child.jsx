// The big cartoon child on the beach. PARTS describes where each body part is,
// how it can be touched (shapes are explained in Zones.jsx, ring positions are in data/positions.js).

import { POSITIONS } from '../data/positions.js'
import Zones from './Zones.jsx'
import { Glove, Hat, Worn } from './Clothes.jsx'

const SKIN = '#f3b58b'
const SKIN_D = '#e2976b'
const HAIR = '#6b3520'
const HAIR_L = '#8a4a2c'
const INK = '#2a2250'

const HAIR_PATH =
  'M246 196C222 120 262 40 352 28C372 8 404 10 414 26C500 34 540 118 514 196C508 160 494 138 474 122C440 142 380 146 340 118C312 128 262 146 246 196Z'
const TORSO = 'M306 372C286 376 278 392 282 418L296 556H464L478 418C482 392 474 376 454 372C430 384 330 384 306 372Z'
const ARM_L = 'M302 404L176 462L112 336'
const ARM_R = 'M458 404L588 452L656 560'

// Big shapes first, small ones last: the last one listed wins the tap.
export const PARTS = {
  cabeza: { shapes: [['e', 380, 194, 134, 132]] },
  pelo: { shapes: [['p', HAIR_PATH]] },
  cuello: { shapes: [['e', 380, 350, 48, 28]] },
  barriga: { shapes: [['p', TORSO]] },
  brazo: { shapes: [['l', ARM_L, 66], ['l', ARM_R, 66]] },
  hombro: { shapes: [['c', 302, 402, 42], ['c', 458, 402, 42]] },
  codo: { shapes: [['c', 176, 462, 42], ['c', 588, 454, 42]] },
  mano: { shapes: [['c', 106, 302, 62], ['c', 672, 588, 58]] },
  pierna: { shapes: [['l', 'M326 630V790', 76], ['l', 'M434 630V790', 76]] },
  rodilla: { shapes: [['c', 326, 700, 42], ['c', 434, 700, 42]] },
  pie: { shapes: [['e', 304, 832, 62, 34], ['e', 456, 832, 62, 34]] },
  oreja: { shapes: [['e', 246, 214, 34, 42], ['e', 514, 214, 34, 42]] },
  ojo: { shapes: [['c', 326, 202, 37], ['c', 434, 202, 37]] },
  nariz: { shapes: [['c', 380, 234, 31]] },
  boca: { shapes: [['e', 380, 286, 52, 31]] },
}

function Hand({ x, y, r, flip }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -1 : 1} 1)`}>
      <g stroke={SKIN} strokeWidth="19" strokeLinecap="round">
        <path d="M-17 -10L-27 -42M-3 -14L-5 -52M12 -12L16 -48M25 -4L36 -32" />
        <path d="M-22 10L-46 -6" />
      </g>
      <ellipse cx="2" cy="4" rx="33" ry="31" fill={SKIN} />
      <path d="M-10 12Q4 20 18 8" fill="none" stroke={SKIN_D} strokeWidth="4" strokeLinecap="round" />
    </g>
  )
}

const Foot = ({ flip }) => (
  <g transform={flip ? 'translate(760 0) scale(-1 1)' : undefined}>
    <path d="M296 796H356V838C356 856 340 858 320 858H270C240 858 240 830 264 822C284 816 294 810 296 796Z" fill={SKIN} />
    <path d="M247 846C254 858 262 858 270 858H320C340 858 356 856 356 838C330 852 280 852 247 846Z" fill={SKIN_D} />
    <path d="M262 826v10M276 822v10M290 818v9" stroke={SKIN_D} strokeWidth="4" strokeLinecap="round" />
  </g>
)

export default function Child({ mood = 'idle', markers, glow, wrong, onPart, outfit }) {
  const happy = mood === 'happy'
  return (
    <svg viewBox="20 0 740 880" className="child" role="img" aria-label="A child on the beach">
      <defs>
        <clipPath id="torso"><path d={TORSO} /></clipPath>
      </defs>
      <ellipse cx="380" cy="856" rx="220" ry="20" fill="#b9824a" opacity=".35" />

      <g className="breathe" style={{ transformOrigin: '380px 860px' }}>
        {/* legs and feet */}
        <path d="M326 600V806M434 600V806" stroke={SKIN} strokeWidth="62" />
        <path d="M357 640V800C349 780 345 700 347 640ZM465 640V800C457 780 453 700 455 640Z" fill={SKIN_D} />
        <Foot /><Foot flip />
        {[326, 434].map((x) => (
          <g key={x}>
            <circle cx={x} cy="700" r="24" fill="#f7a08a" opacity=".55" />
            <path d={`M${x - 20} 714Q${x} 730 ${x + 20} 714`} fill="none" stroke={SKIN_D} strokeWidth="5" strokeLinecap="round" />
          </g>
        ))}
        {/* arms */}
        <path d={ARM_L} fill="none" stroke={SKIN} strokeWidth="50" strokeLinejoin="round" strokeLinecap="round" />
        <path d={ARM_R} fill="none" stroke={SKIN} strokeWidth="50" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M172 478Q156 470 152 454M596 470Q610 462 612 446" fill="none" stroke={SKIN_D} strokeWidth="6" strokeLinecap="round" />
        <g className="hand-wave" style={{ transformOrigin: '112px 336px' }}><Hand x={106} y={312} r={-14} flip />{outfit?.guantes && <Glove x={106} y={312} r={-14} flip hex={outfit.guantes} />}</g>
        <Hand x={672} y={586} r={146} />{outfit?.guantes && <Glove x={672} y={586} r={146} hex={outfit.guantes} />}
        {/* neck */}
        <path d="M346 310H414V372C400 398 360 398 346 372Z" fill={SKIN} />
        <path d="M346 330Q380 352 414 330V346Q380 366 346 346Z" fill={SKIN_D} />
        {/* sun top */}
        <path d={TORSO} fill="#fff6e6" />
        <g clipPath="url(#torso)">
          <path d="M270 424H490M270 474H490M270 524H490" stroke="#f0503c" strokeWidth="24" />
          <path d="M452 360H500V560H440C456 500 460 430 452 360Z" fill={INK} opacity=".12" />
          <path d="M338 366C346 404 414 404 422 366Z" fill={SKIN} />
          <path d="M334 366C342 410 418 410 426 366" fill="none" stroke="#f0503c" strokeWidth="9" />
        </g>
        <circle cx="302" cy="400" r="25" fill={SKIN} /><circle cx="458" cy="400" r="25" fill={SKIN} />
        {/* shorts */}
        <path d="M290 546H470L486 640C488 652 480 656 470 656H402L380 604L358 656H290C280 656 272 652 274 640Z" fill="#1693a5" />
        <path d="M470 546L486 640C488 652 480 656 470 656H440C456 620 458 580 452 546Z" fill="#0f7484" />
        <path d="M290 546H470L473 566H287Z" fill="#ffd34d" />
        <path d="M372 562L362 594M386 562L394 590" stroke="#fff6e6" strokeWidth="7" strokeLinecap="round" />
        <g fill="#fff6e6" opacity=".9"><circle cx="312" cy="610" r="8" /><circle cx="330" cy="634" r="6" /><circle cx="440" cy="604" r="8" /><circle cx="424" cy="632" r="6" /></g>

        {outfit && <Worn outfit={outfit} />}

        {/* head */}
        <g className="head" style={{ transformOrigin: '380px 330px' }}>
          <path d="M250 200C240 90 520 90 510 200C512 260 500 270 486 282H274C260 270 248 260 250 200Z" fill={HAIR} />
          <ellipse cx="248" cy="214" rx="25" ry="33" fill={SKIN} /><ellipse cx="512" cy="214" rx="25" ry="33" fill={SKIN} />
          <path d="M240 202Q256 212 244 230M520 202Q504 212 516 230" fill="none" stroke={SKIN_D} strokeWidth="6" strokeLinecap="round" />
          <path d="M380 76C464 76 510 130 510 204C510 276 452 326 380 326C308 326 250 276 250 204C250 130 296 76 380 76Z" fill={SKIN} />
          <path d="M508 226C498 284 446 326 380 326C314 326 262 284 252 226C276 280 326 306 380 306C434 306 484 280 508 226Z" fill={SKIN_D} opacity=".55" />
          <path d={HAIR_PATH} fill={HAIR} />
          <path d="M296 92C318 58 356 48 384 52M420 54C456 64 480 88 488 112" fill="none" stroke={HAIR_L} strokeWidth="12" strokeLinecap="round" />
          <path d="M352 30C338 4 372 -4 384 18C392 -2 424 6 414 28Z" fill={HAIR} />
          <ellipse cx="290" cy="252" rx="24" ry="15" fill="#f58a78" opacity=".6" /><ellipse cx="470" cy="252" rx="24" ry="15" fill="#f58a78" opacity=".6" />
          <path d="M298 158Q324 144 348 156M412 156Q436 144 462 158" fill="none" stroke={HAIR} strokeWidth="9" strokeLinecap="round" />
          {[326, 434].map((x) => (
            <g key={x} className="blink" style={{ transformOrigin: `${x}px 202px` }}>
              {happy ? (
                <path d={`M${x - 22} 210Q${x} 174 ${x + 22} 210`} fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
              ) : (
                <>
                  <ellipse cx={x} cy="202" rx="26" ry="29" fill="#fff" />
                  <circle cx={x} cy="205" r="18" fill="#3b7a4b" /><circle cx={x} cy="205" r="11" fill={INK} />
                  <circle cx={x + 7} cy="196" r="6.5" fill="#fff" />
                </>
              )}
            </g>
          ))}
          <path d="M366 238Q380 254 394 238" fill="none" stroke="#cf7d52" strokeWidth="8" strokeLinecap="round" />
          <path d="M340 268Q380 280 420 268Q414 304 380 304Q346 304 340 268Z" fill="#7c1f3a" />
          <path d="M347 270Q380 280 413 270L410 280Q380 288 350 280Z" fill="#fff" />
          <ellipse cx="380" cy="297" rx="17" ry="7" fill="#ff8fa0" />
          {outfit?.gorro && <Hat hex={outfit.gorro} />}
        </g>
      </g>

      {!outfit && <Zones parts={PARTS} at={POSITIONS.body} markers={markers} glow={glow} wrong={wrong} onPart={onPart} />}
    </svg>
  )
}

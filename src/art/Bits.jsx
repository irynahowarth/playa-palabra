// Small shared pictures: icons, star, ice cream, beach hut.
import { useEffect, useState } from 'react'

const INK = '#2a2250'

export const Star = ({ className = '', empty }) => (
  <svg viewBox="0 0 48 48" className={`star ${className}`} aria-hidden="true">
    <path d="M24 5L29.8 17.2L43 19L33.4 28.3L35.8 41.6L24 35.2L12.2 41.6L14.6 28.3L5 19L18.2 17.2Z"
      fill={empty ? '#fff' : '#ffc928'} stroke={empty ? '#c9bfe0' : '#d98a00'} strokeWidth="4" strokeLinejoin="round" />
    {!empty && <path d="M17 21L22 20L24 14" fill="none" stroke="#fff3b8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />}
  </svg>
)

const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round' }
const ICONS = {
  speaker: <><path d="M7 18H15L26 8V40L15 30H7Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /><path {...P} d="M33 17Q38 24 33 31M39 11Q48 24 39 37" /></>,
  mute: <><path d="M7 18H15L26 8V40L15 30H7Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /><path {...P} d="M33 18L44 30M44 18L33 30" /></>,
  home: <><path {...P} d="M6 24L24 8L42 24" /><path d="M12 24V40H20V30H28V40H36V24L24 13Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /></>,
  again: <><path {...P} strokeWidth="6" d="M38 17A16 16 0 1 0 40 27" /><path d="M41 6V20H27Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /></>,
  pencil: <path d="M9 39L12 28L32 8Q35 5 39 9Q43 13 40 16L20 36Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />,
  shop: <><path d="M8 18H40L36 42H12Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /><path {...P} d="M16 18C16 4 32 4 32 18" /></>,
  hand: <path d="M17 44L8 30Q6 25 11 25L16 29V9Q16 5 19.500 5Q23 5 23 9V20L36 23Q41 24 40 30L37 44Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />,
  letters: <><rect x="4" y="13" width="19" height="22" rx="5" fill="currentColor" /><rect x="26" y="13" width="19" height="22" rx="5" fill="currentColor" /><path d="M9 30L13.500 18L18 30M10.500 26.500H16.500M32 18V30H36Q39.500 30 39.500 27Q39.500 24 36 24H32M32 18H35Q38.500 18 38.500 21Q38.500 24 35 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></>,
  talk: <path d="M6 8H42V33H25L14 43V33H6Z" fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />,
  lock: <><rect x="9" y="21" width="30" height="21" rx="5" fill="currentColor" /><path {...P} d="M15 21V15A9 9 0 0 1 33 15V21" /></>,
  bolt: <path d="M28 4L10 27H22L19 44L38 20H26Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />,
  back: <path {...P} strokeWidth="7" d="M29 9L14 24L29 39" />,
  clock: <><circle cx="24" cy="26" r="16" {...P} /><path {...P} d="M24 17V26L30 30M19 5H29" /></>,
  check: <path {...P} strokeWidth="7" d="M9 26L20 37L40 12" />,
}
export const Icon = ({ name }) => <svg viewBox="0 0 48 48" className="icon" aria-hidden="true">{ICONS[name]}</svg>

// Empty scoops are pale; the colour rises from the bottom as stars come in.
// Give `from` to see it rise from an earlier total.
export function IceCream({ value, goal, from = value }) {
  const [shown, setShown] = useState(from)
  useEffect(() => {
    const t = setTimeout(() => setShown(value), shown === value ? 0 : 700)
    return () => clearTimeout(t)
  }, [value])
  const f = Math.max(0, Math.min(1, shown / goal))
  const top = 18, bottom = 372
  const level = bottom - f * (bottom - top)
  const scoops = (c) => (
    <>
      <path d="M58 244L130 372L202 244Z" fill={c.cone} />
      <circle cx="86" cy="196" r="56" fill={c.a} stroke={INK} strokeWidth="8" /><circle cx="174" cy="196" r="56" fill={c.b} stroke={INK} strokeWidth="8" />
      <circle cx="130" cy="116" r="60" fill={c.c} stroke={INK} strokeWidth="8" />
      <circle cx="130" cy="42" r="20" fill={c.d} stroke={INK} strokeWidth="8" />
    </>
  )
  return (
    <svg viewBox="0 0 260 390" className="icecream" role="img" aria-label={`${value} of ${goal} stars`}>
      <defs>
        <clipPath id="ice-level"><rect className="ice-level" x="0" y="0" width="260" height="400" style={{ transform: `translateY(${level}px)` }} /></clipPath>
        <clipPath id="ice-shape">{scoops({})}<path d="M40 226H220V254H40Z" /></clipPath>
      </defs>
      <g stroke={INK} strokeWidth="14" strokeLinejoin="round">{scoops({ cone: INK, a: INK, b: INK, c: INK, d: INK })}<rect x="42" y="228" width="176" height="24" rx="12" fill={INK} /></g>
      {scoops({ cone: '#f3ece0', a: '#fff', b: '#f6f1fb', c: '#fff', d: '#f3ecf7' })}
      <g clipPath="url(#ice-level)">
        {scoops({ cone: '#eda24e', a: '#ff8fb0', b: '#8edcc0', c: '#fff0b8', d: '#e5304a' })}
        <path d="M84 290L150 336M66 258L138 358M176 290L110 336M194 258L122 358" stroke="#c97a2b" strokeWidth="6" strokeLinecap="round" clipPath="url(#ice-shape)" />
        <g fill="none" strokeWidth="8" strokeLinecap="round" stroke="#fff" opacity=".7"><path d="M92 92Q102 74 122 70M44 188Q48 168 64 158" /></g>
        <g strokeWidth="7" strokeLinecap="round"><path d="M150 100l8 10" stroke="#e5304a" /><path d="M116 128l10 -6" stroke="#2f7fd0" /><path d="M156 140l-6 10" stroke="#56b947" /><path d="M196 190l8 8" stroke="#a97bea" /><path d="M70 212l10 4" stroke="#fff" /></g>
      </g>
      <rect x="42" y="228" width="176" height="24" rx="12" fill={level < 240 ? '#d98435' : '#e6dccb'} />
      <path d="M130 24C130 8 142 4 152 4" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

export function Hut({ a, b, children }) {
  return (
    <svg viewBox="0 0 340 430" className="hut-art" aria-hidden="true">
      <ellipse cx="170" cy="416" rx="160" ry="14" fill="#9a6a2e" opacity=".35" />
      <path d="M34 150H306V410H34Z" fill={b} />
      {[34, 95, 218, 279].map((x) => <rect key={x} x={x} y="140" width="27" height="270" fill={a} />)}
      <path d="M272 140H306V410H272Z" fill={INK} opacity=".12" />
      <path d="M170 18L326 146H14Z" fill={b} />
      <path d="M170 18L14 146H92L170 60L248 146H326Z" fill={a} />
      <path d="M12 148L170 20L328 148" fill="none" stroke="#fff" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M72 410V250C72 172 268 172 268 250V410Z" fill="#fff" />
      <path d="M86 410V254C86 188 254 188 254 254V410Z" fill="#3a3270" />
      <path d="M86 382H254V410H86Z" fill="#2a2250" />
      <circle cx="170" cy="104" r="20" fill="#fff" /><circle cx="170" cy="104" r="13" fill="#8fd6f2" />
      <path d="M22 406H318V420H22Z" fill="#c98d4e" />
      {children}
    </svg>
  )
}

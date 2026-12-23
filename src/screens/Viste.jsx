import { useMemo, useRef, useState } from 'react'
import { RaysBackdrop } from '../art/Scenery.jsx'
import Child from '../art/Child.jsx'
import Garment, { slotOf } from '../art/Clothes.jsx'
import { COLOR, COLORS, TOPICS } from '../data/words.js'
import { audioId, parse, wordText } from '../data/phrases.js'
import { pickOutfits, pickRound, shuffle } from '../lib/learning.js'
import { useRound } from '../lib/useRound.js'
import Frame from './Frame.jsx'
import { Phrase } from './Toca.jsx'

const CLOTHES = TOPICS.clothes.words.map((w) => w.id).filter(slotOf)
const COLOR_IDS = COLORS.map((c) => c.id)
// Dressed in this order, one thing for each place, so 8 questions make a full outfit.
const SLOTS = ['socks', 'legs', 'shirt', 'feet', 'coat', 'neck', 'head', 'hands']
const other = (color) => shuffle(COLOR_IDS.filter((c) => c !== color))[0]

export default function Viste({ playerId, onExit }) {
  const [outfit, setOutfit] = useState({})
  const [drag, setDrag] = useState(null)
  const figure = useRef(null)
  const r = useRound({
    playerId,
    intro: ['viste'],
    key: (q) => q.split(':')[0],
    again: (q) => { const [id, c] = q.split(':'); return `${id}:${other(c)}` }, // a missed thing returns in a new colour
    ask: (q) => [audioId('ponle', q)],
    makeQueue: (p) => {
      const colors = [...pickRound(COLOR_IDS, p.words)]
      return SLOTS.map((slot, i) => `${pickRound(CLOTHES.filter((id) => slotOf(id) === slot), p.words, p.last, Math.random, 1)[0]}:${colors[i]}`)
    },
  })
  const { level } = r.player, text = level !== 'explorer'
  const [count, twins] = { explorer: [4, 0], reader: [6, 1], pro: [8, 2] }[level]
  const choices = useMemo(() => pickOutfits(r.q, CLOTHES, COLOR_IDS, count, twins), [r.q, r.at, r.round])

  const give = (key, point) => {
    if (!r.open()) return
    if (key !== r.q) return r.miss(key)
    const { id, color } = parse(key)
    setOutfit((o) => ({ ...Object.fromEntries(Object.entries(o).filter(([k]) => slotOf(k) !== slotOf(id))), [id]: COLOR[color].hex }))
    r.hit(point)
  }

  // A tap gives the item; so does dragging it onto the child.
  const down = (key) => (e) => {
    if (!r.open()) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    const b = e.currentTarget.getBoundingClientRect()
    setDrag({ key, id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, w: b.width, h: b.height, moved: false })
  }
  const move = (e) => drag?.id === e.pointerId && setDrag((d) => d && ({ ...d, x: e.clientX, y: e.clientY, moved: d.moved || Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 14 }))
  const up = (e) => {
    if (drag?.id !== e.pointerId) return
    const d = drag, f = figure.current.getBoundingClientRect()
    setDrag(null)
    const far = Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 40
    if (!far) return give(d.key, middle(f))
    if (e.clientX > f.left && e.clientX < f.right) give(d.key, { x: e.clientX, y: e.clientY })
  }
  const middle = (f) => ({ x: f.left + f.width / 2, y: f.top + f.height / 2 })
  const restart = () => { setOutfit({}); r.restart() }

  return (
    <Frame r={{ ...r, restart }} onExit={onExit} backdrop={<RaysBackdrop a="#ffb84d" b="#ffc566" />} className="viste long-words" text={text && <>Ponle <b><Phrase q={r.q} /></b></>}>
      <div className="mannequin" ref={figure}><Child mood={r.phase === 'ask' ? 'idle' : 'happy'} outfit={outfit} /></div>
      <div className={`tray n${choices.length}`} onPointerMove={move} onPointerUp={up} onPointerCancel={() => setDrag(null)}>
        {choices.map((key) => {
          const { id, color } = parse(key)
          const gone = r.phase !== 'ask' && key === r.q
          return (
            <button key={key} data-item={key} aria-label={wordText(key)} onPointerDown={down(key)} onKeyDown={(e) => e.key === 'Enter' && give(key)}
              className={`${r.wrong === key ? 'wrong' : ''} ${r.misses >= 2 && key === r.q ? 'hint' : ''} ${gone ? 'gone' : ''} ${drag?.moved && drag.key === key ? 'lifted' : ''}`}>
              <Garment id={id} color={color} />
            </button>
          )
        })}
      </div>
      {drag?.moved && <div className="dragging" style={{ left: drag.x - drag.w / 2, top: drag.y - drag.h / 2, width: drag.w, height: drag.h }}><Garment id={parse(drag.key).id} color={parse(drag.key).color} /></div>}
      {text && r.wrong && <div className="name-tag" lang="es">{wordText(r.wrong)}</div>}
    </Frame>
  )
}

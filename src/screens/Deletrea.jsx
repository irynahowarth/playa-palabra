import { useEffect, useMemo, useState } from 'react'
import { RaysBackdrop } from '../art/Scenery.jsx'
import WordPicture from '../art/WordPicture.jsx'
import { TOPICS, WORD } from '../data/words.js'
import { audioId } from '../data/phrases.js'
import { pickRound, spellingTiles } from '../lib/learning.js'
import { fx } from '../lib/sound.js'
import { useRound } from '../lib/useRound.js'
import Frame from './Frame.jsx'

export default function Deletrea({ playerId, topic, onExit }) {
  const r = useRound({
    playerId,
    intro: ['escribe'],
    ask: (q) => [audioId('word', q)],
    makeQueue: (p) => pickRound(TOPICS[topic].words.map((w) => w.id), p.words, p.last),
  })
  const w = WORD[r.q]
  const answer = w.spell ?? w.word
  const before = `${w.article} ${w.word.slice(0, w.word.length - answer.length)}`
  const tiles = useMemo(() => spellingTiles(answer), [r.at, r.round])
  const [used, setUsed] = useState([])
  const [bad, setBad] = useState(null)
  const [stuck, setStuck] = useState(0) // wrong tries at this letter
  useEffect(() => { setUsed([]); setStuck(0) }, [r.at, r.round])

  const next = answer[used.length]
  const tap = (i) => (e) => {
    if (!r.open() || used.includes(i) || used.length === answer.length) return
    if (tiles[i] !== next) {
      setBad(i)
      setStuck((n) => n + 1)
      setTimeout(() => setBad(null), 450)
      return r.miss(null, { quiet: true })
    }
    fx.pop()
    setStuck(0)
    const now = [...used, i]
    setUsed(now)
    if (now.length === answer.length) r.hit({ x: innerWidth * 0.66, y: innerHeight * 0.55 })
  }
  const hint = stuck >= 2 ? tiles.findIndex((l, i) => l === next && !used.includes(i)) : -1

  return (
    <Frame r={r} onExit={onExit} backdrop={<RaysBackdrop a="#8f6fe0" b="#9c7fe8" />} className="spell">
      <div className="spell-board">
        <div className="spell-pic"><WordPicture q={r.q} happy={r.phase !== 'ask'} /></div>
        <div className="slots" lang="es" aria-label={r.phase === 'ask' ? 'Spell the word' : w.word}>
          <span className="article">{before}</span>
          <span className="letters">{[...answer].map((l, i) => <span key={i} className={`slot ${i < used.length ? 'full' : i === used.length ? 'next' : ''}`}>{i < used.length ? l : ''}</span>)}</span>
        </div>
        <div className="tiles" lang="es">
          {tiles.map((l, i) => <button key={i} onPointerDown={tap(i)} className={`tile ${used.includes(i) ? 'used' : ''} ${bad === i ? 'bad' : ''} ${hint === i ? 'hint' : ''}`}>{l}</button>)}
        </div>
      </div>
    </Frame>
  )
}

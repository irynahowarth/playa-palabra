import { useMemo } from 'react'
import { BeachBackdrop, GardenBackdrop, MarketBackdrop, RaysBackdrop, TerraceBackdrop } from '../art/Scenery.jsx'
import { FIGURES } from '../art/WordPicture.jsx'
import ItemScene from '../art/ItemScene.jsx'
import { DEFAULT_COLOR } from '../art/Clothes.jsx'
import { COLORS, TOPICS, WORD } from '../data/words.js'
import { POSITIONS } from '../data/positions.js'
import { audioId, parse, tocaObject, wordText } from '../data/phrases.js'
import { pickChoices, pickOutfits, pickRound, shuffle } from '../lib/learning.js'
import { useRound } from '../lib/useRound.js'
import Frame from './Frame.jsx'

const BACK = { body: BeachBackdrop, face: RaysBackdrop, hand: RaysBackdrop, clothes: TerraceBackdrop, food: MarketBackdrop, family: GardenBackdrop, colors: BeachBackdrop }
const ids = (topic) => TOPICS[topic].words.map((w) => w.id)
const colorIds = COLORS.map((c) => c.id)
const pick = (list) => list[Math.floor(Math.random() * list.length)]

export default function Toca({ playerId, topic, onExit }) {
  const r = useRound({
    playerId,
    key: (q) => q.split(':').at(-1),
    ask: (q) => [audioId('toca', q)],
    makeQueue: (p) => {
      const q = pickRound(ids(topic), p.words, p.last)
      // Pro colours are asked on clothes: "Toca las botas azules".
      if (topic !== 'colors' || p.level !== 'pro') return q
      const clothes = pickRound(ids('clothes'), p.words, p.last)
      return q.map((c, i) => `${clothes[i]}:${c}`)
    },
  })
  const easy = r.player.level !== 'pro', text = r.player.level !== 'explorer'
  const count = text ? 6 : 4 // Reader gets a few more to choose from
  const phrase = !!parse(r.q).color
  const items = TOPICS[topic].scene === 'items'

  const choices = useMemo(() => {
    if (phrase) return pickOutfits(r.q, ids('clothes'), colorIds, 9, 2)
    if (items) return shuffle([r.q, ...shuffle(ids(topic).filter((x) => x !== r.q)).slice(0, easy ? count - 1 : 8)])
    return easy ? pickChoices(r.q, TOPICS[topic].words, POSITIONS[topic], count) : null
  }, [r.q, r.at, r.round, easy, count])
  const tint = useMemo(() => (topic === 'clothes' ? Object.fromEntries(ids(topic).map((id) => [id, pick([DEFAULT_COLOR[id], pick(colorIds)])])) : {}), [r.at, r.round])

  const onPick = (answer, hit) => {
    if (!r.open()) return
    if (answer === r.q || hit.also === r.q || WORD[r.q]?.alsoOk?.includes(answer)) return r.hit(hit)
    // Below Pro, only the ringed parts are in play.
    if (easy && choices && !choices.includes(answer)) return
    r.miss(answer)
  }

  const Back = BACK[phrase ? 'clothes' : topic]
  const Figure = FIGURES[topic]
  const glow = r.phase === 'right' || r.misses >= 2 ? r.q : null
  return (
    <Frame r={r} onExit={onExit} backdrop={<Back />} className={text && (phrase || tocaObject(r.q).length > 9) ? 'long-words' : ''} text={text && <>Toca <b>{phrase ? <Phrase q={r.q} /> : tocaObject(r.q)}</b></>}>
      {items
        ? <ItemScene topic={phrase ? 'clothes' : topic} glow={glow} wrong={r.wrong} onPick={onPick}
            items={choices.map((key) => { const { id, color } = parse(key); return { key, id, color: color ?? tint[id] } })} />
        : <Figure mood={r.phase === 'ask' ? 'idle' : 'happy'} markers={r.phase === 'ask' ? choices : null} glow={glow} wrong={r.wrong} onPart={onPick} />}
      {text && r.wrong && <div className="name-tag" lang="es">{wordText(r.wrong)}</div>}
    </Frame>
  )
}

export function Phrase({ q }) {
  const words = wordText(q).split(' ')
  const { c } = parse(q)
  if (!c) return wordText(q)
  return <>{words.slice(0, -1).join(' ')}<br /><span className="color-word"><i style={{ background: c.hex }} />{words.at(-1)}</span></>
}

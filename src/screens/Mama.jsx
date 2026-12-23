// Mamá pregunta: a grown-up shows the picture, the child says it aloud, the
// grown-up reveals the answer and says how it went.
import { useEffect, useMemo, useRef, useState } from 'react'
import { RaysBackdrop } from '../art/Scenery.jsx'
import Buddy from '../art/Buddy.jsx'
import WordPicture from '../art/WordPicture.jsx'
import { Icon } from '../art/Bits.jsx'
import { COLORS, TOPICS } from '../data/words.js'
import { audioId, parse, wordText } from '../data/phrases.js'
import { addStars, getState, recordWords, updatePlayer, useStore } from '../lib/store.js'
import { bringBack, creditFor, pickRound, recordFirstTry, ROUND, shuffle } from '../lib/learning.js'
import { finishPhrase } from '../lib/useRound.js'
import { fx, hush, preload, say } from '../lib/sound.js'
import { burst, party } from '../lib/confetti.js'
import { Finish, Progress } from './Frame.jsx'

const ids = (t) => TOPICS[t].words.map((w) => w.id)
const EASY = ['body', 'clothes', 'food', 'family', 'colors']

// Questions at the child's own level: Pro has to say the colour too.
function questions(p, topic, size) {
  const pro = p.level === 'pro'
  const pool = topic === 'mix' ? (p.level !== 'explorer' ? Object.keys(TOPICS) : EASY).flatMap(ids) : ids(topic)
  const colors = shuffle(COLORS.map((c) => c.id)), clothes = shuffle(ids('clothes'))
  return pickRound(pool, p.words, p.last, Math.random, size).map((id, i) => {
    const t = parse(id).w.topic
    if (pro && t === 'colors') return `${clothes[i]}:${id}`
    if (pro && t === 'clothes') return `${id}:${colors[i % colors.length]}`
    return id
  })
}
const asking = (q) => { const { w, c } = parse(q); return c ? 'quees' : w.topic === 'family' ? 'quien' : w.topic === 'colors' ? 'quecolor' : 'quees' }

export default function Mama({ onExit }) {
  const { players } = useStore()
  const [who, setWho] = useState(['p1', 'p2'])
  const [topic, setTopic] = useState('mix')
  const [game, setGame] = useState(null)
  if (game) return <Cards key={game} who={who} topic={topic} onAgain={() => setGame(game + 1)} onExit={onExit} />
  const both = who.length === 2
  return (
    <main className="screen mama">
      <RaysBackdrop a="#f58aa6" b="#f79bb3" />
      <button className="round-btn go-home" onClick={onExit} aria-label="Home"><Icon name="home" /></button>
      <div className="panel">
        <h1 lang="es">Mamá pregunta</h1>
        <p className="help">Show the picture. Your child says the word out loud, then you reveal the answer.</p>
        <h2>Who is playing?</h2>
        <div className="choices three">
          {[...players.map((p) => [p.id]), players.map((p) => p.id)].map((set) => {
            const on = both ? set.length === 2 : set.length === 1 && set[0] === who[0]
            const ps = players.filter((p) => set.includes(p.id))
            return <button key={set.join()} className={on ? 'on' : ''} aria-pressed={on} onClick={() => { fx.pop(); setWho(set) }}><span className="faces">{ps.map((p) => <Buddy key={p.id} kind={p.buddy} wear={p.wear} />)}</span>{set.length === 2 ? 'Take turns' : ps[0].name}</button>
          })}
        </div>
        <h2>Which words?</h2>
        <div className="choices words">
          {[['mix', 'A mix'], ...Object.entries(TOPICS).map(([id, t]) => [id, t.title])].map(([id, title]) => (
            <button key={id} className={topic === id ? 'on' : ''} aria-pressed={topic === id} onClick={() => { fx.pop(); setTopic(id) }}>{title}</button>
          ))}
        </div>
        <button className="big-btn green" onClick={() => { fx.pop(); setGame(1) }}>Start</button>
      </div>
    </main>
  )
}

function Cards({ who, topic, onAgain, onExit }) {
  const { players } = useStore()
  const [queues, setQueues] = useState(() => who.map((id) => questions(getState().players.find((p) => p.id === id), topic, ROUND / who.length)))
  const [ats, setAts] = useState(who.map(() => 0))
  const [turn, setTurn] = useState(0)
  const [shown, setShown] = useState(false)
  const [results, setResults] = useState([])
  const [done, setDone] = useState(false)
  const lock = useRef(false)

  const p = players.find((x) => x.id === who[turn])
  const queue = queues[turn], at = ats[turn], q = queue[at]
  const total = queues.reduce((n, x) => n + x.length, 0)
  const isRepeat = queue.slice(0, at).includes(q)

  useEffect(() => () => hush(), [])
  useEffect(() => {
    if (done) return
    lock.current = false
    preload([audioId(parse(q).color ? 'eso' : 'word', q)])
    const t = setTimeout(() => say(asking(q)), 400)
    return () => clearTimeout(t)
  }, [turn, at, done])

  const answer = () => say(audioId(parse(q).color ? 'eso' : 'word', q))
  const reveal = () => { setShown(true); fx.pop(); answer() }
  const mark = async (ok) => {
    if (lock.current) return
    lock.current = true
    hush()
    if (!isRepeat) recordWords(p.id, creditFor(q, ok ? q : ''), recordFirstTry)
    const stars = !ok ? 0 : isRepeat ? 1 : 2
    if (stars) { addStars(p.id, stars); fx.right(); burst(0.5, 0.4) } else fx.pop()
    const nextQueues = ok || isRepeat ? queues : queues.map((x, i) => (i === turn ? bringBack(x, at) : x))
    const nextAts = ats.map((a, i) => (i === turn ? a + 1 : a))
    const all = [...results, stars]
    setResults(all)
    await new Promise((r) => setTimeout(r, ok ? 700 : 250))
    setQueues(nextQueues); setAts(nextAts); setShown(false)
    const other = (turn + 1) % who.length
    if (nextAts[other] < nextQueues[other].length) return setTurn(other)
    if (nextAts[turn] < nextQueues[turn].length) return lock.current = false
    who.forEach((id, i) => updatePlayer(id, () => ({ last: nextQueues[i].map((x) => parse(x).id) })))
    setDone(true)
    fx.fanfare(); party()
    const won = all.reduce((a, b) => a + b, 0)
    setTimeout(() => say(finishPhrase(getState().goal.stars - won, who.length > 1 ? 'finturnos' : 'fin')), 900)
  }

  const picture = useMemo(() => q && <WordPicture q={q} />, [q])
  return (
    <main className="screen mama">
      <RaysBackdrop a={turn ? '#4fc1ee' : '#ffb84d'} b={turn ? '#66cdf3' : '#ffc566'} />
      <button className="round-btn go-home" onClick={onExit} aria-label="Leave the game"><Icon name="home" /></button>
      <Progress queue={Array(total).fill(0)} results={results} at={results.length} />
      {!done && (
        <div className="card-row">
          <div className="card-who"><Buddy kind={p.buddy} wear={p.wear} mood={shown ? 'happy' : 'idle'} /><span className="sign-name">{p.name}</span></div>
          <div className="card-pic" key={`${turn}-${at}`}>{picture}</div>
          <div className="card-side">
            {shown ? (
              <>
                <button className="answer" onClick={answer} aria-label="Hear it again"><Icon name="speaker" /><b lang="es">{wordText(q)}</b></button>
                <button className="big-btn green" onClick={() => mark(true)}><Icon name="check" />Got it</button>
                <button className="big-btn" onClick={() => mark(false)}><Icon name="again" />Not yet</button>
              </>
            ) : (
              <>
                <button className="replay" onClick={() => say(asking(q))} aria-label="Hear the question again"><Icon name="speaker" /></button>
                <button className="big-btn" onClick={reveal}>Show answer</button>
              </>
            )}
          </div>
        </div>
      )}
      {done && <Finish buddies={players.filter((x) => who.includes(x.id))} won={results.reduce((a, b) => a + b, 0)} onAgain={onAgain} onExit={onExit} />}
    </main>
  )
}

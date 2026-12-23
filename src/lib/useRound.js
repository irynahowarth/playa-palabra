// The flow shared by Toca, Viste and Deletrea: 8 questions, a retry after a
// miss, stars, missed words coming back, and the spoken feedback.
import { useEffect, useRef, useState } from 'react'
import { addStars, getState, recordWords, updatePlayer, useStore } from './store.js'
import { bringBack, creditFor, recordFirstTry, starsFor } from './learning.js'
import { audioId, parse, PRAISE } from '../data/phrases.js'
import { fx, hush, preload, say } from './sound.js'
import { burst, party } from './confetti.js'

export const FAST_MS = 10000
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const praise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)]

// The phrases to say when this many stars have just been won.
export function finishPhrase(before, normal = 'fin') {
  const g = getState().goal
  if (g.stars < g.target || before >= g.target) return normal
  return g.reward.trim().toLowerCase() === 'helado' ? 'meta' : 'metaotra'
}

// makeQueue(player) → questions; ask(q) → audio ids; key/again: see bringBack
export function useRound({ playerId, makeQueue, ask, intro = [], key, again }) {
  const { players } = useStore()
  const player = players.find((p) => p.id === playerId)
  const [queue, setQueue] = useState(() => makeQueue(player))
  const [at, setAt] = useState(0)
  const [misses, setMisses] = useState(0)
  const [results, setResults] = useState([]) // stars per question
  const [fast, setFast] = useState(0)
  const [phase, setPhase] = useState('ask') // ask | right | done
  const [wrong, setWrong] = useState(null)
  const [talking, setTalking] = useState(false)
  const [round, setRound] = useState(0)
  const alive = useRef(true), lock = useRef(false), started = useRef(0)
  const q = queue[at]
  const k = key ?? ((x) => x)

  const speak = async (...ids) => {
    setTalking(true)
    const finished = await say(...ids)
    if (finished && alive.current) setTalking(false)
    return finished && alive.current
  }

  useEffect(() => {
    alive.current = true
    preload(PRAISE)
    return () => { alive.current = false; hush() }
  }, [])

  useEffect(() => {
    if (phase !== 'ask') return
    lock.current = false
    started.current = Date.now()
    const ids = [...(at === 0 && round === 0 ? intro : []), ...ask(q)]
    preload(ids)
    const t = setTimeout(() => speak(...ids), 350)
    return () => clearTimeout(t)
  }, [at, round, phase === 'ask'])

  // A wrong try. `answer` is what was tapped, if it was a word.
  const miss = async (answer, { quiet } = {}) => {
    if (phase !== 'ask' || lock.current) return
    if (misses === 0) {
      if (!queue.slice(0, at).some((x) => k(x) === k(q))) recordWords(playerId, creditFor(q, answer ?? ''), recordFirstTry)
      setQueue((old) => bringBack(old, at, k, again))
    }
    setMisses((m) => m + 1)
    fx.wrong()
    setWrong(answer ?? true)
    if (quiet) { await wait(500); if (alive.current) setWrong(null); return }
    if (await speak(audioId('eso', answer))) { setWrong(null); await speak('otra', ...ask(q)) }
  }

  const hit = async (point) => {
    if (phase !== 'ask' || lock.current) return
    lock.current = true
    if (misses === 0) {
      if (!queue.slice(0, at).some((x) => k(x) === k(q))) recordWords(playerId, creditFor(q, q), recordFirstTry)
      if (Date.now() - started.current < FAST_MS) setFast((f) => f + 1)
    }
    const stars = starsFor(misses)
    addStars(playerId, stars)
    setResults((r) => [...r, stars])
    setWrong(null)
    setPhase('right')
    fx.right()
    if (point) burst(point.x / innerWidth, point.y / innerHeight)
    await wait(350)
    await speak(praise(), parse(q).color ? audioId('eso', q) : audioId('word', q))
    await wait(350)
    if (!alive.current) return
    if (at + 1 < queue.length) {
      setMisses(0)
      setAt(at + 1)
      setPhase('ask')
      return
    }
    updatePlayer(playerId, () => ({ last: queue.map((x) => parse(x).id) }))
    setPhase('done')
    fx.fanfare()
    party()
    const won = results.reduce((a, b) => a + b, 0) + stars
    await wait(900)
    if (alive.current) speak(finishPhrase(getState().goal.stars - won))
  }

  const restart = () => {
    hush()
    setQueue(makeQueue(getState().players.find((p) => p.id === playerId)))
    setAt(0); setMisses(0); setResults([]); setFast(0); setPhase('ask'); setRound((r) => r + 1)
  }
  const repeat = () => phase === 'ask' && speak(...ask(q))
  const open = () => phase === 'ask' && !lock.current

  return { player, queue, q, at, round, misses, results, fast, phase, wrong, talking, miss, hit, restart, repeat, open }
}

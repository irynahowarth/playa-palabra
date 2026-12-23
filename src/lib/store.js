import { useSyncExternalStore } from 'react'
import { cleanCafe, NEW_CAFE } from './cafe.js'

const KEY = 'playa-palabra'
// Fields added since the first version; filled in for progress saved earlier.
const NEW_FIELDS = { owned: [], wear: {}, timer: false, cafe: NEW_CAFE }
const START = {
  version: 1,
  muted: false,
  goal: { target: 200, reward: 'helado', stars: 0 },
  players: [
    { id: 'p1', name: 'Player 1', buddy: 'pulpo', level: 'explorer', earned: 0, spent: 0, words: {}, last: [], ...NEW_FIELDS },
    { id: 'p2', name: 'Player 2', buddy: 'flamenco', level: 'pro', earned: 0, spent: 0, words: {}, last: [], ...NEW_FIELDS },
  ],
}

const isNum = (n) => Number.isFinite(n) && n >= 0
// Returns usable progress, or null if this isn't ours. Also used for backups.
export function clean(s) {
  if (s?.version !== 1 || !Array.isArray(s.players) || s.players.length !== 2) return null
  if (!isNum(s.goal?.stars) || !(s.goal.target > 0)) return null
  if (!s.players.every((p) => typeof p?.name === 'string' && isNum(p.earned) && isNum(p.spent) && p.words && typeof p.words === 'object')) return null
  return { ...START, ...s, goal: { ...START.goal, ...s.goal }, players: s.players.map((p, i) => ({ ...START.players[i], ...p, id: START.players[i].id, cafe: cleanCafe(p.cafe) })) }
}

function load() {
  try { return clean(JSON.parse(localStorage.getItem(KEY))) ?? START } catch { return START }
}

let state = load()
const subs = new Set()

export const getState = () => state
export function setState(fn) {
  state = fn(state)
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* private mode or full: keep playing */ }
  subs.forEach((f) => f())
}
export const useStore = () => useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), getState)

export const updatePlayer = (id, fn) =>
  setState((s) => ({ ...s, players: s.players.map((p) => (p.id === id ? { ...p, ...fn(p) } : p)) }))

export const addStars = (id, n) =>
  setState((s) => ({
    ...s,
    goal: { ...s.goal, stars: s.goal.stars + n },
    players: s.players.map((p) => (p.id === id ? { ...p, earned: p.earned + n } : p)),
  }))

export const recordWords = (id, credits, record) =>
  updatePlayer(id, (p) => ({ words: credits.reduce((w, [word, ok]) => ({ ...w, [word]: record(w[word], ok) }), p.words) }))
export const purse = (p) => p.earned - p.spent
export const resetAll = () => setState(() => START)

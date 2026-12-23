// How the game decides which words to ask. Pure functions, tested in tests/.
//
// Record per word: { seen, streak, state }
//   new    never asked
//   shaky  missed the last time, or not yet right KNOWN_STREAK rounds in a row
//   known  right first time in KNOWN_STREAK rounds in a row
// Only the first try, the first time a word comes up in a round, counts.

export const ROUND = 8
export const KNOWN_STREAK = 2

// Just-missed words come up most, well-known ones least.
const weight = (rec) => (!rec ? 3 : rec.state === 'known' ? 0.4 : rec.streak === 0 ? 6 : 3)

export const stateOf = (rec) => rec?.state ?? 'new'

export function recordFirstTry(rec, right) {
  const seen = (rec?.seen ?? 0) + 1
  const streak = right ? (rec?.streak ?? 0) + 1 : 0
  return { seen, streak, state: streak >= KNOWN_STREAK ? 'known' : 'shaky' }
}

// For words a grown-up says the child already knows.
export const KNOWN = { seen: 0, streak: KNOWN_STREAK, state: 'known' }

export function pickRound(ids, words, last = [], rnd = Math.random, size = ROUND) {
  const pool = ids.map((id) => ({ id, w: weight(words[id]) * (last.includes(id) && words[id]?.streak !== 0 ? 0.5 : 1) }))
  const out = []
  while (out.length < size && pool.length) {
    let r = rnd() * pool.reduce((s, p) => s + p.w, 0)
    let i = pool.findIndex((p) => (r -= p.w) < 0)
    if (i < 0) i = pool.length - 1
    out.push(pool.splice(i, 1)[0].id)
  }
  // A short list (the 6 colours) is topped up with repeats, never twice in a row.
  for (let i = 0; out.length < size && ids.length > 1; i++) {
    const again = out[i] === out[out.length - 1] ? out[i + 1] : out[i]
    out.push(again)
  }
  return out
}

// A missed question comes back two questions later in place of one that had not
// been asked yet, so the round stays at 8. Near the end it is added on instead.
// `key` says when two questions are about the same thing, `again` how to re-ask.
export function bringBack(queue, index, key = (q) => q, again = (q) => q) {
  const k = key(queue[index])
  const same = (q) => key(q) === k
  if (queue.slice(0, index).some(same) || queue.slice(index + 1).some(same)) return queue
  const q = [...queue]
  const asked = q.slice(0, index + 1).map(key)
  const at = index + 3
  if (at < q.length) {
    // give up the last question that isn't itself a returning one
    for (let i = q.length - 1; i > index; i--) if (!asked.includes(key(q[i]))) { q.splice(i, 1); break }
    q.splice(Math.min(at, q.length), 0, again(queue[index]))
  } else q.push(again(queue[index]))
  return q
}

export const starsFor = (misses) => (misses === 0 ? 2 : 1)

// Wrong answers to show beside the right one: not touching each other on
// screen, and never something that would also be a correct tap.
export function pickChoices(target, words, positions, count, rnd = Math.random) {
  const byId = Object.fromEntries(words.map((w) => [w.id, w]))
  const clash = (a, b) => byId[a].alsoOk?.includes(b) || byId[b].alsoOk?.includes(a) || byId[a].avoid?.includes(b) || byId[b].avoid?.includes(a)
  const far = (a, b) => Math.hypot(positions[a][0] - positions[b][0], positions[a][1] - positions[b][1]) >= 122
  const rest = words.map((w) => w.id).filter((id) => id !== target).map((id) => [rnd(), id]).sort((a, b) => a[0] - b[0]).map((x) => x[1])
  const out = [target]
  for (const id of rest) {
    if (out.length === count) break
    if (out.every((o) => !clash(o, id) && far(o, id))) out.push(id)
  }
  return out
}

export const shuffle = (list, rnd = Math.random) => list.map((x) => [rnd(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1])

// Coloured clothes to choose between: the right one, the same garment in other
// colours, others in the same colour, then anything. Never two alike.
export function pickOutfits(target, ids, colors, count, twins, rnd = Math.random) {
  const [id, color] = target.split(':')
  const others = shuffle(ids.filter((x) => x !== id), rnd), tints = shuffle(colors.filter((x) => x !== color), rnd)
  const out = [target, ...tints.slice(0, twins).map((c) => `${id}:${c}`), ...others.slice(0, twins).map((o) => `${o}:${color}`)]
  for (let i = twins; out.length < count; i++) out.push(`${others[i % others.length]}:${tints[i % tints.length]}`)
  return shuffle([...new Set(out)].slice(0, count), rnd)
}

// Which words a first try tells us about. For "la bufanda roja", taking a blue
// scarf shows the garment is known but the colour is not.
export function creditFor(target, answer) {
  const [id, color] = target.split(':')
  if (!color) return [[id, answer === target]]
  if (answer === target) return [[id, true], [color, true]]
  const [aId] = answer.split(':')
  return aId === id ? [[color, false]] : [[id, false]]
}

export function spellingTiles(word, rnd = Math.random) {
  const letters = [...word], extra = shuffle([...'aeiourslntcdmbpg'].filter((l) => !letters.includes(l)), rnd).slice(0, word.length > 7 ? 2 : 3)
  return shuffle([...letters, ...extra], rnd)
}

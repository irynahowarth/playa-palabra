// The rules of the café: who orders what, and whether it was served right.
import { AWNINGS, changesFor, DISH, FIRST_DISHES, GIFTS, PER_GIFT } from '../data/cafe.js'
import { pickRound, shuffle } from './learning.js'

export const CUSTOMERS = 4 // each is two questions, the order and the money, so 8 in all
export const MENU_MAX = 6, MENU_MIN = 3
export const PRICE_MIN = 100, PRICE_MAX = 500
export const NEW_CAFE = { name: '', menu: FIRST_DISHES.slice(0, 4).map((id, i) => ({ id, price: [200, 100, 400, 300][i] })), awning: 'rojo', deco: [], apron: null, served: 0 }

export const giftsAt = (served) => GIFTS.slice(0, Math.floor(served / PER_GIFT))
export function owned(cafe) {
  const got = giftsAt(cafe.served).map((g) => g.split(':'))
  const of = (kind) => got.filter(([k]) => k === kind).map(([, id]) => id)
  return { dishes: [...FIRST_DISHES, ...of('dish')], awnings: ['rojo', ...of('awning')], decos: of('deco'), aprons: of('apron') }
}

// Makes saved café data safe to use, whatever it holds.
export function cleanCafe(c) {
  if (!c || !Array.isArray(c.menu)) return NEW_CAFE
  const served = Number.isInteger(c.served) && c.served > 0 ? c.served : 0
  const have = owned({ served })
  const seen = new Set()
  const menu = c.menu.filter((m) => have.dishes.includes(m?.id) && !seen.has(m.id) && seen.add(m.id)).slice(0, MENU_MAX)
    .map((m) => ({ id: m.id, price: Math.min(PRICE_MAX, Math.max(PRICE_MIN, Math.round(m.price / 50) * 50 || 200)) }))
  // A menu too short to play with is topped up.
  for (const m of NEW_CAFE.menu) if (menu.length < MENU_MIN && !menu.some((x) => x.id === m.id)) menu.push(m)
  return {
    name: String(c.name ?? '').slice(0, 18), served, menu,
    awning: AWNINGS[c.awning] && have.awnings.includes(c.awning) ? c.awning : 'rojo',
    deco: (Array.isArray(c.deco) ? c.deco : []).filter((d) => have.decos.includes(d)),
    apron: have.aprons.includes(c.apron) ? c.apron : null,
  }
}

// Only Pro works with 50 cent steps.
export const priceStep = (level) => (level === 'pro' ? 50 : 100)
export const priceOf = (m, level) => (level === 'pro' ? m.price : Math.ceil(m.price / 100) * 100)
export const totalOf = (order, menu, level) => order.reduce((s, l) => s + l.n * priceOf(menu.find((m) => m.id === l.id), level), 0)

const LIMIT = { explorer: 1000, reader: 1200, pro: 1900 }
const pick = (list, rnd) => list[Math.floor(rnd() * list.length)]

// i: which customer this is (0-3). again: dishes just served wrong, which the
// next customer asks for. words: the child's record, so shaky dishes come up more.
// before: the last order, so that nobody asks for just the same things again.
export function makeOrder({ before = [], ...o }) {
  const same = (a) => a.map((l) => l.id).sort().join() === before.map((l) => l.id).sort().join()
  let order = oneOrder(o)
  for (let n = 0; n < 12 && same(order); n++) order = oneOrder(o)
  return order
}
function oneOrder({ level, menu, words, i, again = [], rnd = Math.random }) {
  const kinds = Math.min(menu.length, level === 'explorer' ? (i < 2 ? 1 : 2) : level === 'reader' ? (i < 1 ? 1 : 2) : i < 1 ? 2 : 3)
  const rec = Object.fromEntries(menu.map((m) => [m.id, words[`d-${m.id}`]]))
  const first = again.filter((id) => menu.some((m) => m.id === id)).slice(0, Math.max(1, kinds - 1)) // leave room for something else
  const rest = pickRound(menu.map((m) => m.id).filter((id) => !first.includes(id)), rec, [], rnd, menu.length).slice(0, kinds - first.length)
  const order = shuffle([...new Set([...first, ...rest])], rnd).map((id) => ({ id, n: 1 }))
  const most = level === 'explorer' ? 2 : 3
  for (const l of order) l.n = 1 + Math.floor(rnd() * most)
  if (level === 'explorer' && i === 0) order[0].n = 1
  if (level === 'pro') {
    const l = order.find((x) => DISH[x.id].extras)
    if (l && rnd() < 0.8) { l.n = 1; l.c = pick(changesFor(l.id), rnd) }
  }
  // Keep the bill inside the numbers they know, and the tray uncrowded.
  while (totalOf(order, menu, level) > LIMIT[level] || order.reduce((s, l) => s + l.n, 0) > 6) {
    const big = order.filter((l) => l.n > 1).sort((a, b) => b.n - a.n)[0]
    if (big) big.n--
    else if (order.length > 1) order.pop()
    else break
  }
  return order
}

// What is on the tray: { id, x } where x = { queso: 0 none | 1 normal | 2 lots }
export const asItComes = (id) => Object.fromEntries((DISH[id].extras ?? []).map((e) => [e, 1]))
const wanted = (l) => ({ ...asItComes(l.id), ...(l.c?.less && { [l.c.less]: 0 }), ...(l.c?.more && { [l.c.more]: 2 }) })
const code = (id, x) => `${id}|${Object.entries(x).sort().map((e) => e.join('')).join()}`

// → { ok, good: [is each tray item wanted?], wrong: [ids to practise] }
export function checkTray(order, tray) {
  const need = order.flatMap((l) => Array(l.n).fill(code(l.id, wanted(l))))
  const left = [...need]
  const good = tray.map((t) => { const k = left.indexOf(code(t.id, t.x)); if (k < 0) return false; left.splice(k, 1); return true })
  const ok = left.length === 0 && good.every(Boolean)
  const wrong = [...new Set(left.map((c) => c.split('|')[0]))]
  return { ok, good, wrong: wrong.length || ok ? wrong : order.map((l) => l.id) }
}

export const MONEY = { explorer: [100, 200, 500], reader: [100, 200, 500, 1000], pro: [50, 100, 200, 500, 1000] }
// Explorer and Reader take exactly the bill. Pro is handed a note and gives change.
export function payment(total, level, rnd = Math.random) {
  if (level !== 'pro') return { note: null, due: total }
  const notes = [500, 1000, 2000].filter((n) => n > total)
  const note = notes[rnd() < 0.7 ? 0 : notes.length - 1]
  return { note, due: note - total }
}

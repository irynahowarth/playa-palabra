// ─────────────────────────────────────────────────────────────
//  EL CHIRINGUITO: everything on sale, and what can be won.
//
//  id      short name, used for pictures, audio and saved progress
//  one     how you ask for one     many   how you ask for several
//  g       'm' (un) or 'f' (una)
//  extras  (optional) what a Pro customer may want changed
//
//  After changing this, run:  npm run audio
// ─────────────────────────────────────────────────────────────
export const DISHES = [
  { id: 'fresa-h', g: 'm', one: 'helado de fresa', many: 'helados de fresa' },
  { id: 'zumo', g: 'm', one: 'zumo de naranja', many: 'zumos de naranja', extras: ['hielo'] },
  { id: 'hamburguesa', g: 'f', one: 'hamburguesa', many: 'hamburguesas', extras: ['queso', 'tomate', 'lechuga'] },
  { id: 'patatas', g: 'f', one: 'ración de patatas', many: 'raciones de patatas' },
  { id: 'agua', g: 'f', one: 'botella de agua', many: 'botellas de agua' },
  { id: 'tortilla', g: 'm', one: 'pincho de tortilla', many: 'pinchos de tortilla' },
  { id: 'pizza', g: 'f', one: 'pizza', many: 'pizzas' },
  { id: 'choco-h', g: 'm', one: 'helado de chocolate', many: 'helados de chocolate' },
  { id: 'bocadillo', g: 'm', one: 'bocadillo de queso', many: 'bocadillos de queso' },
  { id: 'sandia-t', g: 'm', one: 'trozo de sandía', many: 'trozos de sandía' },
  { id: 'croquetas', g: 'f', one: 'ración de croquetas', many: 'raciones de croquetas' },
  { id: 'limonada', g: 'f', one: 'limonada', many: 'limonadas', extras: ['hielo'] },
  { id: 'churros', g: 'f', one: 'ración de churros', many: 'raciones de churros' },
  { id: 'batido', g: 'm', one: 'batido de chocolate', many: 'batidos de chocolate' },
]
export const DISH = Object.fromEntries(DISHES.map((d) => [d.id, d]))
export const FIRST_DISHES = DISHES.slice(0, 6).map((d) => d.id)

export const AWNINGS = { rojo: ['#f0503c', '#fff6e6'], azul: ['#2f7fd0', '#fff6e6'], verde: ['#3fae4a', '#fff2b0'], morado: ['#9355d6', '#ffd6e6'], arcoiris: ['#f0503c', '#ffc928'] }
// Won one at a time, one for every 4 customers served.
export const GIFTS = [
  'dish:pizza', 'deco:luces', 'dish:choco-h', 'awning:azul', 'apron:rojo', 'dish:bocadillo', 'deco:flores', 'dish:sandia-t', 'awning:verde',
  'dish:croquetas', 'apron:azul', 'deco:banderines', 'dish:limonada', 'awning:morado', 'dish:churros', 'deco:tabla', 'apron:amarillo', 'dish:batido', 'awning:arcoiris',
]
export const PER_GIFT = 4

const NUM = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte']
// Said while counting things onto the tray.
export const NUMBERS = NUM.slice(1, 9).map((word, i) => ({ id: `n-${i + 1}`, n: i + 1, word }))

// Money is counted in cents.
export function moneyText(cents) {
  const e = Math.floor(cents / 100), half = cents % 100 === 50
  if (!e) return 'cincuenta céntimos'
  return `${e === 1 ? 'un euro' : `${NUM[e]} euros`}${half ? ' con cincuenta' : ''}`
}
export const sonText = (cents) => `${cents < 200 ? 'Es' : 'Son'} ${moneyText(cents)}`
export const digits = (cents) => `${cents % 100 ? (cents / 100).toFixed(2).replace('.', ',') : cents / 100} €`

// How an order can be changed. '' = as it comes.
const change = (less, more) => [less && `sin ${less}`, more && `con ${more === 'lechuga' ? 'mucha' : 'mucho'} ${more}`].filter(Boolean).join(', pero ')
export function changesFor(id) {
  const x = DISH[id].extras ?? []
  const out = []
  for (const a of x) { out.push({ less: a }); out.push({ more: a }) }
  for (const a of x) for (const b of x) if (a !== b) out.push({ less: a, more: b })
  return out
}
const changeId = (c) => (c ? `${c.less ? `-sin-${c.less}` : ''}${c.more ? `-mas-${c.more}` : ''}` : '')

// line = { id, n, c }  e.g. two orange juices, or one burger without cheese
export function lineText({ id, n, c }) {
  const d = DISH[id]
  const what = n === 1 ? `${d.g === 'f' ? 'una' : 'un'} ${d.one}` : `${NUM[n]} ${d.many}`
  return c ? `${what} ${change(c.less, c.more)}` : what
}
const FRAME = { only: (t) => `Hola, quiero ${t}, por favor.`, first: (t) => `Hola, quiero ${t},`, mid: (t) => `${t},`, last: (t) => `y ${t}, por favor.` }
const place = (i, n) => (n === 1 ? 'only' : i === 0 ? 'first' : i === n - 1 ? 'last' : 'mid')
export const lineAudio = (l, where) => `cafe-${where}-${l.n}-${l.id}${changeId(l.c)}`
export const orderAudio = (order) => order.map((l, i) => lineAudio(l, place(i, order.length)))
export const orderText = (order) => order.map((l, i) => FRAME[place(i, order.length)](lineText(l))).join(' ').replace(/, y /g, ' y ')

const FIXED = {
  'cafe-menu': '¡Haz tu menú!',
  'cafe-abierto': '¡El chiringuito está abierto!',
  'cafe-no': '¡Uy! Eso no es lo que he pedido.',
  'cafe-cuenta': 'La cuenta, por favor.',
  'cafe-cuentaotra': 'No, no es eso. Cuenta otra vez.',
  'cafe-vuelta': '¿Cuánto es la vuelta?',
  'cafe-gracias': '¡Gracias! ¡Qué rico!',
  'cafe-adios': '¡Muchas gracias! ¡Hasta luego!',
  'cafe-nuevo': '¡Mira! ¡Tienes algo nuevo!',
}

export function cafePhrases() {
  const out = Object.entries(FIXED).map(([id, text]) => ({ id, text }))
  for (const { id } of DISHES) {
    out.push({ id: `dish-${id}`, text: `${cap(lineText({ id, n: 1 }))}.` })
    const lines = [1, 2, 3].map((n) => ({ id, n })).concat(changesFor(id).map((c) => ({ id, n: 1, c })))
    for (const l of lines) for (const w of Object.keys(FRAME)) out.push({ id: lineAudio(l, w), text: cap(FRAME[w](lineText(l))) })
  }
  for (const { n, word } of NUMBERS) out.push({ id: `num-${n}`, text: `${cap(word)}.` })
  for (let c = 50; c <= 2000; c += 50) {
    out.push({ id: `money-${c}`, text: `${cap(moneyText(c))}.` })
    if (c >= 100) out.push({ id: `son-${c}`, text: `${sonText(c)}.` })
  }
  for (const c of [500, 1000, 2000]) out.push({ id: `toma-${c}`, text: `Toma, ${moneyText(c)}.` })
  return out
}
const cap = (s) => s[0].toUpperCase() + s.slice(1)

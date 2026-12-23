import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { ROUND, recordFirstTry, stateOf, pickRound, bringBack, pickChoices, pickOutfits, creditFor, spellingTiles, starsFor } from '../src/lib/learning.js'
import { TOPICS, COLORS, WORD, withColor, withArticle } from '../src/data/words.js'
import { allPhrases, PHRASE_TEXT } from '../src/data/phrases.js'
import { POSITIONS } from '../src/data/positions.js'

const words = TOPICS.body.words
const ids = words.map((w) => w.id)

test('word states: new, shaky, known, and back to shaky', () => {
  assert.equal(stateOf(undefined), 'new')
  let r = recordFirstTry(undefined, true)
  assert.equal(r.state, 'shaky')
  r = recordFirstTry(r, true)
  assert.equal(r.state, 'known')
  r = recordFirstTry(r, false)
  assert.deepEqual([r.state, r.streak, r.seen], ['shaky', 0, 3])
})

test('a round is 8 different words', () => {
  for (let i = 0; i < 200; i++) {
    const q = pickRound(ids, {})
    assert.equal(q.length, ROUND)
    assert.equal(new Set(q).size, ROUND)
  }
})

test('missed words are asked more often than known ones', () => {
  const rec = Object.fromEntries(ids.map((id) => [id, { seen: 2, streak: 2, state: 'known' }]))
  rec.codo = { seen: 1, streak: 0, state: 'shaky' }
  let codo = 0, pie = 0
  for (let i = 0; i < 2000; i++) { const q = pickRound(ids, rec); codo += q.includes('codo'); pie += q.includes('pie') }
  assert.ok(codo > 1900 && pie < 1200, `${codo} ${pie}`)
})

test('every missed word comes back later in the same round, once', () => {
  for (let miss = 0; miss < ROUND; miss++) {
    let q = [...'abcdefgh']
    const id = q[miss]
    q = bringBack(q, miss)
    assert.equal(q.filter((x) => x === id).length, 2)
    assert.ok(q.lastIndexOf(id) > miss)
    assert.deepEqual(bringBack(q, q.lastIndexOf(id)), q)
  }
  let q = [...'abcdefgh']
  for (let i = 0; i < q.length; i++) q = bringBack(q, i)
  for (const id of new Set(q)) assert.equal(q.filter((x) => x === id).length, 2)
  assert.ok(q.length <= ROUND + 3, `length ${q.length}`)
})

test('explorer choices: at least 3, none also correct', () => {
  for (const [topic, at] of Object.entries(POSITIONS)) {
    const ws = TOPICS[topic].words
    assert.deepEqual(Object.keys(at).sort(), ws.map((w) => w.id).sort())
    for (const w of ws) for (let i = 0; i < 100; i++) {
      const c = pickChoices(w.id, ws, at, 4)
      assert.ok(c.length >= 3 && c.length <= 4, `${w.id} ${c}`)
      assert.ok(!c.slice(1).some((x) => w.alsoOk?.includes(x) || w.avoid?.includes(x)))
    }
  }
})

test('six colours still make a round of 8, never the same twice in a row', () => {
  for (let i = 0; i < 300; i++) {
    const q = pickRound(COLORS.map((c) => c.id), {})
    assert.equal(q.length, 8)
    assert.ok(q.every((x, k) => x && x !== q[k - 1]), q.join())
  }
})

test('colour agreement', () => {
  const f = (id, c) => withColor(WORD[id], COLORS.find((x) => x.id === c))
  assert.equal(f('bufanda', 'rojo'), 'la bufanda roja')
  assert.equal(f('zapatos', 'rojo'), 'los zapatos rojos')
  assert.equal(f('botas', 'azul'), 'las botas azules')
  assert.equal(f('gorro', 'verde'), 'el gorro verde')
  assert.equal(f('guantes', 'verde'), 'los guantes verdes')
  assert.equal(f('falda', 'blanco'), 'la falda blanca')
  assert.equal(PHRASE_TEXT['toca-padre'], 'Toca al padre.')
  assert.equal(PHRASE_TEXT['eso-tia'], 'Esa es la tía.')
  assert.equal(PHRASE_TEXT['eso-botas-azul'], 'Eso son las botas azules.')
})

test('coloured choices: the right number, all different, one right', () => {
  const clothes = TOPICS.clothes.words.map((w) => w.id), cs = COLORS.map((c) => c.id)
  for (let i = 0; i < 300; i++) for (const [n, t] of [[4, 0], [8, 2], [9, 2]]) {
    const o = pickOutfits('bufanda:rojo', clothes, cs, n, t)
    assert.equal(new Set(o).size, n)
    assert.ok(o.includes('bufanda:rojo'))
  }
})

test('a wrong colour does not count against the garment', () => {
  assert.deepEqual(creditFor('bufanda:rojo', 'bufanda:azul'), [['rojo', false]])
  assert.deepEqual(creditFor('bufanda:rojo', 'gorro:rojo'), [['bufanda', false]])
  assert.deepEqual(creditFor('bufanda:rojo', 'bufanda:rojo'), [['bufanda', true], ['rojo', true]])
})

test('spelling tiles always hold every letter', () => {
  for (const w of Object.values(WORD)) {
    const word = w.spell ?? w.word, t = spellingTiles(word)
    assert.ok(!word.includes(' ') && w.word.endsWith(word), w.id)
    for (const l of new Set(word)) assert.ok(t.filter((x) => x === l).length === [...word].filter((x) => x === l).length)
  }
})

test('stars', () => assert.deepEqual([0, 1, 5].map(starsFor), [2, 1, 1]))

test('word ids are unique', () => {
  const n = Object.values(TOPICS).flatMap((t) => t.words).length
  assert.equal(Object.keys(WORD).length, n)
  assert.ok(withArticle(WORD.bebe) === 'el bebé')
})

test('article matches gender, and every phrase has audio', () => {
  for (const w of Object.values(WORD)) assert.equal(w.gender, ['la', 'las'].includes(w.article) ? 'f' : 'm', w.id)
  for (const p of allPhrases()) assert.ok(existsSync(`public/audio/${p.id}.mp3`), p.id)
})

import { checkTray, cleanCafe, CUSTOMERS, giftsAt, makeOrder, MONEY, NEW_CAFE, owned, payment, totalOf } from '../src/lib/cafe.js'
import { DISHES, GIFTS, orderAudio, orderText } from '../src/data/cafe.js'

test('café orders: always on the menu, spoken, affordable and payable', () => {
  const allDishes = DISHES.map((d) => ({ id: d.id, price: 450 }))
  let before
  for (const level of ['explorer', 'reader', 'pro']) for (let n = 0; n < 600; n++) {
    const from = n % allDishes.length
    const menu = n % 2 ? NEW_CAFE.menu : [...allDishes, ...allDishes].slice(from, from + 3 + (n % 4))
    const order = makeOrder({ level, menu, words: {}, i: n % CUSTOMERS, again: [menu[0].id], before })
    before = order
    assert.ok(order.length && order.some((l) => l.id === menu[0].id) || order.length < 2)
    assert.equal(new Set(order.map((l) => l.id)).size, order.length)
    for (const id of orderAudio(order)) assert.ok(PHRASE_TEXT[id], id)
    const total = totalOf(order, menu, level)
    assert.ok(PHRASE_TEXT[`son-${total}`], `${level} ${total}`)
    const { note, due } = payment(total, level)
    assert.ok(due > 0 && due % MONEY[level][0] === 0)
    if (level === 'pro') assert.ok(PHRASE_TEXT[`toma-${note}`]); else assert.equal(due, total)
    assert.doesNotMatch(orderText(order), /, y /)
  }
})
test('café tray: right things in any order, changes matter', () => {
  const order = [{ id: 'hamburguesa', n: 1, c: { less: 'queso', more: 'tomate' } }, { id: 'agua', n: 2 }]
  const burger = { id: 'hamburguesa', x: { queso: 0, tomate: 2, lechuga: 1 } }, water = { id: 'agua', x: {} }
  assert.ok(checkTray(order, [water, burger, water]).ok)
  const plain = checkTray(order, [water, { id: 'hamburguesa', x: { queso: 1, tomate: 1, lechuga: 1 } }, water])
  assert.deepEqual([plain.ok, plain.good, plain.wrong], [false, [true, false, true], ['hamburguesa']])
  assert.deepEqual(checkTray(order, [water, burger]).wrong, ['agua'])
  assert.equal(checkTray(order, [water, burger, water, water]).ok, false)
})
test('café gifts and saved data', () => {
  assert.equal(giftsAt(3).length, 0); assert.equal(giftsAt(4).length, 1); assert.equal(giftsAt(9999).length, GIFTS.length)
  assert.equal(owned({ served: 9999 }).dishes.length, DISHES.length)
  assert.deepEqual(cleanCafe(undefined), NEW_CAFE)
  const c = cleanCafe({ served: 4, menu: [{ id: 'pizza', price: 9999 }, { id: 'pizza', price: 100 }, { id: 'churros', price: 100 }, { id: 'x' }], awning: 'azul', deco: ['luces'], apron: 'rojo' })
  assert.deepEqual(c, { name: '', served: 4, menu: [{ id: 'pizza', price: 500 }, NEW_CAFE.menu[0], NEW_CAFE.menu[1]], awning: 'rojo', deco: [], apron: null })
})

// Every sentence the game can say. The audio script reads this list, so a
// phrase that is not here has no audio file.
//
// A thing to ask about is written 'bufanda', or 'bufanda:rojo' with a colour.
import { TOPICS, COLORS, WORD, COLOR, isPlural, withArticle, withColor } from './words.js'
import { cafePhrases } from './cafe.js'

export const PRAISE = ['bien', 'genial', 'fenomenal', 'eso']

const FIXED = {
  hola: '¡Hola! ¡Vamos a jugar!',
  bien: '¡Muy bien!',
  genial: '¡Genial!',
  fenomenal: '¡Fenomenal!',
  eso: '¡Eso es!',
  otra: 'Prueba otra vez.',
  fin: '¡Buen trabajo! ¡Has ganado muchas estrellas!',
  finturnos: '¡Buen trabajo, equipo!',
  meta: '¡Bravo! ¡Hoy hay helado!',
  metaotra: '¡Bravo! ¡Lo habéis conseguido!',
  escribe: 'Escribe la palabra.',
  viste: '¡Vamos a vestirnos!',
  quees: '¿Qué es esto?',
  quien: '¿Quién es?',
  quecolor: '¿De qué color es?',
  tienda: '¡Bienvenidos a la tienda!',
  guapo: '¡Qué chulo!',
}

export function parse(q) {
  const [id, color] = q.split(':')
  return { id, color, w: WORD[id], c: COLOR[color] }
}
const people = (w) => TOPICS[w.topic].people

export function wordText(q) {
  const { w, c } = parse(q)
  return c ? withColor(w, c) : withArticle(w)
}
// What comes after "Toca": people need "a", and a + el = al.
export function tocaObject(q) {
  const { w } = parse(q)
  if (!people(w)) return wordText(q)
  return w.article === 'el' ? `al ${w.word}` : `a ${withArticle(w)}`
}
export function esoText(q) {
  const { w } = parse(q)
  if (people(w)) return `${w.gender === 'f' ? 'Esa' : 'Ese'} es ${withArticle(w)}`
  return `${isPlural(w) ? 'Eso son' : 'Eso es'} ${wordText(q)}`
}

export const audioId = (kind, q) => `${kind}-${q.replace(':', '-')}`
const cap = (s) => s[0].toUpperCase() + s.slice(1)

export function allPhrases() {
  const out = Object.entries(FIXED).map(([id, text]) => ({ id, text }))
  for (const [id, t] of Object.entries(TOPICS)) out.push({ id: `topic-${id}`, text: `${t.title}.` })
  for (const w of Object.values(WORD)) {
    out.push({ id: audioId('word', w.id), text: `${cap(wordText(w.id))}.` })
    out.push({ id: audioId('toca', w.id), text: `Toca ${tocaObject(w.id)}.` })
    out.push({ id: audioId('eso', w.id), text: `${esoText(w.id)}.` })
    if (w.topic !== 'clothes') continue
    for (const c of COLORS) {
      const q = `${w.id}:${c.id}`
      out.push({ id: audioId('toca', q), text: `Toca ${wordText(q)}.` })
      out.push({ id: audioId('eso', q), text: `${esoText(q)}.` })
      out.push({ id: audioId('ponle', q), text: `Ponle ${wordText(q)}.` })
    }
  }
  return out.concat(cafePhrases())
}

export const PHRASE_TEXT = Object.fromEntries(allPhrases().map((p) => [p.id, p.text]))

// One picture for one word, used by the spelling and Mamá pregunta games.
import Child from './Child.jsx'
import Face from './Face.jsx'
import Hands from './Hands.jsx'
import Tree from './Tree.jsx'
import { Item } from './ItemScene.jsx'
import { parse } from '../data/phrases.js'
import { TOPICS } from '../data/words.js'

export const FIGURES = { body: Child, face: Face, hand: Hands, family: Tree }

export default function WordPicture({ q, topic = parse(q).w.topic, happy }) {
  const { id, color } = parse(q)
  if (TOPICS[topic].scene === 'items') return <Item topic={topic} id={id} color={color} className="word-item" />
  const Figure = FIGURES[topic]
  return <Figure mood={happy ? 'happy' : 'idle'} glow={id} markers={[id]} />
}

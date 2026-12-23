import { useEffect, useState } from 'react'
import { TownBackdrop } from '../art/Scenery.jsx'
import Buddy from '../art/Buddy.jsx'
import { Hut, Icon, Star } from '../art/Bits.jsx'
import { purse, useStore } from '../lib/store.js'
import { fx, preload, say } from '../lib/sound.js'
import EditPlayer from './EditPlayer.jsx'
import { Goal } from './Frame.jsx'

const HUTS = [['#f0503c', '#fff6e6'], ['#2f7fd0', '#fff6e6']]

export default function Home({ onPlay, onMama, onParents }) {
  const { players } = useStore()
  const [editing, setEditing] = useState(null)
  const [going, setGoing] = useState(null)

  useEffect(() => preload(['hola']), [])

  const go = async (p) => {
    if (going) return
    setGoing(p.id)
    fx.pop()
    await say('hola')
    onPlay(p.id)
  }

  return (
    <main className="screen home">
      <TownBackdrop />
      <h1 className="title"><span>Playa</span> <span>Palabra</span></h1>
      <button className="round-btn go-home" onClick={onParents} aria-label="For grown-ups"><Icon name="lock" /></button>
      <button className="mama-btn" onClick={() => { fx.pop(); onMama() }}><Icon name="talk" /><span lang="es">Mamá pregunta</span></button>
      <div className="home-row">
        {players.map((p, i) => (
          <div className={`hut hut-${i}`} key={p.id}>
            <button className="hut-btn" onClick={() => go(p)} aria-label={`Play as ${p.name}`}>
              <Hut a={HUTS[i][0]} b={HUTS[i][1]} />
              <Buddy kind={p.buddy} wear={p.wear} mood={going === p.id ? 'happy' : 'idle'} className="hut-buddy" />
              <span className="sign">{p.name}</span>
              <span className="purse"><Star />{purse(p)}</span>
            </button>
            <button className="round-btn edit" onClick={() => setEditing(p.id)} aria-label={`Change ${p.name}`}><Icon name="pencil" /></button>
          </div>
        ))}
        <Goal />
      </div>
      {editing && <EditPlayer player={players.find((p) => p.id === editing)} onClose={() => setEditing(null)} />}
    </main>
  )
}

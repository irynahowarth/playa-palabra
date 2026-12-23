import { useState } from 'react'
import { TownBackdrop } from '../art/Scenery.jsx'
import Buddy from '../art/Buddy.jsx'
import Child from '../art/Child.jsx'
import Garment from '../art/Clothes.jsx'
import Food from '../art/Food.jsx'
import { CafePic } from '../art/Cafe.jsx'
import { FIGURES } from '../art/WordPicture.jsx'
import { Balloon } from '../art/ItemScene.jsx'
import { Icon } from '../art/Bits.jsx'
import { TOPICS } from '../data/words.js'
import { useStore } from '../lib/store.js'
import { fx, say } from '../lib/sound.js'
import { Purse } from './Frame.jsx'

const { face: Face, hand: Hands, family: Tree } = FIGURES
const PICS = {
  body: <Child />, face: <Face />, hand: <Hands />, family: <Tree />,
  clothes: <div className="pair"><Garment id="vestido" /><Garment id="botas" /></div>,
  food: <div className="pair"><Food id="manzana" /><Food id="queso" /></div>,
  colors: <div className="pair"><Balloon color="rojo" /><Balloon color="azul" /></div>,
}
const HAT = { gorro: '#3fae4a', bufanda: '#f0402f', camiseta: '#ffcb1f' }

export default function Menu({ playerId, onGame, onShop, onHome }) {
  const player = useStore().players.find((p) => p.id === playerId)
  const pro = player.level === 'pro', text = player.level !== 'explorer'
  const [mode, setMode] = useState('toca')
  const [busy, setBusy] = useState(false)
  const go = async (game, topic) => {
    if (busy) return
    setBusy(true)
    fx.pop()
    if (topic) await say(`topic-${topic}`)
    onGame({ game, topic })
  }
  return (
    <main className="screen menu">
      <TownBackdrop />
      <button className="round-btn go-home" onClick={onHome} aria-label="Home"><Icon name="home" /></button>
      <div className="menu-top">
        {pro && (
          <div className="modes" role="group" aria-label="Game">
            <button className={mode === 'toca' ? 'on' : ''} aria-pressed={mode === 'toca'} onClick={() => { fx.pop(); setMode('toca') }}><Icon name="hand" /><span lang="es">Toca</span></button>
            <button className={mode === 'deletrea' ? 'on' : ''} aria-pressed={mode === 'deletrea'} onClick={() => { fx.pop(); setMode('deletrea') }}><Icon name="letters" /><span lang="es">Deletrea</span></button>
          </div>
        )}
        <Purse player={player} />
      </div>
      <div className="menu-grid">
        <button className="tile-card t-cafe" onClick={() => go('cafe')} aria-label="El chiringuito">
          <div className="tile-pic"><CafePic /></div>{text && <span lang="es">El chiringuito</span>}
        </button>
        {Object.entries(TOPICS).map(([id, t]) => (
          <button key={id} className={`tile-card t-${id}`} onClick={() => go(mode, id)} aria-label={t.title}>
            <div className="tile-pic">{PICS[id]}</div>{text && <span lang="es">{t.title}</span>}
          </button>
        ))}
        <button className="tile-card t-viste" onClick={() => go('viste')} aria-label="Viste al muñeco">
          <div className="tile-pic"><Child outfit={HAT} /></div>{text && <span lang="es">Viste al muñeco</span>}
        </button>
      </div>
      <button className="shop-btn" onClick={onShop} aria-label="Buddy shop"><Buddy kind={player.buddy} wear={player.wear} /><i><Icon name="shop" /></i></button>
    </main>
  )
}

import { useEffect, useState } from 'react'
import { BeachBackdrop } from '../art/Scenery.jsx'
import Buddy, { Accessory, SHOP } from '../art/Buddy.jsx'
import { Icon, Star } from '../art/Bits.jsx'
import { getState, purse, updatePlayer, useStore } from '../lib/store.js'
import { fx, hush, say } from '../lib/sound.js'
import { burst } from '../lib/confetti.js'
import { Purse } from './Frame.jsx'

export default function Shop({ playerId, onBack }) {
  const player = useStore().players.find((p) => p.id === playerId)
  const [mood, setMood] = useState('idle')
  const [asked, setAsked] = useState(null) // first tap tries it on, second buys
  useEffect(() => { say('tienda'); return () => hush() }, [])

  const wear = (it, on) => updatePlayer(playerId, (p) => ({ wear: { ...p.wear, [it.slot]: on ? it.id : undefined } }))
  const tap = (it) => {
    const p = getState().players.find((x) => x.id === playerId)
    if (p.owned.includes(it.id)) { fx.pop(); setAsked(null); return wear(it, p.wear[it.slot] !== it.id) }
    if (asked !== it.id) { fx.pop(); return setAsked(it.id) }
    if (purse(p) < it.price) return fx.wrong()
    updatePlayer(playerId, (x) => ({ spent: x.spent + it.price, owned: [...x.owned, it.id] }))
    wear(it, true)
    setAsked(null)
    fx.right()
    burst(0.2, 0.5)
    say('guapo')
    setMood('happy')
    setTimeout(() => setMood('idle'), 2200)
  }
  const trying = SHOP.find((x) => x.id === asked)
  const look = trying ? { ...player.wear, [trying.slot]: trying.id } : player.wear

  return (
    <main className="screen shop">
      <BeachBackdrop />
      <button className="round-btn go-home" onClick={onBack} aria-label="Back"><Icon name="back" /></button>
      <Purse player={player} className="game-purse" />
      <div className="shop-row">
        <div className="shop-buddy"><Buddy kind={player.buddy} wear={look} mood={mood} /></div>
        <div className="shelf">
          {SHOP.map((it) => {
            const owned = player.owned.includes(it.id), on = owned && player.wear[it.slot] === it.id
            const can = purse(player) >= it.price
            return (
              <button key={it.id} className={`ware ${on ? 'on' : ''} ${asked === it.id ? 'asked' : ''} ${owned || can ? '' : 'far'}`} onClick={() => tap(it)} aria-pressed={on}
                aria-label={owned ? `${it.name}, ${on ? 'take off' : 'put on'}` : `${it.name}, ${it.price} stars${asked === it.id ? (can ? ', tap again to buy' : ', not enough stars yet') : ''}`}>
                <Accessory id={it.id} />
                {owned ? <span className="tag have"><Icon name="check" /></span>
                  : <span className={`tag ${asked === it.id && can ? 'buy' : ''}`}><Star />{it.price}{asked === it.id && can && <Icon name="check" />}</span>}
                {!owned && !can && <i className="save"><b style={{ width: `${(purse(player) / it.price) * 100}%` }} /></i>}
              </button>
            )
          })}
        </div>
      </div>
    </main>
  )
}

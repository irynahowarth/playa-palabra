import { useState } from 'react'
import Home from './screens/Home.jsx'
import Menu from './screens/Menu.jsx'
import Toca from './screens/Toca.jsx'
import Viste from './screens/Viste.jsx'
import Deletrea from './screens/Deletrea.jsx'
import Cafe from './screens/Cafe.jsx'
import Mama from './screens/Mama.jsx'
import Shop from './screens/Shop.jsx'
import Parents from './screens/Parents.jsx'
import Buddy from './art/Buddy.jsx'
import { Icon } from './art/Bits.jsx'
import { useStore, setState } from './lib/store.js'
import { applyMute, hush } from './lib/sound.js'

const GAMES = { toca: Toca, viste: Viste, deletrea: Deletrea, cafe: Cafe }

export default function App() {
  const { muted } = useStore()
  const [at, setAt] = useState({ screen: 'home' })
  const go = (screen, more) => { hush(); setAt({ ...at, game: null, ...more, screen }) }
  const toggle = () => { setState((s) => ({ ...s, muted: !s.muted })); applyMute() }
  const home = () => go('home'), menu = () => go('menu')
  const Game = GAMES[at.game]

  return (
    <div className="app">
      {at.screen === 'home' && <Home onPlay={(player) => go('menu', { player })} onMama={() => go('mama')} onParents={() => go('parents')} />}
      {at.screen === 'menu' && <Menu playerId={at.player} onHome={home} onShop={() => go('shop')} onGame={(g) => go('game', g)} />}
      {at.screen === 'game' && <Game playerId={at.player} topic={at.topic} onExit={menu} />}
      {at.screen === 'shop' && <Shop playerId={at.player} onBack={menu} />}
      {at.screen === 'mama' && <Mama onExit={home} />}
      {at.screen === 'parents' && <Parents onBack={home} />}
      <button className="round-btn mute" onClick={toggle} aria-label={muted ? 'Turn sound on' : 'Turn sound off'} aria-pressed={muted}>
        <Icon name={muted ? 'mute' : 'speaker'} />
      </button>
      <div className="turn-me"><Buddy kind="cangrejo" mood="oops" /><p>Please turn the iPad sideways</p></div>
    </div>
  )
}

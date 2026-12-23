import { useEffect, useRef, useState } from 'react'
import Buddy, { BUDDIES } from '../art/Buddy.jsx'
import { Icon } from '../art/Bits.jsx'
import { updatePlayer } from '../lib/store.js'
import { fx } from '../lib/sound.js'

export default function EditPlayer({ player, onClose }) {
  const [name, setName] = useState(player.name)
  const box = useRef(null)
  const set = (patch) => updatePlayer(player.id, () => patch)
  const close = () => { set({ name: name.trim() || player.name }); onClose() }

  useEffect(() => {
    box.current.showModal()
  }, [])

  return (
    <dialog ref={box} className="sheet" onCancel={(e) => { e.preventDefault(); close() }} aria-label="Change player">
      <label className="field">Name
        <input value={name} maxLength={12} onChange={(e) => setName(e.target.value)} autoComplete="off" autoCorrect="off" spellCheck="false" enterKeyHint="done"
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} />
      </label>
      <div className="field">Buddy
        <div className="pick-buddy">
          {Object.entries(BUDDIES).map(([k, b]) => (
            <button key={k} className={player.buddy === k ? 'on' : ''} aria-pressed={player.buddy === k} aria-label={b.name}
              onClick={() => { fx.pop(); set({ buddy: k }) }}><Buddy kind={k} wear={player.wear} mood={player.buddy === k ? 'happy' : 'idle'} /></button>
          ))}
        </div>
      </div>
      <div className="field">Level
        <div className="pick-level">
          <button className={player.level === 'explorer' ? 'on' : ''} aria-pressed={player.level === 'explorer'} onClick={() => set({ level: 'explorer' })}><b>Explorer</b>Pictures and sound</button>
          <button className={player.level === 'reader' ? 'on' : ''} aria-pressed={player.level === 'reader'} onClick={() => set({ level: 'reader' })}><b>Reader</b>Words too, some help</button>
          <button className={player.level === 'pro' ? 'on' : ''} aria-pressed={player.level === 'pro'} onClick={() => set({ level: 'pro' })}><b>Pro</b>Reading, more choices</button>
        </div>
      </div>
      <button className="big-btn" onClick={close}><Icon name="check" />Done</button>
    </dialog>
  )
}

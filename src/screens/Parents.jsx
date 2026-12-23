import { useRef, useState } from 'react'
import { Icon } from '../art/Bits.jsx'
import { TOPICS, withArticle } from '../data/words.js'
import { DISHES, lineText } from '../data/cafe.js'
import { KNOWN, stateOf } from '../lib/learning.js'
import { clean, getState, purse, resetAll, setState, updatePlayer, useStore } from '../lib/store.js'
import { applyMute, say } from '../lib/sound.js'
import EditPlayer from './EditPlayer.jsx'

const sum = () => [12 + Math.floor(Math.random() * 7), 3 + Math.floor(Math.random() * 6)]

export default function Parents({ onBack }) {
  const [open, setOpen] = useState(false)
  return (
    <main className="screen parents">
      <button className="round-btn go-home" onClick={onBack} aria-label="Home"><Icon name="home" /></button>
      {open ? <Page /> : <Gate onOpen={() => setOpen(true)} />}
    </main>
  )
}

function Gate({ onOpen }) {
  const [[a, b], setSum] = useState(sum)
  const [typed, setTyped] = useState('')
  const [no, setNo] = useState(false)
  const key = (k) => {
    setNo(false)
    if (k === '⌫') return setTyped(typed.slice(0, -1))
    const t = (typed + k).slice(0, 3)
    if (Number(t) === a * b) return onOpen()
    if (t.length >= String(a * b).length) { setTyped(''); setNo(true); setSum(sum()); return }
    setTyped(t)
  }
  return (
    <div className="gate">
      <h1>For grown-ups</h1>
      <p>{no ? 'Not quite. Try this one:' : 'Type the answer to go in:'}</p>
      <div className="gate-sum">{a} × {b} = <b>{typed || '?'}</b></div>
      <div className="keys">{[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map((k, i) => (k === '' ? <span key={i} /> : <button key={i} onClick={() => key(String(k))} aria-label={k === '⌫' ? 'Delete' : undefined}>{k === '⌫' ? <Icon name="back" /> : k}</button>))}</div>
    </div>
  )
}

function Page() {
  const [tab, setTab] = useState('words')
  return (
    <div className="p-page">
      <nav className="p-tabs">{[['words', 'Words'], ['settings', 'Settings'], ['backup', 'Backup and reset']].map(([id, t]) => <button key={id} className={tab === id ? 'on' : ''} aria-pressed={tab === id} onClick={() => setTab(id)}>{t}</button>)}</nav>
      <div className="p-body">{tab === 'words' ? <Words /> : tab === 'settings' ? <Settings /> : <Backup />}</div>
    </div>
  )
}

const LABEL = { known: 'Known', shaky: 'Shaky', new: 'New' }
const LISTS = [
  ...Object.entries(TOPICS).map(([id, t]) => ({ id, title: t.title, words: t.words.map((w) => ({ id: w.id, text: withArticle(w), audio: `word-${w.id}` })) })),
  { id: 'cafe', title: 'El chiringuito', words: DISHES.map((d) => ({ id: `d-${d.id}`, text: lineText({ id: d.id, n: 1 }), audio: `dish-${d.id}` })) },
]
function Words() {
  const { players } = useStore()
  const [who, setWho] = useState('p1')
  const p = players.find((x) => x.id === who)
  const [marking, setMarking] = useState(false)
  const all = LISTS.flatMap((t) => t.words)
  // Marking a known word again makes it new, so it comes up as normal.
  const mark = (ids, known) => updatePlayer(who, (x) => { const words = { ...x.words }; ids.forEach((id) => { if (known) words[id] = { ...KNOWN, seen: words[id]?.seen ?? 0 }; else delete words[id] }); return { words } })
  const count = (s) => all.filter((w) => stateOf(p.words[w.id]) === s).length
  return (
    <>
      <div className="p-who">{players.map((x) => <button key={x.id} className={x.id === who ? 'on' : ''} aria-pressed={x.id === who} onClick={() => setWho(x.id)}>{x.name}</button>)}
        <div className="p-key">{['known', 'shaky', 'new'].map((s) => <span key={s} className={`chip ${s}`}>{LABEL[s]} {count(s)}</span>)}</div>
      </div>
      <div className="p-line"><span>Tap a word to</span>
        <div className="p-who">{[[false, 'hear it'], [true, 'mark it as known']].map(([v, t]) => <button key={t} className={marking === v ? 'on' : ''} aria-pressed={marking === v} onClick={() => setMarking(v)}>{t}</button>)}</div></div>
      <p className="p-note">{marking ? 'Known words come up much less often. Tap a known word to make it new again. If one is missed in a game, it goes back to shaky by itself.' : 'Known means right first time in two rounds in a row, or marked by you. Shaky words come up more often.'}</p>
      {LISTS.map(({ id, title, words }) => (
        <section key={id}><h2 lang="es">{title}{marking && words.some((w) => stateOf(p.words[w.id]) !== 'known') && <button className="p-btn" lang="en" onClick={() => mark(words.map((w) => w.id), true)}>Mark all as known</button>}</h2>
          <div className="chips" lang="es">{words.map((w) => { const s = stateOf(p.words[w.id]); return <button key={w.id} className={`chip ${s}`} onClick={() => (marking ? mark([w.id], s !== 'known') : say(w.audio))} aria-label={`${w.text}, ${LABEL[s]}`}>{w.text}</button> })}</div>
        </section>
      ))}
    </>
  )
}

function Settings() {
  const { players, goal, muted } = useStore()
  const [edit, setEdit] = useState(null)
  const [reward, setReward] = useState(goal.reward)
  const setGoal = (patch) => setState((s) => ({ ...s, goal: { ...s.goal, ...patch } }))
  const full = goal.stars >= goal.target
  return (
    <>
      <h2>Children</h2>
      {players.map((p) => (
        <div className="p-line" key={p.id}>
          <b>{p.name}</b><span>{{ explorer: 'Explorer', reader: 'Reader', pro: 'Pro' }[p.level]}, {purse(p)} stars to spend</span>
          {p.level === 'pro' && <label className="switch"><input type="checkbox" checked={p.timer} onChange={(e) => updatePlayer(p.id, () => ({ timer: e.target.checked }))} />Quick-answer timer</label>}
          <button className="p-btn" onClick={() => setEdit(p.id)}>Change</button>
        </div>
      ))}
      <p className="p-note">The timer only counts quick answers. Running out of time never costs anything.</p>
      <h2>Family goal</h2>
      <div className="p-line">
        <label>Reward <input value={reward} maxLength={16} onChange={(e) => setReward(e.target.value)} onBlur={() => { const r = reward.trim() || 'helado'; setReward(r); setGoal({ reward: r }) }} /></label>
        <span className="stepper">Stars needed <button onClick={() => setGoal({ target: Math.max(50, goal.target - 25) })} aria-label="Fewer">−</button><b>{goal.target}</b><button onClick={() => setGoal({ target: Math.min(1000, goal.target + 25) })} aria-label="More">+</button></span>
      </div>
      <div className="p-line"><span>{goal.stars} stars so far{full ? '. The goal is reached!' : ''}</span>
        {full && <button className="p-btn go" onClick={() => setGoal({ stars: goal.stars - goal.target })}>We had our {goal.reward}: start again</button>}</div>
      <h2>Sound</h2>
      <div className="p-line"><label className="switch"><input type="checkbox" checked={!muted} onChange={(e) => { setState((s) => ({ ...s, muted: !e.target.checked })); applyMute() }} />Voice and sounds on</label></div>
      {edit && <EditPlayer player={players.find((p) => p.id === edit)} onClose={() => setEdit(null)} />}
    </>
  )
}

function Backup() {
  const { players } = useStore()
  const file = useRef(null)
  const [note, setNote] = useState('')
  const [incoming, setIncoming] = useState(null)

  const save = async () => {
    const name = `playa-palabra-${new Date().toLocaleDateString('sv')}.json`
    const f = new File([JSON.stringify(getState(), null, 1)], name, { type: 'application/json' })
    try {
      if (navigator.maxTouchPoints > 1 && navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f] }); return setNote('Backup shared.') }
    } catch (e) { if (e.name === 'AbortError') return }
    const a = document.createElement('a')
    a.href = URL.createObjectURL(f); a.download = name; a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 5000)
    setNote(`Saved as ${name}.`)
  }
  const read = async (e) => {
    const f = e.target.files[0]
    e.target.value = ''
    if (!f) return
    let s = null
    try { s = clean(JSON.parse(await f.text())) } catch { /* not JSON */ }
    setIncoming(s)
    setNote(s ? '' : 'That file is not a Playa Palabra backup. Nothing was changed.')
  }
  return (
    <>
      <h2>Backup</h2>
      <p className="p-note">Progress is stored only on this device. Save a copy now and then, or use it to move to another iPad.</p>
      <div className="p-line"><button className="p-btn go" onClick={save}>Save a backup</button><button className="p-btn" onClick={() => file.current.click()}>Load a backup</button>
        <input ref={file} type="file" accept=".json,application/json" hidden onChange={read} /></div>
      {incoming && <div className="p-line warn"><span>Replace everything here with {incoming.players.map((p) => `${p.name} (${p.earned} stars)`).join(' and ')}?</span>
        <button className="p-btn go" onClick={() => { setState(() => incoming); applyMute(); setIncoming(null); setNote('Backup loaded.') }}>Replace</button><button className="p-btn" onClick={() => setIncoming(null)}>Cancel</button></div>}
      <p role="status" className="p-status">{note}</p>
      <h2>Reset</h2>
      {players.map((p) => <Sure key={p.id} label={`Reset ${p.name}'s word progress`} text="Stars and shop things are kept." onYes={() => { updatePlayer(p.id, () => ({ words: {}, last: [] })); setNote(`${p.name}'s words are all new again.`) }} />)}
      <Sure label="Reset everything" text="Names, words, stars and shop things for both children. This cannot be undone." onYes={() => { resetAll(); applyMute(); setNote('Everything has been reset.') }} />
    </>
  )
}

function Sure({ label, text, onYes }) {
  const [ask, setAsk] = useState(false)
  return (
    <div className={`p-line ${ask ? 'warn' : ''}`}>
      {ask ? <><span>{text}</span><button className="p-btn danger" onClick={() => { setAsk(false); onYes() }}>Yes, reset</button><button className="p-btn" onClick={() => setAsk(false)}>Cancel</button></>
        : <button className="p-btn" onClick={() => setAsk(true)}>{label}</button>}
    </div>
  )
}

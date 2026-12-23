// El chiringuito: make a menu, then serve four customers and take their money.
import { useEffect, useRef, useState } from 'react'
import { BeachBackdrop } from '../art/Scenery.jsx'
import Buddy, { BUDDIES, SHOP } from '../art/Buddy.jsx'
import { Awning, Board, Dish, Flowers, Hangings, Money, Prize } from '../art/Cafe.jsx'
import { Icon } from '../art/Bits.jsx'
import { DISH, DISHES, digits, GIFTS, lineText, moneyText, orderAudio, orderText, PER_GIFT, sonText } from '../data/cafe.js'
import { asItComes, checkTray, CUSTOMERS, giftsAt, makeOrder, MENU_MAX, MENU_MIN, MONEY, owned, payment, PRICE_MAX, PRICE_MIN, priceOf, priceStep, totalOf } from '../lib/cafe.js'
import { recordFirstTry, shuffle, starsFor } from '../lib/learning.js'
import { finishPhrase } from '../lib/useRound.js'
import { addStars, getState, recordWords, updatePlayer, useStore } from '../lib/store.js'
import { fx, hush, preload, say } from '../lib/sound.js'
import { burst, party } from '../lib/confetti.js'
import { Finish, Progress, Purse } from './Frame.jsx'

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const playerNow = (id) => getState().players.find((p) => p.id === id)

export default function Cafe({ playerId, onExit }) {
  const [round, setRound] = useState(0) // odd: open and serving
  const player = useStore().players.find((p) => p.id === playerId)
  const { cafe } = player
  return (
    <main className={`screen cafe awn-${cafe.awning}`}>
      <BeachBackdrop />
      <Hangings deco={cafe.deco} />
      <Awning kind={cafe.awning} />
      <button className="round-btn go-home" onClick={onExit} aria-label="Leave the café"><Icon name="home" /></button>
      <Purse player={player} className="game-purse" />
      {round % 2 === 0
        ? <MenuMaker key={round} player={player} onOpen={() => setRound(round + 1)} />
        : <Serve key={round} player={player} onAgain={() => setRound(round + 1)} onExit={onExit} />}
    </main>
  )
}

const TABS = [['dish', 'Platos'], ['awning', 'Toldo'], ['deco', 'Adornos'], ['apron', 'Delantal']]
const TAB_PIC = { dish: 'dish:hamburguesa', awning: 'awning:azul', deco: 'deco:flores', apron: 'apron:rojo' }

function MenuMaker({ player, onOpen }) {
  const { cafe, level } = player
  const text = level !== 'explorer'
  const have = owned(cafe)
  const [tab, setTab] = useState('dish')
  const [name, setName] = useState(cafe.name)
  const set = (patch) => updatePlayer(player.id, (p) => ({ cafe: { ...p.cafe, ...patch } }))
  useEffect(() => { const t = setTimeout(() => say('cafe-menu'), 350); return () => { clearTimeout(t); hush() } }, [])

  const toggle = (id) => {
    const on = cafe.menu.some((m) => m.id === id)
    if (on ? cafe.menu.length <= MENU_MIN : cafe.menu.length >= MENU_MAX) return fx.wrong()
    fx.pop()
    set({ menu: on ? cafe.menu.filter((m) => m.id !== id) : [...cafe.menu, { id, price: 200 }] })
    if (!on) say(`dish-${id}`)
  }
  const step = priceStep(level)
  const price = (m, by) => {
    const next = Math.min(PRICE_MAX, Math.max(PRICE_MIN, priceOf(m, level) + by))
    set({ menu: cafe.menu.map((x) => (x.id === m.id ? { ...x, price: next } : x)) })
    say(`money-${next}`)
  }
  const wares = {
    dish: DISHES.map((d) => ({ id: d.id, label: d.one, has: have.dishes.includes(d.id), on: cafe.menu.some((m) => m.id === d.id), tap: () => toggle(d.id) })),
    awning: ['rojo', 'azul', 'verde', 'morado', 'arcoiris'].map((id) => ({ id, label: `toldo ${id}`, has: have.awnings.includes(id), on: cafe.awning === id, tap: () => { fx.pop(); set({ awning: id }) } })),
    deco: ['luces', 'flores', 'banderines', 'tabla'].map((id) => ({ id, label: id, has: have.decos.includes(id), on: cafe.deco.includes(id), tap: () => { fx.pop(); set({ deco: cafe.deco.includes(id) ? cafe.deco.filter((d) => d !== id) : [...cafe.deco, id] }) } })),
    apron: ['rojo', 'azul', 'amarillo'].map((id) => ({ id, label: `delantal ${id}`, has: have.aprons.includes(id), on: cafe.apron === id, tap: () => { fx.pop(); set({ apron: cafe.apron === id ? null : id }) } })),
  }[tab]
  const more = giftsAt(cafe.served).length < GIFTS.length
  const open = async () => { fx.pop(); set({ name: name.trim() }); onOpen() }

  return (
    <div className="maker">
      <section className="chalk">
        <input lang="es" value={name} maxLength={18} placeholder="El chiringuito" aria-label="Name of the café" autoComplete="off" autoCorrect="off" spellCheck="false" enterKeyHint="done"
          onChange={(e) => setName(e.target.value)} onBlur={() => set({ name: name.trim() })} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} />
        <ul>
          {cafe.menu.map((m) => (
            <li key={m.id}><Dish id={m.id} />{text ? <span lang="es">{DISH[m.id].one}</span> : <span />}
              <button onClick={() => price(m, -step)} disabled={priceOf(m, level) <= PRICE_MIN} aria-label={`${DISH[m.id].one}: cheaper`}>−</button><b>{digits(priceOf(m, level))}</b>
              <button onClick={() => price(m, step)} disabled={priceOf(m, level) >= PRICE_MAX} aria-label={`${DISH[m.id].one}: dearer`}>+</button></li>
          ))}
        </ul>
      </section>
      <section className="pantry">
        <nav>{TABS.map(([id, t]) => <button key={id} className={tab === id ? 'on' : ''} aria-pressed={tab === id} aria-label={t} onClick={() => { fx.pop(); setTab(id) }}><Prize gift={TAB_PIC[id]} />{text && <span lang="es">{t}</span>}</button>)}</nav>
        <div className="wares">
          {wares.map((w) => <button key={w.id} disabled={!w.has} className={w.on ? 'on' : ''} aria-pressed={w.on} aria-label={w.has ? w.label : 'Not won yet'} onClick={w.tap}><Prize gift={w.has ? `${tab}:${w.id}` : null} />{w.on && <i><Icon name="check" /></i>}</button>)}
        </div>
        <div className="maker-foot">
          <Buddy kind={player.buddy} wear={player.wear} apron={cafe.apron} />
          {more && <div className="next-gift" aria-label={`${PER_GIFT - (cafe.served % PER_GIFT)} more customers to win something new`}><Prize />{Array.from({ length: PER_GIFT }, (_, i) => <i key={i} className={i < cafe.served % PER_GIFT ? 'on' : ''} />)}</div>}
          <button className="big-btn green" onClick={open} aria-label="Open the café">{text ? <span lang="es">¡Abrir!</span> : <Icon name="check" />}</button>
        </div>
      </section>
    </div>
  )
}

const TRAY_MAX = 8, COINS_MAX = 14
let serial = 0

function newCustomer(player, i, again, last) {
  const p = playerNow(player.id)
  const order = makeOrder({ level: p.level, menu: p.cafe.menu, words: p.words, i, again, before: last?.order })
  const total = totalOf(order, p.cafe.menu, p.level)
  const kinds = Object.keys(BUDDIES).filter((k) => k !== p.buddy && k !== last?.kind)
  const extra = Math.random() < 0.7 ? shuffle(SHOP)[0] : null
  return { order, total, ...payment(total, p.level), kind: shuffle(kinds)[0], wear: extra ? { [extra.slot]: extra.id } : {} }
}

function Serve({ player, onAgain, onExit }) {
  const { cafe, level } = player
  const text = level !== 'explorer', pro = level === 'pro'
  const [i, setI] = useState(0)
  const [who, setWho] = useState(() => newCustomer(player, 0, []))
  const [step, setStep] = useState('order') // order | pay
  const [phase, setPhase] = useState('ask') // ask | right | done
  const [tray, setTray] = useState([])
  const [coins, setCoins] = useState([])
  const [bad, setBad] = useState(null) // which tray items are wrong
  const [editing, setEditing] = useState(null)
  const [misses, setMisses] = useState(0)
  const [results, setResults] = useState([])
  const [talking, setTalking] = useState(false)
  const [startServed] = useState(cafe.served)
  const alive = useRef(true), busy = useRef(false), seen = useRef(new Set()), again = useRef([])
  const paid = coins.reduce((s, c) => s + c.v, 0)

  const speak = async (...ids) => {
    setTalking(true)
    const finished = await say(...ids)
    if (finished && alive.current) setTalking(false)
    return finished && alive.current
  }
  const ask = () => (step === 'order' ? orderAudio(who.order) : pro ? [`son-${who.total}`, `toma-${who.note}`, 'cafe-vuelta'] : ['cafe-cuenta', `son-${who.total}`])

  useEffect(() => {
    alive.current = true
    preload(['cafe-no', 'cafe-gracias', 'cafe-adios', 'cafe-cuentaotra'])
    return () => { alive.current = false; hush() }
  }, [])
  useEffect(() => {
    busy.current = true // nothing to serve until the customer has started talking
    const ids = [...(i === 0 && step === 'order' ? ['cafe-abierto'] : []), ...ask()]
    preload(ids)
    if (step === 'order') preload(pro ? [`son-${who.total}`, `toma-${who.note}`, 'cafe-vuelta'] : ['cafe-cuenta', `son-${who.total}`])
    const t = setTimeout(() => { busy.current = false; speak(...ids) }, step === 'order' ? 700 : 300)
    return () => clearTimeout(t)
  }, [i, step])

  const free = () => phase === 'ask' && !busy.current
  const add = (id) => {
    if (!free() || bad) return
    if (tray.length >= TRAY_MAX) return fx.wrong()
    fx.pop()
    setTray([...tray, { key: ++serial, id, x: asItComes(id) }])
    if (!talking) say(`num-${tray.filter((t) => t.id === id).length + 1}`)
  }
  const tapTray = (t) => {
    if (!free() || bad) return
    fx.pop()
    if (pro && DISH[t.id].extras) return setEditing(t.key)
    setTray(tray.filter((x) => x !== t))
  }
  const pay = (v) => {
    if (!free()) return
    if (coins.length >= COINS_MAX || paid + v > 2000) return fx.wrong()
    fx.pop()
    setCoins([...coins, { key: ++serial, v }])
    if (!talking) say(`money-${paid + v}`)
  }
  const takeBack = (c) => { if (free()) { fx.pop(); setCoins(coins.filter((x) => x !== c)) } }

  const learn = (wrong) => {
    const credits = [...new Set(who.order.map((l) => l.id))].filter((id) => !seen.current.has(id)).map((id) => [`d-${id}`, !wrong.includes(id)])
    credits.forEach(([w]) => seen.current.add(w.slice(2)))
    recordWords(player.id, credits, recordFirstTry)
  }

  const done = async (e) => {
    if (!free() || bad) return
    setEditing(null)
    const paying = step === 'pay'
    if (paying ? !coins.length : !tray.length) return speak(...ask())
    const check = paying ? { ok: paid === who.due } : checkTray(who.order, tray)
    if (!paying && misses === 0) { learn(check.wrong); again.current = check.wrong }
    if (!check.ok) {
      setMisses(misses + 1)
      fx.wrong()
      setBad(paying ? [] : check.good.map((g) => !g))
      const heard = await speak(paying ? 'cafe-cuentaotra' : 'cafe-no')
      if (!alive.current) return
      if (!paying) setTray((t) => t.filter((_, n) => check.good[n])) // what was right stays on the tray
      setBad(null)
      if (heard) speak(...ask())
      return
    }
    busy.current = true
    const stars = starsFor(misses), b = e.currentTarget.getBoundingClientRect()
    addStars(player.id, stars)
    setResults((r) => [...r, stars])
    setPhase('right')
    fx.right()
    burst((b.left + b.width / 2) / innerWidth, b.top / innerHeight)
    if (paying) updatePlayer(player.id, (p) => ({ cafe: { ...p.cafe, served: p.cafe.served + 1 } }))
    await wait(350)
    await speak(paying ? 'cafe-adios' : 'cafe-gracias')
    await wait(300)
    if (!alive.current) return
    setMisses(0)
    if (!paying) { setStep('pay'); setPhase('ask'); return }
    if (i + 1 < CUSTOMERS) {
      setWho(newCustomer(player, i + 1, again.current, who))
      setTray([]); setCoins([]); setStep('order'); setPhase('ask'); setI(i + 1)
      return
    }
    setPhase('done')
    fx.fanfare()
    party()
    const won = results.reduce((a, x) => a + x, 0) + stars
    await wait(900)
    if (alive.current) speak(finishPhrase(getState().goal.stars - won), ...(giftsAt(startServed + CUSTOMERS).length > giftsAt(startServed).length ? ['cafe-nuevo'] : []))
  }

  const hint = misses >= 2 && phase === 'ask'
  const left = who.due - paid
  const nextCoin = hint && step === 'pay' ? [...MONEY[level]].reverse().find((v) => v <= left) : null
  const mood = phase !== 'ask' ? 'happy' : bad ? 'oops' : 'idle'
  const gift = giftsAt(cafe.served).slice(giftsAt(startServed).length)[0]
  const edited = tray.find((t) => t.key === editing)
  const queue = Array(CUSTOMERS * 2).fill(0)

  return (
    <>
      <Progress queue={queue} results={results} at={Math.min(i * 2 + (step === 'pay' ? 1 : 0), queue.length - 1)} />
      <div className="serve">
        <section className="bar">
          <div className={`bubble ${talking ? 'talking' : ''}`}>
            <button className="replay" onClick={() => free() && !bad && speak(...ask())} aria-label="Hear it again"><Icon name="speaker" /></button>
            {hint && step === 'order'
              ? <div className="order-pics">{who.order.map((l) => <span key={l.id}><b>{l.n}</b><Dish id={l.id} x={{ ...asItComes(l.id), ...(l.c?.less && { [l.c.less]: 0 }), ...(l.c?.more && { [l.c.more]: 2 }) }} /></span>)}</div>
              : text && step === 'order' && <p lang="es" className={orderText(who.order).length > 75 ? 'small' : ''}>{orderText(who.order)}</p>}
            {step === 'pay' && (pro
              ? <><p lang="es">{sonText(who.total)}.<br />Toma, {moneyText(who.note)}.<br /><b>¿Cuánto es la vuelta?</b></p><span className="note-due"><Money v={who.note} />{hint && <b className="due">{digits(who.due)}</b>}</span></>
              : text && <p lang="es">La cuenta, por favor.<br /><b>{sonText(who.total)}.</b></p>)}
            {hint && step === 'pay' && !pro && <b className="due">{digits(who.due)}</b>}
          </div>
          <div className="people">
            <Buddy key={i} className="guest" kind={who.kind} wear={who.wear} mood={mood} />
            <Buddy className="waiter" kind={player.buddy} wear={player.wear} apron={cafe.apron} mood={phase === 'ask' ? 'idle' : 'happy'} />
          </div>
          <div className="counter">
            {cafe.deco.includes('flores') && <Flowers className="c-flowers" />}
            {cafe.deco.includes('tabla') && <Board className="c-board" />}
            {cafe.name && <span className="c-name">{cafe.name}</span>}
            <div className="serving">
              {step === 'order'
                ? tray.map((t, n) => <button key={t.key} className={bad?.[n] ? 'wrong' : ''} aria-label={`${DISH[t.id].one} on the tray`} onClick={() => tapTray(t)}><Dish id={t.id} x={t.x} />{pro && DISH[t.id].extras && <i><Icon name="pencil" /></i>}</button>)
                : coins.map((c) => <button key={c.key} className={bad ? 'wrong' : ''} aria-label={`${digits(c.v)} counted`} onClick={() => takeBack(c)}><Money v={c.v} /></button>)}
            </div>
          </div>
        </section>
        <section className="till">
          {step === 'order'
            ? <div className="dishes">{cafe.menu.map((m) => <button key={m.id} data-dish={m.id} className={hint && who.order.some((l) => l.id === m.id && tray.filter((t) => t.id === l.id).length < l.n) ? 'hint' : ''} aria-label={DISH[m.id].one} onClick={() => add(m.id)}><Dish id={m.id} /><b>{digits(priceOf(m, level))}</b></button>)}</div>
            : <><div className="screen-till" aria-label="Counted so far">{digits(paid)}</div>
              <div className="dishes cash">{MONEY[level].map((v) => <button key={v} data-money={v} className={nextCoin === v ? 'hint' : ''} aria-label={digits(v)} onClick={() => pay(v)}><Money v={v} /></button>)}</div></>}
          <button className="big-btn green ready" onClick={done} aria-label="Ready">{text ? <span lang="es">¡Listo!</span> : <Icon name="check" />}</button>
        </section>
      </div>
      {edited && <Extras item={edited} onClose={() => setEditing(null)} onChange={(x) => { fx.pop(); setTray(tray.map((t) => (t === edited ? { ...t, x } : t))) }} onRemove={() => { fx.pop(); setTray(tray.filter((t) => t !== edited)); setEditing(null) }} />}
      {phase === 'done' && <Finish buddies={[player]} won={results.reduce((a, b) => a + b, 0)} onAgain={onAgain} onExit={onExit} gift={gift && <Prize gift={gift} />} />}
    </>
  )
}

// Pro: take something out, or put in extra.
function Extras({ item, onChange, onClose, onRemove }) {
  return (
    <div className="extras-back" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="extras" role="dialog" aria-label={lineText({ id: item.id, n: 1 })}>
        <Dish id={item.id} x={item.x} />
        <div className="extras-rows" lang="es">
          {DISH[item.id].extras.map((e) => (
            <div key={e} role="group" aria-label={e}>
              {[`sin ${e}`, `con ${e}`, `${e === 'lechuga' ? 'mucha' : 'mucho'} ${e}`].map((t, n) => <button key={n} className={item.x[e] === n ? 'on' : ''} aria-pressed={item.x[e] === n} onClick={() => onChange({ ...item.x, [e]: n })}>{t}</button>)}
            </div>
          ))}
          <div className="extras-end"><button className="big-btn" onClick={onRemove}>Quitar</button><button className="big-btn green" onClick={onClose}><Icon name="check" />Vale</button></div>
        </div>
      </div>
    </div>
  )
}

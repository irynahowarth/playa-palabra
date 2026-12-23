// What surrounds every game: backdrop, top bar, the talking buddy, the finish.
import Buddy from '../art/Buddy.jsx'
import { Icon, IceCream, Star } from '../art/Bits.jsx'
import { purse, useStore } from '../lib/store.js'
import { FAST_MS } from '../lib/useRound.js'

export function Goal({ from }) {
  const { goal } = useStore()
  return (
    <div className="goal">
      <IceCream value={goal.stars} goal={goal.target} from={from} />
      <div className="goal-count"><Star />{Math.min(goal.stars, goal.target)}<small>/ {goal.target}</small></div>
      <div className="goal-name" lang="es">{goal.reward}</div>
    </div>
  )
}

export const Purse = ({ player, className = '' }) => <div className={`purse ${className}`} key={player.earned}><Star />{purse(player)}</div>

export function Progress({ queue, results, at }) {
  return (
    <ol className="progress" aria-label={`Question ${at + 1} of ${queue.length}`}>
      {queue.map((_, i) => (
        <li key={i} className={i < results.length ? 'got' : i === at ? 'now' : ''}>
          {i < results.length ? <>{results[i] > 0 && <Star />}{results[i] === 2 && <Star />}</> : null}
        </li>
      ))}
    </ol>
  )
}

export function Finish({ buddies, won, onAgain, onExit, fast, gift }) {
  const { goal } = useStore()
  return (
    <div className="finish" role="dialog" aria-label="Round finished">
      <div className="finish-card">
        <div className={`finish-buddies n${buddies.length}`}>{buddies.map((p) => <Buddy key={p.id} kind={p.buddy} wear={p.wear} mood="happy" />)}</div>
        <div className="finish-mid">
          <div className="finish-stars"><Star />+{won}</div>
          {gift && <div className="finish-gift" aria-label="Something new for the café">{gift}</div>}
          {fast > 0 && <div className="finish-fast" aria-label={`${fast} quick answers`}><Icon name="bolt" />{fast}</div>}
          <div className="finish-btns">
            <button className="big-btn green" onClick={onAgain} aria-label="Play again"><Icon name="again" /></button>
            <button className="big-btn" onClick={onExit} aria-label="Leave"><Icon name="home" /></button>
          </div>
        </div>
        <Goal from={goal.stars - won} />
      </div>
    </div>
  )
}

export default function Frame({ r, backdrop, text, onExit, children, className = '' }) {
  const p = r.player
  const mood = r.phase !== 'ask' ? 'happy' : r.wrong ? 'oops' : 'idle'
  return (
    <main className={`screen game ${className}`}>
      {backdrop}
      <button className="round-btn go-home" onClick={onExit} aria-label="Leave the game"><Icon name="home" /></button>
      <Progress queue={r.queue} results={r.results} at={r.at} />
      <Purse player={p} className="game-purse" />
      <div className={`stage ${r.phase}`}>
        <section className="talker">
          <div className={`bubble ${r.talking ? 'talking' : ''}`}>
            <button className="replay" onClick={r.repeat} aria-label="Hear it again"><Icon name="speaker" /></button>
            {text && <p lang="es">{text}</p>}
            {p.level === 'pro' && p.timer && r.phase === 'ask' && (
              <div className="timer" key={`${r.round}-${r.at}`} aria-hidden="true"><Icon name="bolt" /><i style={{ animationDuration: `${FAST_MS}ms` }} /></div>
            )}
          </div>
          <Buddy kind={p.buddy} wear={p.wear} mood={mood} />
        </section>
        <section className="figure">{children}</section>
      </div>
      {r.phase === 'done' && <Finish buddies={[p]} won={r.results.reduce((a, b) => a + b, 0)} fast={p.level === 'pro' && p.timer ? r.fast : 0} onAgain={r.restart} onExit={onExit} />}
    </main>
  )
}

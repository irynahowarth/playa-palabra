// Spoken phrases (bundled mp3 files) and small synthesised sound effects.
import { PHRASE_TEXT } from '../data/phrases.js'
import { getState } from './store.js'

let ctx, out
const buffers = new Map()
let current = null
let turn = 0

function audio() {
  if (!ctx) {
    const AC = window.AudioContext ?? window.webkitAudioContext
    if (!AC) return null
    // Play even when the iPad is in silent mode.
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback' } catch { /* older iPadOS */ }
    ctx = new AC()
    out = ctx.createGain()
    out.connect(ctx.destination)
    applyMute()
  }
  return ctx
}

// Browsers only allow sound after a touch. Also covers iPadOS pausing audio
// when the app goes to the background.
export function unlock() {
  const c = audio()
  if (c && c.state !== 'running') c.resume().catch(() => {})
}
window.addEventListener('pointerdown', unlock, true)
window.addEventListener('pointerup', unlock, true)

export function applyMute() {
  if (out) out.gain.value = getState().muted ? 0 : 1
  if (getState().muted) window.speechSynthesis?.cancel()
}

// The offline copy holds all the audio in one file (see vite.config.js).
let pack
function openPack() {
  pack ??= fetch(`${import.meta.env.BASE_URL}audio.pack`)
    .then((r) => { if (!r.ok) throw new Error('no audio pack'); return r.arrayBuffer() })
    .then((buf) => {
      const size = new DataView(buf).getUint32(0, true)
      return { buf, start: 4 + size, index: JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, size))) }
    })
  pack.catch(() => { pack = null })
  return pack
}
async function fromPack(id) {
  const { buf, start, index } = await openPack()
  if (!index[id]) throw new Error(`no audio: ${id}`)
  const [at, length] = index[id]
  return buf.slice(start + at, start + at + length)
}
async function single(id) {
  const r = await fetch(`${import.meta.env.BASE_URL}audio/${id}.mp3`)
  if (!r.ok) throw new Error(`no audio: ${id}`)
  return r.arrayBuffer()
}
// Until the offline copy is saved, phrases are fetched one at a time.
const bytes = (id) => (navigator.serviceWorker?.controller ? fromPack(id).catch(() => single(id)) : single(id).catch(() => fromPack(id)))

function load(id) {
  if (!buffers.has(id)) {
    const p = bytes(id)
      .then((b) => new Promise((ok, no) => audio().decodeAudioData(b, ok, no)?.catch?.(() => {})))
    p.catch(() => buffers.delete(id))
    buffers.set(id, p)
  }
  return buffers.get(id)
}
export const preload = (ids) => { if (audio()) ids.forEach((id) => load(id).catch(() => {})) }

export function hush() {
  turn++
  try { current?.stop() } catch { /* already finished */ }
  current = null
  window.speechSynthesis?.cancel()
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

function browserVoice(text) {
  const s = window.speechSynthesis
  if (!s || getState().muted) return wait(900)
  return new Promise((done) => {
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'es-ES'
    u.rate = 0.85
    const v = s.getVoices().find((v) => v.lang.replace('_', '-') === 'es-ES')
    if (v) u.voice = v
    u.onend = u.onerror = done
    s.speak(u)
    setTimeout(done, 5000)
  })
}

// Says the phrases one after another. Resolves true when finished, false if
// something else interrupted it.
export async function say(...ids) {
  hush()
  const mine = turn
  for (const id of ids) {
    try {
      if (!audio()) throw new Error('no web audio')
      const buf = await load(id)
      if (mine !== turn) return false
      await new Promise((done) => {
        const src = ctx.createBufferSource()
        src.buffer = buf
        src.connect(out)
        src.onended = done
        src.start()
        current = src
        // If sound is blocked the clock stands still, so never wait for ever.
        setTimeout(done, buf.duration * 1000 + 400)
      })
    } catch {
      if (mine !== turn) return false
      await browserVoice(PHRASE_TEXT[id])
    }
    if (mine !== turn) return false
    await wait(90)
    if (mine !== turn) return false
  }
  return true
}

function note(freq, at, len, { type = 'sine', vol = 0.16, to } = {}) {
  const c = audio()
  if (!c || c.state !== 'running') return
  const t = c.currentTime + at
  const o = c.createOscillator(), g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + len)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, t + len)
  o.connect(g).connect(out)
  o.start(t)
  o.stop(t + len + 0.05)
}
export const fx = {
  pop: () => note(420, 0, 0.12, { to: 700, vol: 0.12 }),
  right: () => [523, 659, 784].forEach((f, i) => note(f, i * 0.09, 0.5, { type: 'triangle' })),
  wrong: () => note(300, 0, 0.28, { to: 210, vol: 0.12 }),
  fanfare: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => note(f, i * 0.13, 0.6, { type: 'triangle' })),
}

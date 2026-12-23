// Makes one mp3 per phrase with Piper (offline text-to-speech).
//   npm run audio            only phrases that are new or have changed
//   npm run audio -- --all   everything
// Needs ffmpeg and Piper. Set PIPER_PYTHON and PIPER_MODEL if they are not in
// tools/ (see README).
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, mkdtempSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { allPhrases } from '../src/data/phrases.js'

const PY = process.env.PIPER_PYTHON ?? 'tools/piper/bin/python'
const MODEL = process.env.PIPER_MODEL ?? 'tools/voices/es_ES-sharvard-medium.onnx'
const SPEAKER = process.env.PIPER_SPEAKER ?? '1'
const OUT = process.env.AUDIO_OUT ?? 'public/audio'
const INDEX = join(OUT, 'index.json')

mkdirSync(OUT, { recursive: true })
const old = existsSync(INDEX) ? JSON.parse(readFileSync(INDEX, 'utf8')) : {}
const phrases = allPhrases()
const todo = phrases.filter(
  (p) => process.argv.includes('--all') || old[p.id] !== p.text || !existsSync(join(OUT, `${p.id}.mp3`)),
)

const tmp = mkdtempSync(join(tmpdir(), 'playa-audio-'))
if (todo.length) {
  const jobs = join(tmp, 'jobs.json')
  writeFileSync(jobs, JSON.stringify(todo))
  execFileSync(PY, ['scripts/piper_batch.py', MODEL, SPEAKER, jobs, tmp], { stdio: 'inherit' })
  for (const p of todo) {
    const trim = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04'
    execFileSync('ffmpeg', [
      '-y', '-loglevel', 'error', '-i', join(tmp, `${p.id}.wav`),
      '-af', `${trim},areverse,${trim.replace('0.04', '0.12')},areverse,loudnorm=I=-16:TP=-1.5,aresample=24000`,
      '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '56k', join(OUT, `${p.id}.mp3`),
    ])
  }
}
rmSync(tmp, { recursive: true })

// Drop our own files for phrases that no longer exist.
const ids = new Set(phrases.map((p) => p.id))
for (const f of readdirSync(OUT)) if (f.endsWith('.mp3') && !ids.has(f.slice(0, -4))) rmSync(join(OUT, f))
writeFileSync(INDEX, JSON.stringify(Object.fromEntries(phrases.map((p) => [p.id, p.text])), null, 1))
console.log(`${todo.length} made, ${phrases.length} in total`)

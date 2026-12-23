import confetti from 'canvas-confetti'
const base = { disableForReducedMotion: true, colors: ['#ffc928', '#f0503c', '#2f7fd0', '#56b947', '#ff8fb0', '#a97bea'], scalar: 1.4 }
export const burst = (x, y) => confetti({ ...base, particleCount: 46, spread: 80, startVelocity: 32, origin: { x, y } })
export function party() {
  confetti({ ...base, particleCount: 90, angle: 60, spread: 70, startVelocity: 55, origin: { x: 0, y: 0.8 } })
  confetti({ ...base, particleCount: 90, angle: 120, spread: 70, startVelocity: 55, origin: { x: 1, y: 0.8 } })
}

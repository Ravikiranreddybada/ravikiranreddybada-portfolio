import { random } from './random.js'

export const params = {
  noise: 0, // percent
  dot: 7, // size in pixels
}

// Every dot has a home.
// Noise moves the dot away from it.
export function place(home, i, p) {
  const far = (p.noise / 100) ** 2 * 420
  const turn = random(i) * Math.PI * 2
  const reach = random(i + 0.5) * far
  return {
    x: home.x + Math.cos(turn) * reach,
    y: home.y + Math.sin(turn) * reach,
  }
}

// The same input always gives the same number from 0 to 1.
export function random(i) {
  const x = Math.sin(i * 127.1 + 11.7) * 43758.5453
  return x - Math.floor(x)
}

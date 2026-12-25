import { random } from './random.js'

export const params = {
  service: 95, // percent
  lead: 5, // days to deliver
  late: 1, // days it can be late
}

const Z = {
  80: 0.84, 90: 1.28,
  95: 1.64, 99: 2.33,
}
const MEAN = 20 // units sold per day
const SPREAD = 18
const LOT = 180 // units per order

export function plan(p) {
  // Both sales and delivery time can change.
  const risk = Math.sqrt(
    p.lead * SPREAD ** 2 + (MEAN * p.late) ** 2)
  const safety = Z[p.service] * risk
  const reorder = MEAN * p.lead + safety
  return { safety, reorder }
}

// Plays 120 days with this plan.
export function simulate(p) {
  const { reorder } = plan(p)
  const days = []
  let stock = reorder + LOT / 2
  let due = null
  for (let day = 0; day < 120; day++) {
    if (day === due) {
      stock += LOT
      due = null
    }
    stock -= sold(day)
    const empty = stock < 0
    stock = Math.max(0, stock)
    if (stock <= reorder) due ??= day + p.lead + delay(day, p.late)
    days.push({ stock, empty })
  }
  return days
}

// An order can arrive some days late.
function delay(day, late) {
  return Math.floor(random(day + 0.9) * (late + 1))
}

// Three random numbers make a bell shape.
function sold(day) {
  const middle = random(day + 0.1)
    + random(day + 0.4) + random(day + 0.7) - 1.5
  return Math.max(0, MEAN + middle * 2 * SPREAD)
}

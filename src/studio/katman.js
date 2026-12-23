import { ara } from './kanca.js'

// a: 0 ayrı duran katmanlar, 1 tek bir kart
export function katmanla(a, adet) {
  const topla = ara(a, .1, .72)
  const dogrul = ara(a, .3, .92)
  const sahne = {
    rotateX: 56 * (1 - dogrul),
    rotateZ: -34 * (1 - dogrul),
    scale: .74 + dogrul * .26,
  }
  const z = (i) => (i - (adet - 1) / 2) * 118 * (1 - topla)
  return { sahne, z, etiket: 1 - ara(a, .3, .6) }
}

import { ara } from './kanca.js'

// kaydirma: 0 mühürlü, 1 kart açık
export function zarfiAc(p) {
  const muhur = ara(p, .08, .20)
  const kapak = ara(p, .18, .32)
  const astar = ara(p, .32, .44)
  const kart = ara(p, .42, .72)
  const yakin = ara(p, .72, .92)
  return {
    muhur: { opacity: 1 - muhur, scale: 1 + muhur * .5 },
    kapak: { rotateX: kapak * 90 },
    astar: { rotateX: 90 - astar * 90 },
    kart: { y: -kart * 62 + yakin * 26, scale: .72 + yakin * .42 },
    onde: yakin > .02,
  }
}

// Bolsillos (centro aproximado en % de la mesa)
const POCKETS = {
  bl: { top: 99, left: 3 },
  br: { top: 99, left: 97 },
  tr: { top: 2, left: 97 },
  ml: { top: 50, left: 0 },
}

/** Ángulo en grados CSS: 0° = derecha, 90° = abajo */
function angleTo(from, to) {
  const dx = to.left - from.left
  const dy = to.top - from.top
  return (Math.atan2(dy, dx) * 180) / Math.PI
}

const SHOTS = [
  {
    numero: 2,
    pocket: 'bl',
    // Tiro directo diagonal hacia bolsillo inferior izquierdo
    start: { top: 47, left: 63 },
  },
  {
    numero: 1,
    pocket: 'br',
    // Esquina superior derecha: no cruza con la negra (centro-abajo)
    start: { top: 27, left: 68 },
  },
  {
    numero: 6,
    pocket: 'tr',
    start: { top: 34, left: 50 },
    aimAt: { top: 30, left: 78 },
  },
  {
    numero: 8,
    pocket: 'ml',
    start: { top: 62, left: 48 },
    aimAt: { top: 78, left: 38 },
  },
]

export const POOL_SHOTS = Object.fromEntries(
  SHOTS.map((shot) => {
    const aimTarget = shot.aimAt ?? POCKETS[shot.pocket]
    const cueAngle = angleTo(shot.start, aimTarget)
    return [
      shot.numero,
      {
        ...shot,
        cueAngle,
        aimTarget,
      },
    ]
  }),
)

export const CUE_MS = 1500
export const ROLL_MS = 2600

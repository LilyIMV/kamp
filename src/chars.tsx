import type { SVGProps } from 'react'

export interface Char {
  id: string
  n: string
  perk: string
  fx: Record<string, number>
}

/** De zes vrienden en hun eigenschap. */
export const CHARS: Char[] = [
  { id: 'rosanus', n: 'Rosanus', perk: 'Slim advies: alle vrienden +20%', fx: { all: 1.2 } },
  { id: 'lilianne', n: 'Lilianne', perk: 'Waardeert alles: een fout antwoord breekt je reeks niet', fx: { keep: 1 } },
  { id: 'hidster', n: 'Hidster', perk: 'Googelt stiekem: elke golf +25%', fx: { app: 1.25 } },
  { id: 'fakaka', n: 'Fakaka', perk: 'Adrenaline: klikken 2× zo sterk', fx: { click: 2 } },
  { id: 'tjallerino', n: 'Tjallerino', perk: 'Passenger princess: vrienden +30%, maar klikken 0,7×', fx: { all: 1.3, click: 0.7 } },
  { id: 'parne', n: 'Parne', perk: 'Go-getter: klikken +50% en side quests geven 2× zoveel', fx: { click: 1.5, quest: 2 } },
]

const BG: Record<string, string> = { rosanus: '#f6d9d0', lilianne: '#e8dcc8', hidster: '#d6e4ef', fakaka: '#dcd6ee', tjallerino: '#f4ecc8', parne: '#d9ead9' }
const SHIRT: Record<string, string> = { rosanus: '#7a3b6e', lilianne: '#2f6f8f', hidster: '#3b4a6b', fakaka: '#8a2f2f', tjallerino: '#2f8a6b', parne: '#4a4a4a' }
const CURLS: [number, number, number][] = [[30, 44, 6], [70, 44, 6], [33, 35, 7], [67, 35, 7], [41, 27, 8], [59, 27, 8], [50, 24, 8]]
const CURLS_FRONT: [number, number, number][] = [[39, 33, 6.5], [50, 31, 6.5], [61, 33, 6.5], [32, 42, 4], [68, 42, 4]]
const circles = (fill: string, pts: [number, number, number][]) => pts.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={fill} />)

/** Getekende gezichtjes van de vrienden (inline SVG). */
export function Avatar({ id, ...rest }: { id: string } & SVGProps<SVGSVGElement>) {
  const SK = '#f0c7a3', SD = '#d9a97f'
  let back: React.ReactNode = null, front: React.ReactNode = null, extra: React.ReactNode = null
  if (id === 'rosanus') {
    back = <path d="M28 52C24 22 38 14 50 14C62 14 76 22 72 52L75 82L25 82Z" fill="#c2431f" />
    front = <path d="M30 44C30 26 46 21 56 24C66 27 71 36 70 46C62 35 46 33 30 44Z" fill="#c2431f" />
  }
  if (id === 'lilianne') {
    back = <path d="M28 52C24 22 38 14 50 14C62 14 76 22 72 52L75 82L25 82Z" fill="#6b4226" />
    front = <path d="M30 47C27 17 73 17 70 47L70 38L30 38Z" fill="#6b4226" />
  }
  if (id === 'hidster') {
    front = <path d="M31 41C31 24 69 24 69 41C60 31 40 31 31 41Z" fill="#8a6a52" opacity=".35" />
    extra = (
      <>
        <g fill="rgba(255,255,255,.35)" stroke="#222" strokeWidth="2"><circle cx="41" cy="50" r="6.5" /><circle cx="59" cy="50" r="6.5" /></g>
        <path d="M47.5 50H52.5" stroke="#222" strokeWidth="2" />
        <path d="M34.5 49L31 47M65.5 49L69 47" stroke="#222" strokeWidth="2" />
      </>
    )
  }
  if (id === 'fakaka') front = <path d="M30 44C27 17 73 17 70 44C66 35 56 29 49 30C41 30 34 35 30 44Z" fill="#15151a" />
  if (id === 'tjallerino') { back = circles('#e3c05a', CURLS); front = circles('#e3c05a', CURLS_FRONT) }
  if (id === 'parne') { back = circles('#6a4527', CURLS); front = circles('#6a4527', CURLS_FRONT) }
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={id} {...rest}>
      <rect width="100" height="100" fill={BG[id]} />
      {back}
      <path d="M12 100C12 82 28 75 50 75C72 75 88 82 88 100Z" fill={SHIRT[id]} />
      <rect x="44" y="64" width="12" height="14" rx="4" fill={SD} />
      <circle cx="31" cy="52" r="3.5" fill={SD} /><circle cx="69" cy="52" r="3.5" fill={SD} />
      <ellipse cx="50" cy="50" rx="19" ry="22" fill={SK} />
      <circle cx="43" cy="50" r="2" fill="#222" /><circle cx="57" cy="50" r="2" fill="#222" />
      <path d="M44 61Q50 66 56 61" stroke="#8a4b3a" strokeWidth="2" fill="none" strokeLinecap="round" />
      {front}{extra}
    </svg>
  )
}

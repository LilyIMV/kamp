import { CREW, DEST_FX, MSGS, PHASES, UPS, type Msg } from './data'
import { CHARS } from './chars'
import { QUESTS } from './quests'

/** De opgeslagen spelstaat. */
export interface State {
  v3: number; v4: number; year: number; char: string; phase: number; done: boolean
  got: number; v: number; total: number; clicks: number; right: number; wrong: number
  streak: number; best: number; boost: number; time: number
  dest: string; destId: string
  own: Record<string, number>; ups: Record<string, number>; quests: Record<string, number>
  used: string[]; hist: number[]
}

export const fresh = (year = 1): State => ({
  v3: 1, v4: 1, year, char: '', phase: 1, done: false, got: 0, v: 0, total: 0, clicks: 0, right: 0, wrong: 0,
  streak: 0, best: 0, boost: 0, time: 0, dest: '', destId: '', own: {}, ups: {}, quests: {}, used: [], hist: [],
})

export const own = (s: State, id: string) => s.own[id] || 0
export const hour = (s: State) => 8 + (Math.floor(s.time / 6) % 16)
export const night = (s: State) => hour(s) >= 20
export const chOf = (s: State) => CHARS.find((c) => c.id === s.char) || { id: '', n: '', perk: '', fx: {} as Record<string, number> }
export const perk = (s: State, k: string) => chOf(s).fx[k] || 1
export const hasPerk = (s: State, k: string) => !!chOf(s).fx[k]
export const mult = (s: State, k: string) =>
  UPS.reduce((m, u) => {
    const x = (u as unknown as Record<string, number | undefined>)[k]
    return s.ups[u.id] && x ? m * x : m
  }, (DEST_FX[s.destId]?.[k] || 1) * perk(s, k))
export const yearX = (s: State) => 1 + 0.6 * (s.year - 1)

/** Motivatie per seconde van alle vrienden samen. */
export function rate(s: State) {
  let sum = 0
  for (const c of CREW) {
    if (c.sleeps && night(s)) continue
    let r = own(s, c.id) * c.r
    for (const u of UPS) if (s.ups[u.id] && u.g === c.id) r *= u.x || 1
    sum += r
  }
  return sum * mult(s, 'all') * yearX(s) * (s.boost > 0 ? 3 : 1)
}
export const clickPower = (s: State) =>
  mult(s, 'click') * yearX(s) * (s.boost > 0 ? 3 : 1) + rate(s) * UPS.reduce((p, u) => (s.ups[u.id] && u.pct ? p + u.pct : p), 0)
export const cost = (s: State, c: { id: string; c: number }) => Math.ceil(c.c * Math.pow(1.17, own(s, c.id)))

export function gain(s: State, n: number) {
  n = Math.max(0, n)
  s.v += n; s.total += n; s.got += n
  return n
}
export function tick(s: State, dt: number) {
  if (s.done || !s.char) return
  s.time += dt
  s.boost = Math.max(0, s.boost - dt)
  gain(s, rate(s) * dt)
}
export function buyCrew(s: State, c: { id: string; c: number; p: number }) {
  const p = cost(s, c)
  if (s.v < p || s.phase < c.p) return false
  s.v -= p; s.own[c.id] = own(s, c.id) + 1
  return true
}
export function buyUp(s: State, u: { id: string; c: number; p: number }) {
  if (s.ups[u.id] || s.v < u.c || s.phase < u.p) return false
  s.v -= u.c; s.ups[u.id] = 1
  return true
}
export const appReward = (s: State) => PHASES[s.phase - 1].need * 0.045 * (1 + Math.min(s.streak, 8) / 8) * mult(s, 'app')
export function reply(s: State, ok: boolean) {
  if (ok) { s.right++; s.streak++; s.best = Math.max(s.best, s.streak); return gain(s, appReward(s)) }
  s.wrong++
  if (!s.ups.waard && !hasPerk(s, 'keep')) s.streak = 0
  return 0
}

export type KeyedMsg = Msg & { key: string }
/** Jouw eigen appjes krijg je niet van jezelf. */
export const poolOf = (s: State): KeyedMsg[] =>
  MSGS[s.phase - 1].map((m, i) => ({ ...m, key: s.phase + '-' + i })).filter((m) => m.n !== chOf(s).n && !s.used.includes(m.key))
export const totalMsgs = (s: State) => MSGS[s.phase - 1].filter((m) => m.n !== chOf(s).n).length
export const questsDone = (s: State) => QUESTS[s.phase - 1].every((q) => s.quests[q.id])
/** Door naar de volgende fase: alle appjes beantwoord, alle quests af, en genoeg motivatie. */
export const ready = (s: State) => !s.done && !!s.char && poolOf(s).length === 0 && questsDone(s) && s.got >= PHASES[s.phase - 1].need
export function advance(s: State) {
  if (!ready(s)) return false
  if (s.phase === PHASES.length) { s.done = true; return true }
  s.phase++; s.got = 0
  return true
}

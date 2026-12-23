import { ACTS, CREW, DESTS, NOW, PHASES, UPS, type Crew, type Now, type Up } from './data'
import {
  advance, appReward, buyCrew, buyUp, chOf, clickPower, cost, fresh, gain, hasPerk, hour, night, own, perk, poolOf,
  rate, ready, reply, tick, totalMsgs, type KeyedMsg, type State,
} from './engine'
import { CHARS } from './chars'
import { QUESTS } from './quests'

export const KEY = 'kampopdemat:v1'
export type Tab = 'quests' | 'porren' | 'vrienden'
export type MView = 'loket' | 'kamp' | 'werk'
export type Opt = [string, boolean, string?]
export interface Btn { label: string; fn?: (b: Btn) => void; cls?: string; disabled?: boolean }
export interface Dlg { id: number; title: string; text: string; buttons: Btn[]; shake: number; meter?: number }
export type BtnSpec = [string, (((b: Btn) => void) | null)?, string?]
export type Item = (Crew & { k: 'crew' }) | (Up & { k: 'up' }) | (Now & { k: 'now' })
export interface Advice { t: string; b?: string; a?: string }

const shuffle = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((p) => p[1])
const nf = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 0 })
const d1 = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 })
export const fmt = (n: number) =>
  n >= 1e9 ? d1.format(n / 1e9) + ' mld' : n >= 1e6 ? d1.format(n / 1e6) + ' mln' : n >= 1e4 ? nf.format(Math.round(n)) : n < 10 && n % 1 ? d1.format(n) : nf.format(Math.floor(n))

const APP_UPS = ['pin', 'waard', 'auto']
const APP_NOW = ['google', 'fix', 'lean']

function load(): State {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (o && o.v3) {
      // oude opslag van vóór het vliegveld: fases schuiven één op
      if (!o.v4) {
        o.v4 = 1
        if (o.phase >= 4) o.phase++
        o.used = (o.used || []).map((k: string) => { const q = k.split('-'); return +q[0] >= 4 ? +q[0] + 1 + '-' + q[1] : k })
      }
      return Object.assign(fresh(), o)
    }
  } catch { /* geen opslag */ }
  return fresh()
}

/**
 * Alle spel-logica en bijbehorende UI-toestand. React leest dit via useSyncExternalStore
 * (zie useGame.ts); elke wijziging eindigt met emit().
 */
export class Game {
  S: State = load()
  cur: KeyedMsg | null = null
  last: { msg: KeyedMsg; opts: Opt[] } | null = null
  opts: Opt[] = []
  msgIn = 3
  busy = false
  quiet = false
  tab: Tab = 'quests'
  mview: MView = 'kamp'
  formFill = 0
  hint = false
  feedback: { t: string; ok: boolean } | null = null
  dlg: Dlg | null = null
  black = false
  picking = false
  toast: { n: string; t: string } | null = null
  stampKey = 0
  flipKey = 0
  pops: { id: number; x: number | null; text: string }[] = []
  airBusy = false

  private dlgSeq = 0
  private popSeq = 0
  private version = 0
  private listeners = new Set<() => void>()
  private toastT: ReturnType<typeof setTimeout> | undefined
  private raf = 0
  private sinceSave = 0
  private sinceGraph = 0

  constructor() {
    const h = typeof location !== 'undefined' ? location.hash.replace('#', '') : ''
    this.setTab(h, false)
    this.pick()
    if (!this.S.char) this.picking = true
  }

  /* ---------- store ---------- */
  subscribe = (l: () => void) => { this.listeners.add(l); return () => { this.listeners.delete(l) } }
  getVersion = () => this.version
  emit() { this.version++; this.listeners.forEach((l) => l()) }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.S)) } catch { /* ignore */ } }
  mob() { return typeof matchMedia !== 'undefined' && matchMedia('(max-width:780px)').matches }
  msgVisible() { return !this.mob() || this.mview === 'loket' }

  /* ---------- dialogen ---------- */
  dialog(title: string, text: string, buttons: BtnSpec[]) {
    this.dlg = { id: ++this.dlgSeq, title, text, shake: this.dlg?.shake || 0, buttons: buttons.map(([label, fn, cls]) => ({ label, fn: fn || undefined, cls })) }
    this.emit()
  }
  setText(t: string) { if (this.dlg) { this.dlg.text = t; this.emit() } }
  shake() { if (this.dlg) { this.dlg.shake++; this.emit() } }
  closeDialog() {
    this.dlg = null
    cancelAnimationFrame(this.raf)
    if (this.airBusy) { this.airBusy = false; this.black = false }
    this.emit()
  }
  press(i: number) {
    const b = this.dlg?.buttons[i]
    if (!b || b.disabled) return
    if (b.fn) b.fn(b)
    else this.closeDialog()
    this.emit()
  }
  choose(t: string, p: string, list: [string, () => void][]) {
    this.dialog(t, p, shuffle(list).map(([l, f]): BtnSpec => [l, f, 'alt']))
  }
  solve(id: string, title: string, text: string) {
    const S = this.S
    S.quests[id] = 1
    const g = gain(S, Math.max(60, PHASES[S.phase - 1].need * 0.06) * perk(S, 'quest'))
    this.save()
    this.dialog(title, text + '\n\n+' + fmt(g) + ' 🔥', [['Door!', () => { this.closeDialog(); this.checkAdvance() }]])
  }
  startMeter(onPos: (p: number) => void) {
    const id = this.dlg!.id
    const loop = (t: number) => {
      if (!this.dlg || this.dlg.id !== id) return
      const x = (t / 900) % 2
      const pos = 100 * (x < 1 ? x : 2 - x)
      this.dlg.meter = pos
      onPos(pos)
      this.emit()
      this.raf = requestAnimationFrame(loop)
    }
    this.raf = requestAnimationFrame(loop)
  }
  runQuest(id: string) {
    const q = QUESTS[this.S.phase - 1].find((x) => x.id === id)
    if (q && !this.S.quests[id]) { q.run(this); this.emit() }
  }

  /* ---------- vliegveld: vertraging met zwart scherm en voucher ---------- */
  flight() {
    if (this.airBusy) return
    this.airBusy = true
    this.black = true
    this.emit()
    const S = this.S
    const need = PHASES[S.phase - 1].need
    const me = S.char
    const end = (txt: string) => {
      this.airBusy = false; this.black = false
      S.quests.vertraging = 1; this.save()
      this.dialog('✈️ Eindelijk boarden', txt + '\n\nHet vliegtuig is er! Na 10 uur wachten.', [['Door!', () => { this.closeDialog(); this.checkAdvance() }]])
    }
    const voucher = (g: number, txt: string) => {
      this.dialog('🎟️ Je krijgt een voucher', 'Als excuus geeft de luchtvaartmaatschappij je een voucher van €15 voor het restaurant op het vliegveld. Wat doe je?\n\n' + txt + fmt(g) + ' 🔥', [
        ['Inzetten, het is gratis geld!', () => { const x = gain(S, need * 0.03); end('Voucher ingezet: een broodje, twee koffie en een zakje drop. +' + fmt(x) + ' 🔥') }],
        ['Niet inzetten, ik steun altijd graag de vliegindustrie', () => {
          const p = me === 'parne'
          const x = gain(S, need * (p ? 0.09 : 0.005))
          end(p ? 'Parne dient de voucher niet in. Principes. Hij lijst hem in en post erover in de partijapp. +' + fmt(x) + ' 🔥' : 'Je laat de voucher verlopen. De vliegindustrie bedankt je. +' + fmt(x) + ' 🔥')
        }],
      ])
    }
    setTimeout(() => {
      if (!this.airBusy) return
      this.dialog('✈️ Omroep: uw vliegtuig is 10 uur vertraagd', 'Het scherm bij de gate wordt zwart. Een knisperende stem noemt de bagageband, de piloot en één vleugel. Wat doe je?', [
        ['Blijven', () => {
          const f = me === 'fakaka'
          const g = gain(S, need * (f ? 0.08 : 0.015))
          voucher(g, f ? 'Fakaka blijft, onderhandelt met de balie en haalt gratis koffie, een stoel en een excuusbrief binnen. +' : 'Je blijft. Tien uur wachten bouwt karakter. +')
        }],
        ['Naar huis', () => { const g = gain(S, need * 0.005); voucher(g, 'Je gaat naar huis. Om 21:00 lig je in bed. Rosanus is trots. +') }],
        ['Huilen', () => { const g = gain(S, need * 0.01); voucher(g, 'Je huilt even. Een medewerker brengt tissues en een kop thee. +') }],
      ])
    }, 900)
  }

  /* ---------- navigatie ---------- */
  setTab(t: string, writeHash = true) {
    const map: Record<string, Tab> = { golven: 'quests', stroom: 'vrienden', powerups: 'vrienden' }
    const x = map[t] || t
    this.tab = (['quests', 'porren', 'vrienden'] as string[]).includes(x) ? (x as Tab) : 'quests'
    if (writeHash) { try { history.replaceState(null, '', '#' + this.tab) } catch { /* ignore */ } }
    this.emit()
  }
  go(v: string) {
    if (v === 'loket' || v === 'kamp') this.mview = v
    else { this.mview = 'werk'; this.setTab(v) }
    if (this.msgVisible()) this.toast = null
    if (typeof window !== 'undefined') window.scrollTo(0, 0)
    this.emit()
  }
  notify() {
    if (!this.cur || this.msgVisible() || this.picking) return
    this.toast = { n: this.cur.n, t: this.cur.t }
    clearTimeout(this.toastT)
    this.toastT = setTimeout(() => { this.toast = null; this.emit() }, 7000)
  }
  clickToast() { this.toast = null; this.go('loket') }

  /* ---------- groepsapp ---------- */
  pick() {
    const S = this.S
    const left = poolOf(S)
    this.busy = false
    this.hint = false
    this.quiet = !!S.char && !left.length
    this.cur = !S.char || this.quiet ? null : left[Math.floor(Math.random() * left.length)]
    this.last = null
    if (this.cur) {
      const c = this.cur
      this.opts = c.k === 'mc' ? shuffle(c.o.map((t, i): Opt => [t, i === 0])) : ACTS.map((a, i): Opt => [a.l, i === c.a, a.h])
    }
    this.notify()
    this.emit()
  }
  answer(i: number) {
    const S = this.S
    if (this.busy || S.done || !S.char || !this.cur || !this.opts[i] || this.dlg || this.picking) return
    this.busy = true
    this.toast = null
    const ok = this.opts[i][1]
    const g = reply(S, ok)
    S.used.push(this.cur.key)
    const n = this.cur.n
    this.feedback = {
      ok,
      t: ok ? 'Golf! +' + fmt(g) + ' 🔥' + (S.streak > 1 ? ' · reeks ' + S.streak : '')
        : n === 'Lilianne' ? 'Lilianne: "oh. nee is goed hoor." 🥺' : n === 'Hidster' ? 'Hidster gaat hier stiekem iets over googelen.' : 'Oei. Nu reageert iedereen.',
    }
    this.last = { msg: this.cur, opts: this.opts }
    this.cur = null
    this.hint = false
    this.msgIn = (ok ? 1.2 : 2.5) * (S.ups.auto ? 0.5 : 1)
    this.save()
    this.emit()
  }

  /* ---------- Loket ---------- */
  click(x: number | null) {
    const S = this.S
    if (S.done) return this.finale()
    if (!S.char) return
    let n = gain(S, clickPower(S))
    S.clicks++
    if (++this.formFill >= 8) { this.formFill = 0; n += gain(S, clickPower(S) * 6); this.stampKey++ }
    this.flipKey++
    const id = ++this.popSeq
    this.pops.push({ id, x, text: '+' + fmt(n) })
    setTimeout(() => { this.pops = this.pops.filter((p) => p.id !== id); this.emit() }, 800)
    this.emit()
    this.checkAdvance()
  }

  /* ---------- fases ---------- */
  checkAdvance() {
    const S = this.S
    if (!ready(S) || this.dlg || this.picking) return
    const was = PHASES[S.phase - 1]
    advance(S)
    this.save()
    this.msgIn = 2
    if (S.done) { this.emit(); return this.finale() }
    this.cur = null; this.quiet = false; this.feedback = null
    this.pick()
    this.dialog('🎉 ' + was.name + ' klaar!', 'Alle appjes beantwoord, alle side quests af en genoeg motivatie gekweekt. Jullie gaan automatisch door naar: ' + PHASES[S.phase - 1].name + '.\n' + (S.phase === 5 ? 'Het zwembad wacht!' : 'Nieuwe vrienden en power-ups zijn vrijgespeeld.'), [['Door!']])
  }
  finale() {
    const S = this.S
    this.dialog('🏠 Weer thuis!', 'In ' + Math.max(1, Math.round(S.time / 60)) + ' minuten geregeld, met ' + fmt(S.clicks) + " klikken, " + S.right + " goede appjes en een langste reeks van " + S.best + ". Rosanus sliep al in het vliegtuig, Fakaka vraagt of de stewardess jullie ook zo'n leuke groep vond en Lilianne appt: \"Volgend jaar weer?? Ik heb er nu al zin in.\"", [
      ['Volgend jaar weer (sneller)', () => {
        const c = S.char
        this.S = fresh(S.year + 1); this.S.char = c
        this.cur = null; this.msgIn = 3; this.feedback = null
        this.closeDialog(); this.save(); this.pick()
      }],
      ['Nog even nagenieten', null, 'alt'],
    ])
  }
  reset() {
    this.dialog('Opnieuw beginnen?', 'Je voortgang en kampjaren zijn dan weg.', [
      ['Ja, wis alles', () => { this.S = fresh(); this.cur = null; this.msgIn = 3; this.feedback = null; this.closeDialog(); this.save(); this.pick(); this.picking = true; this.emit() }],
      ['Nee, doorgaan', null, 'alt'],
    ])
  }
  choosePersonage(id: string) {
    const S = this.S
    const changed = S.char !== id
    S.char = id
    if (changed) { S.streak = 0; this.cur = null; this.msgIn = 1; this.quiet = false; this.feedback = null }
    this.picking = false
    this.save()
    if (changed || !this.cur) this.pick()
    this.emit()
  }
  openPick() { this.picking = true; this.emit() }
  closePick() { if (this.S.char) { this.picking = false; this.emit() } }

  /* ---------- kopen ---------- */
  lists() {
    const S = this.S
    const ups = UPS.filter((u) => u.p <= S.phase && !S.ups[u.id]).sort((a, b) => a.c - b.c)
    return {
      crewlist: CREW.filter((c) => c.p <= S.phase).map((x): Item => ({ ...x, k: 'crew' })),
      uplist: [
        ...ups.filter((u) => !APP_UPS.includes(u.id)).slice(0, 5).map((x): Item => ({ ...x, k: 'up' })),
        { ...NOW.find((n) => n.id === 'koffie')!, k: 'now' } as Item,
      ],
      applist: [
        ...ups.filter((u) => APP_UPS.includes(u.id)).map((x): Item => ({ ...x, k: 'up' })),
        ...NOW.filter((n) => APP_NOW.includes(n.id)).map((x): Item => ({ ...x, k: 'now' })),
      ],
    }
  }
  price = (i: Item) => (i.k === 'crew' ? cost(this.S, i) : i.c)
  buy(list: 'crewlist' | 'uplist' | 'applist', id: string) {
    const S = this.S
    const i = this.lists()[list].find((x) => x.id === id)
    if (!i || S.v < this.price(i) || S.done || !S.char) return
    if (i.k === 'crew') buyCrew(S, i)
    else if (i.k === 'up') buyUp(S, i)
    else {
      if (i.id !== 'koffie' && !(this.cur && !this.busy)) return
      if (i.id === 'lean' && (night(S) || this.opts.length < 3)) return
      S.v -= i.c
      if (i.id === 'koffie') S.boost = 30
      else if (i.id === 'fix') { this.answer(this.opts.findIndex((o) => o[1])); this.save(); return this.emit() }
      else if (i.id === 'google') this.hint = true
      else { const w = this.opts.findIndex((o) => !o[1]); this.opts.splice(w, 1) }
    }
    this.save()
    this.emit()
  }
  bestBuy(): Item | null {
    const S = this.S
    const L = this.lists()
    const c = [...L.crewlist, ...L.uplist.filter((i) => i.k === 'up')]
    const base = { ...S, boost: 0 }
    const val = (s: State) => rate(s) + 2 * clickPower(s)
    let best: Item | null = null
    let bs = 0
    for (const i of c) {
      const s2: State = i.k === 'crew' ? { ...base, own: { ...S.own, [i.id]: own(S, i.id) + 1 } } : { ...base, ups: { ...S.ups, [i.id]: 1 } }
      const sc = (val(s2) - val(base)) / this.price(i)
      if (sc > bs) { bs = sc; best = i }
    }
    return best
  }
  advice(): Advice {
    const S = this.S
    if (!S.char) return { t: 'Kies eerst wie je bent.' }
    if (S.done) return { t: 'Wat een vakantie! Onderaan kun je opnieuw beginnen.' }
    const left = poolOf(S).length
    const open = QUESTS[S.phase - 1].filter((q) => !S.quests[q.id])
    const p = PHASES[S.phase - 1]
    const at = (t: Tab) => (this.mview === 'werk' && this.tab === t) || (!this.mob() && this.tab === t)
    const toLoket: Partial<Advice> = this.mob() && this.mview !== 'loket' ? { b: 'Naar de Groepsapp', a: 'view:loket' } : {}
    if (this.cur && !this.busy) return { t: 'Beantwoord het appje van ' + this.cur.n + ' in de groepsapp. Elke golf geeft motivatie.', ...toLoket }
    if (open.length) return { t: 'Los de side quest “' + open[0].n + '” op.', b: at('quests') ? '' : 'Naar Quests', a: 'tab:quests' }
    if (left) return { t: 'Het volgende appje komt zo binnen. Ga intussen porren: klik op Kweek enthousiasme.', b: at('porren') ? '' : 'Naar Porren', a: 'tab:porren' }
    if (S.got >= p.need) return { t: 'Alles gehaald! Jullie gaan zo automatisch door.' }
    const b = this.bestBuy()
    if (b && S.v >= this.price(b)) return { t: 'Koop “' + b.n + '”: dat versnelt je stroom het meest.', b: 'Koop nu', a: 'buy:' + b.id }
    return {
      t: b ? 'Spaar voor “' + b.n + '” (nog ' + fmt(this.price(b) - S.v) + ' 🔥). Porren kan intussen: klik op Kweek enthousiasme.' : 'Klik op Kweek enthousiasme bij Porren.',
      b: at('porren') ? '' : 'Naar Porren', a: 'tab:porren',
    }
  }
  botAction(a: string) {
    const [k, v] = a.split(':')
    if (k === 'tab' || k === 'view') return this.go(v)
    const L = this.lists()
    const list = (['crewlist', 'uplist', 'applist'] as const).find((l) => L[l].some((x) => x.id === v))
    if (list) this.buy(list, v)
  }

  /* ---------- tijd ---------- */
  loop(dt: number) {
    const S = this.S
    tick(S, dt)
    if (!S.done && S.char && !this.cur && !this.quiet) {
      this.msgIn -= dt
      if (this.msgIn <= 0) this.pick()
    }
    this.sinceGraph += dt
    if (this.sinceGraph > 2) { this.sinceGraph = 0; if (S.char) { S.hist.push(rate(S)); if (S.hist.length > 50) S.hist.shift() } }
    this.sinceSave += dt
    if (this.sinceSave > 5) { this.sinceSave = 0; this.save() }
    this.emit()
    this.checkAdvance()
  }

  /* ---------- afgeleide waarden voor de weergave ---------- */
  get ch() { return CHARS.find((c) => c.id === this.S.char) }
  get phase() { return PHASES[this.S.phase - 1] }
  get quests() { return QUESTS[this.S.phase - 1] }
  get totals() { const S = this.S; const total = totalMsgs(S); const left = poolOf(S).length; return { total, left, ans: total - left } }
  clock() { const S = this.S; return '🕗 ' + String(hour(S)).padStart(2, '0') + ':00' + (night(S) ? ' · Rosanus slaapt 💤' : '') + (S.dest ? ' · ' + S.dest : '') }
  get chosenDest() { return DESTS.find((d) => d.id === this.S.destId) }
  appReward() { return appReward(this.S) }
  hasKeep() { return hasPerk(this.S, 'keep') || !!this.S.ups.waard }
  chName() { return chOf(this.S).n }
}

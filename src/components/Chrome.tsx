import { useEffect, useRef } from 'react'
import { Avatar, CHARS } from '../chars'
import { TICK } from '../data'
import type { Tab } from '../game'
import { useGame } from '../useGame'

const NAV: { v: string; icon: string; label: string }[] = [
  { v: 'kamp', icon: '🏕️', label: 'Kamp' },
  { v: 'loket', icon: '📱', label: 'Groepsapp' },
  { v: 'porren', icon: '👉', label: 'Porren' },
  { v: 'quests', icon: '⚠️', label: 'Quests' },
  { v: 'vrienden', icon: '👥', label: 'Vrienden' },
]

/** Navigatiebalk onderin op telefoons. */
export function Mnav() {
  const g = useGame()
  const { S } = g
  const open = g.quests.filter((q) => !S.quests[q.id]).length
  const L = g.lists()
  const aff = (a: { c?: number }[]) => a.length
  void aff
  const badge: Record<string, number | string> = {
    loket: g.cur && !g.busy ? '1' : '',
    quests: open || '',
    porren: L.applist.filter((i) => i.k === 'up').filter((i) => S.v >= g.price(i)).length || '',
    vrienden: [...L.crewlist, ...L.uplist.filter((i) => i.k === 'up')].filter((i) => S.v >= g.price(i)).length || '',
  }
  return (
    <nav className="mnav" id="mnav" aria-label="Navigatie">
      {NAV.map((n) => (
        <button key={n.v} className={(g.mview === 'werk' ? g.tab === (n.v as Tab) : g.mview === n.v) ? 'on' : ''} onClick={() => g.go(n.v)}>
          <span className="mi">{n.icon}</span>{n.label}<span className="badge">{badge[n.v] || ''}</span>
        </button>
      ))}
    </nav>
  )
}

/** Lopende nieuwsbalk met grapjes over de vrienden. */
export function Ticker() {
  const g = useGame()
  const text = [...TICK[g.S.phase], ...TICK[0]].join('   ·   ')
  return (
    <div className="ticker" aria-hidden="true">
      <span className="ticker-label">Appnieuws</span>
      <div className="ticker-track"><div className="ticker-move">{text}</div></div>
    </div>
  )
}

/** WhatsApp-achtige melding als een nieuw appje binnenkomt buiten het Loket (telefoon). */
export function Toast() {
  const g = useGame()
  if (!g.toast) return null
  const sender = CHARS.find((c) => c.n === g.toast!.n)
  return (
    <div id="toast" role="status" onClick={() => g.clickToast()}>
      <div className="tav">{sender ? <Avatar id={sender.id} /> : '💬'}</div>
      <div className="tt"><b>💬 {g.toast.n}</b><span className="tx">{g.toast.t}</span></div>
    </div>
  )
}

/** Dialoogvenster voor quests, fase-overgangen en het einde. */
export function DialogView() {
  const g = useGame()
  const ref = useRef<HTMLDialogElement>(null)
  const d = g.dlg
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (d && !el.open) el.showModal()
    if (!d && el.open) el.close()
  }, [d])
  return (
    <dialog id="dlg" ref={ref} onClose={() => { if (g.dlg) g.closeDialog() }}>
      {d && (
        <div key={d.shake} className={d.shake ? 'shake' : ''}>
          <h2 id="dt">{d.title}</h2>
          <p id="dp">{d.text}</p>
          <div id="db">
            {d.meter !== undefined && <div id="meter"><b /><i style={{ left: d.meter + '%' }} /></div>}
            {d.buttons.map((b, i) => (
              <button key={i} className={'act ' + (b.cls || '')} disabled={b.disabled} onClick={() => g.press(i)}>{b.label}</button>
            ))}
          </div>
        </div>
      )}
    </dialog>
  )
}

/** Personage kiezen. */
export function Picker() {
  const g = useGame()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (g.picking && !el.open) el.showModal()
    if (!g.picking && el.open) el.close()
  }, [g.picking])
  return (
    <dialog id="pick" ref={ref} onCancel={(e) => { if (!g.S.char) e.preventDefault(); else g.closePick() }}>
      <h2>Wie ben jij op deze vakantie?</h2>
      <p className="letter">Kies je personage. De andere vijf sturen jou appjes en helpen mee. Elk personage heeft een eigen eigenschap.</p>
      <div className="pgrid" id="pgrid">
        {CHARS.map((c) => (
          <button key={c.id} className={'pc' + (c.id === g.S.char ? ' on' : '')} onClick={() => g.choosePersonage(c.id)}>
            <div className="av"><Avatar id={c.id} /></div>
            <b>{c.n}</b>
            <small className="pk">⭐ {c.perk}</small>
          </button>
        ))}
      </div>
    </dialog>
  )
}

export function Footer() {
  const g = useGame()
  const y = g.S.year
  return (
    <footer>
      <span id="year">{y > 1 ? 'Kampjaar ' + y + ' (+' + Math.round(60 * (y - 1)) + '% op alles).' : ''}</span> Voortgang wordt in deze browser bewaard.{' '}
      <button id="reset" onClick={() => g.reset()}>Opnieuw beginnen</button><br />
      Geïnspireerd op <a href="https://github.com/tijnschouten/incrafka">Incrafka</a> van tijnschouten. Alle appjes en gebeurtenissen zijn verzonnen, met liefde voor de turnclub.
    </footer>
  )
}

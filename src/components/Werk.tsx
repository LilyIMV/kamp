import { Avatar } from '../chars'
import { fmt, type Item, type Tab } from '../game'
import { night, own, rate } from '../engine'
import { useGame } from '../useGame'
import { Loket } from './Loket'

const CREWCHAR: Record<string, string> = { lil: 'lilianne', tja: 'tjallerino', ros: 'rosanus', par: 'parne', fak: 'fakaka', hid: 'hidster' }
const TABS: { id: Tab; icon: string; label: string }[] = [
  { id: 'quests', icon: '⚠️', label: 'Side quests' },
  { id: 'porren', icon: '👉', label: 'Porren' },
  { id: 'vrienden', icon: '👥', label: 'Vrienden' },
]

function Rows({ list }: { list: 'crewlist' | 'uplist' | 'applist' }) {
  const g = useGame()
  const { S } = g
  const items = g.lists()[list]
  const open = !!g.cur && !g.busy && !S.done
  return (
    <div id={list}>
      {items.map((i: Item) => {
        let off = S.v < g.price(i) || S.done || !S.char
        if (i.k === 'now' && i.id !== 'koffie') off = off || !open || (i.id === 'lean' && (night(S) || g.opts.length < 3))
        return (
          <button key={i.id} className="row" disabled={off} onClick={() => g.buy(list, i.id)}>
            {i.k === 'crew' ? <span className="ico face"><Avatar id={CREWCHAR[i.id]} /></span> : <span className="ico">{i.i}</span>}
            <span className="body">
              <b>{i.n}</b><em>{i.d}</em>
              <em className="info">
                {i.k === 'crew' ? (i.sleeps && night(S) ? '💤 Slaapt tot morgenochtend' : '+' + fmt(rate({ ...S, own: { [i.id]: 1 }, boost: 0 })) + ' 🔥 per seconde') : ''}
              </em>
            </span>
            <span className="price">{fmt(g.price(i))} 🔥</span>
            {i.k === 'crew' && <span className="count">{own(S, i.id)}</span>}
          </button>
        )
      })}
    </div>
  )
}

export function Werk() {
  const g = useGame()
  const { S } = g
  const open = g.quests.filter((q) => !S.quests[q.id])
  const L = g.lists()
  const nb = (a: Item[]) => a.filter((i) => S.v >= g.price(i)).length || ''
  const badge: Record<Tab, number | ''> = {
    quests: open.length || '',
    porren: nb(L.applist.filter((i) => i.k === 'up')),
    vrienden: nb([...L.crewlist, ...L.uplist.filter((i) => i.k === 'up')]),
  }
  const max = Math.max(1, ...S.hist)
  return (
    <div className="werk">
      <nav className="tabs" role="tablist" id="tabs">
        {TABS.map((t) => (
          <button key={t.id} className="tab" role="tab" aria-selected={g.tab === t.id} onClick={() => g.setTab(t.id)}>
            <span className="tab-icon">{t.icon}</span> <span>{t.label}</span><span className="badge">{badge[t.id]}</span>
          </button>
        ))}
      </nav>
      {g.tab === 'quests' && (
        <section className="panel" id="p-quests">
          <div className="card">
            <h2>⚠️ Side quests <span className="muted">{open.length ? '(' + open.length + ' open)' : '(alles af ✔)'}</span></h2>
            <p className="muted" style={{ margin: '0 0 10px' }}>Verplicht: los ze allemaal op om door te mogen naar de volgende fase.</p>
            <div id="quests">
              {g.quests.map((q) => {
                const ok = S.done || S.quests[q.id]
                return (
                  <button key={q.id} className={'row ' + (ok ? 'ok' : 'quest')} disabled={!!ok} onClick={() => g.runQuest(q.id)}>
                    <span className="ico">{ok ? '✅' : q.i}</span>
                    <span className="body"><b>{q.n}</b><em>{q.d}</em></span>
                  </button>
                )
              })}
            </div>
          </div>
        </section>
      )}
      {g.tab === 'porren' && (
        <section className="panel" id="p-porren">
          <Loket />
          <div className="card"><h2>📱 Power-ups voor het loket</h2><Rows list="applist" /></div>
        </section>
      )}
      {g.tab === 'vrienden' && (
        <section className="panel" id="p-vrienden">
          <div className="card"><h2>👥 De vrienden <span className="muted" style={{ fontSize: 13 }}>leveren vanzelf motivatie</span></h2><Rows list="crewlist" /></div>
          <div className="card"><h2>🌱 Power-ups voor de stroom</h2><Rows list="uplist" /></div>
          <div className="card">
            <h2>📈 Hidsters grafiek</h2>
            <svg viewBox="0 0 300 80" width="100%" role="img" aria-label="Verloop van je motivatie per seconde">
              <path d="M0 0V78H300" fill="none" stroke="var(--line)" strokeWidth="2" />
              <polyline fill="none" stroke="var(--stamp)" strokeWidth="3" strokeLinejoin="round" points={S.hist.map((y, i) => (i * 300) / 49 + ',' + (76 - (70 * y) / max)).join(' ')} />
            </svg>
            <div className="muted">Motivatie per seconde. Piek: {fmt(max)}.</div>
          </div>
        </section>
      )}
    </div>
  )
}

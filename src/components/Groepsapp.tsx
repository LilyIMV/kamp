import { ACTS, TAGS } from '../data'
import { useGame } from '../useGame'

export function Groepsapp() {
  const g = useGame()
  const { S } = g
  const { total, ans } = g.totals
  const shown = g.cur ? { msg: g.cur, opts: g.opts, live: true } : g.last ? { ...g.last, live: false } : null
  const m = shown?.msg
  return (
    <section className="card postvak">
      <h2>📱 Groepsapp <span className="muted" id="queue" style={{ fontSize: 13 }}>{S.streak > 1 ? 'reeks ' + S.streak : ''}</span></h2>
      <div className="bubble" id="msg">
        {S.done ? (
          <><b>Turnclub</b>Wat een vakantie. 💛</>
        ) : m ? (
          <>{m.k === 'act' && <><span className="tag">{TAGS[m.a]}</span>{' '}</>}<b>{m.n}</b>{m.t}</>
        ) : g.quiet ? (
          <><b>📭 Alles beantwoord</b><span className="muted">De app is stil. Er komen geen nieuwe berichten in deze fase.</span></>
        ) : (
          <span className="muted">Typt...</span>
        )}
      </div>
      {S.done ? (
        <div id="replies"><button className="reply" onClick={() => g.finale()}>Bekijk het einde</button></div>
      ) : (
        <div id="replies" className={m && m.k === 'act' ? 'acts' : ''}>
          {shown?.opts.map((o, i) => (
            <button
              key={i}
              className={'reply' + ((!shown.live && o[1]) || (shown.live && g.hint && o[1]) ? ' tip' : '')}
              disabled={!shown.live || g.busy}
              onClick={() => g.answer(i)}
            >
              {m!.k === 'mc' ? i + 1 + '. ' : ''}{o[0]}
              {o[2] && <small>{o[2]} · toets {i + 1}</small>}
            </button>
          ))}
        </div>
      )}
      <div id="feedback" aria-live="polite" style={{ color: g.feedback?.ok ? 'var(--good)' : 'var(--stamp)' }}>{g.feedback?.t}</div>
      <div className="muted" id="read" style={{ fontSize: 12.5 }}>{S.done ? '' : ans + ' van ' + total + ' berichten beantwoord in deze fase'}</div>
    </section>
  )
}

export { ACTS }

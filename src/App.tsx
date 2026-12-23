import { useEffect, useRef } from 'react'
import { useGame } from './useGame'
import { Header } from './components/Header'
import { Groepsapp } from './components/Groepsapp'
import { CharCard, Doelen } from './components/Doelen'
import { Bot } from './components/Bot'
import { Scene } from './components/Scene'
import { Werk } from './components/Werk'
import { Mnav, Ticker, Toast, DialogView, Picker, Footer } from './components/Chrome'

export default function App() {
  const g = useGame()
  const gRef = useRef(g)
  gRef.current = g

  useEffect(() => {
    // spelklok: elke 250 ms
    let last = Date.now()
    const t = setInterval(() => {
      const now = Date.now()
      const dt = Math.min(60, (now - last) / 1000)
      last = now
      gRef.current.loop(dt)
    }, 250)
    // sneltoetsen 1-3 voor het appje
    const key = (e: KeyboardEvent) => {
      const x = gRef.current
      if (!e.repeat && x.msgVisible() && !x.dlg && !x.picking && ['1', '2', '3'].includes(e.key)) x.answer(+e.key - 1)
    }
    const hash = () => gRef.current.setTab(location.hash.replace('#', ''), false)
    const resize = () => gRef.current.emit()
    const hide = () => gRef.current.save()
    addEventListener('keydown', key)
    addEventListener('hashchange', hash)
    addEventListener('resize', resize)
    addEventListener('pagehide', hide)
    // hoogte van de vaste balk voor de pop-up
    const header = document.querySelector('header.top')
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty('--top-h', (header?.getBoundingClientRect().height || 80) + 'px'))
    if (header) ro.observe(header)
    return () => {
      clearInterval(t)
      removeEventListener('keydown', key); removeEventListener('hashchange', hash)
      removeEventListener('resize', resize); removeEventListener('pagehide', hide)
      ro.disconnect()
    }
  }, [])

  return (
    <>
      <Header />
      <div className={'layout mv-' + g.mview} id="layout">
        <aside className="left">
          <Groepsapp />
          <CharCard />
        </aside>
        <div className="right">
          <div className="kamp">
            <Doelen />
            <Bot />
            <Scene />
          </div>
          <Werk />
        </div>
      </div>
      <Mnav />
      <Ticker />
      <Footer />
      <Toast />
      <div id="black" className={g.black ? 'on' : ''} />
      <DialogView />
      <Picker />
    </>
  )
}

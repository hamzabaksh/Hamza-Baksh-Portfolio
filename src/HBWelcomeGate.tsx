import { useState, useEffect, useRef, useCallback } from 'react'
import type { ReactNode } from 'react'
import './HBWelcomeGate.css'

const key = 'hb-welcome-seen'
function isHome() {
  return ['/', '/index.html'].includes(location.pathname) &&
    ['', '#', '#home', '#/'].includes(location.hash) &&
    !new URLSearchParams(location.search).has('admin')
}
function shouldShow() {
  if (!isHome()) return false
  if (new URLSearchParams(location.search).get('welcome') === '1') return true
  try { return !sessionStorage.getItem(key) } catch { return true }
}
export default function HBWelcomeGate({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(shouldShow)
  const [closing, setClosing] = useState(false)
  const timer = useRef<number | null>(null)
  const enter = useCallback(() => {
    if (timer.current !== null) return
    try { sessionStorage.setItem(key, '1') } catch {}
    const url = new URL(location.href)
    url.searchParams.delete('welcome')
    history.replaceState(history.state, '', url.href)
    setClosing(true)
    timer.current = window.setTimeout(() => {
      setOpen(false)
      window.scrollTo(0, 0)
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 320)
  }, [])
  useEffect(() => {
    if (!open) return
    const route = () => {
      if (!isHome()) setOpen(false)
    }
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') enter()
    }
    window.addEventListener('hashchange', route)
    window.addEventListener('popstate', route)
    window.addEventListener('keydown', keyboard)
    return () => {
      window.removeEventListener('hashchange', route)
      window.removeEventListener('popstate', route)
      window.removeEventListener('keydown', keyboard)
      if (timer.current !== null) clearTimeout(timer.current)
    }
  }, [open, enter])
  if (!open) return <>{children}</>
  return (
    <div className={'hbWelcome' + (closing ? ' hbWClosing' : '')}>
      <div className="hbWelcomeTop">
        <div className="hbWelcomeBrand">
          <img src="/images/Branding/hb-logo.png" alt="" width="54" height="54" />
          <strong>HAMZA BAKSH</strong>
        </div>
        <button className="hbWelcomeSkip" type="button" onClick={enter} disabled={closing}>Skip intro</button>
      </div>
      <main className="hbWelcomeMain">
        <div className="hbWelcomeTextGroup">
          <div className="hbWelcomeCopy">
            <h1><span>WELCOME TO</span><em>MY WORLD.</em></h1>
            <p>Where technology meets creativity.</p>
          </div>
          <div className="hbWelcomeAction">
            <button type="button" onClick={enter} disabled={closing}>Explore portfolio <span aria-hidden="true">↗</span></button>
          </div>
        </div>
        <div className="hbWelcomeArt" aria-hidden="true">
          <img className="hbWFinalArt" src="/images/hb-welcome-art.webp" width="1254" height="1254" draggable={false} alt="" />
        </div>
      </main>
      <div className="hbWelcomeLine" aria-hidden="true" />
    </div>
  )
}

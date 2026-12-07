import { StrictMode, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { Clinicians } from './components/Clinicians/Clinicians'
import { Evidence } from './components/Evidence/Evidence'
import { Home } from './components/Home/Home'
import { Layout } from './components/Layout/Layout'
import type { Page } from './components/Layout/Nav'
import { Platform } from './components/Platform/Platform'

// Each page sets its own tab title and description. Link previews use the tags in index.html.
const routes: Record<string, { page: Page; title: string; description: string; Content: () => React.JSX.Element }> = {
  '/': {
    page: 'index',
    title: 'RadioClash · Enhanced electroporation therapy',
    description:
      'RadioClash is building RED, the RadioClash Electroporation Device: a single probe with an adjustable ablation zone, infusion pores along the shaft, and a programmable generator. Investigational device.',
    Content: Home,
  },
  '/platform': {
    page: 'platform',
    title: 'RadioClash · Platform',
    description:
      'RED, the RadioClash Electroporation Device: one probe with an adjustable ablation zone, infusion pores and a programmable, EKG-synced generator. Investigational device.',
    Content: Platform,
  },
  '/evidence': {
    page: 'evidence',
    title: 'RadioClash · Evidence',
    description:
      'Preclinical evidence for RED: ultrasound and histopathology from the live pig pilot, our regulatory path and publications.',
    Content: Evidence,
  },
  '/clinicians': {
    page: 'clinicians',
    title: 'RadioClash · Clinicians',
    description:
      'For interventional radiologists and surgeons: the RED procedure concept and how to hear about RadioClash clinical programs.',
    Content: Clinicians,
  },
}

// Accept the file-style addresses too, such as /platform.html and /index.html.
const routeFor = (pathname: string) => routes[pathname.replace(/(\/index)?\.html$/, '').replace(/\/$/, '') || '/']

const scrollToHash = (hash: string) => {
  const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
  if (target) target.scrollIntoView()
  else window.scrollTo(0, 0)
}

const App = () => {
  const [location, setLocation] = useState({ pathname: window.location.pathname, hash: window.location.hash })
  const restoreY = useRef<number | null>(null)
  const route = routeFor(location.pathname) ?? routes['/']

  useEffect(() => {
    history.scrollRestoration = 'manual'
    // The browser looks for #anchors before React renders them, so scroll once the page and its web fonts exist.
    document.fonts.ready.then(() => window.location.hash && scrollToHash(window.location.hash))

    // Internal links change the page in place instead of loading a new document.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a')
      if (!link || event.defaultPrevented || event.button !== 0) return
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        link.target ||
        link.hasAttribute('download')
      )
        return
      const url = new URL(link.href)
      if (url.origin !== window.location.origin || !routeFor(url.pathname)) return
      event.preventDefault()
      history.replaceState({ y: window.scrollY }, '')
      history.pushState(null, '', url.pathname + url.hash)
      restoreY.current = null
      setLocation({ pathname: url.pathname, hash: url.hash })
    }
    // Back and forward return to where the visitor was on that page.
    const onPop = (event: PopStateEvent) => {
      restoreY.current = event.state?.y ?? null
      setLocation({ pathname: window.location.pathname, hash: window.location.hash })
    }
    document.addEventListener('click', onClick)
    window.addEventListener('popstate', onPop)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('popstate', onPop)
    }
  }, [])

  const first = useRef(true)
  useLayoutEffect(() => {
    document.title = route.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', route.description)
    if (first.current) {
      first.current = false
      return
    }
    if (restoreY.current !== null) window.scrollTo(0, restoreY.current)
    else scrollToHash(location.hash)
  }, [location, route])

  return (
    <Layout page={route.page}>
      <route.Content />
    </Layout>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

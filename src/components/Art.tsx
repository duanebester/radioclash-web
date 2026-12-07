import { type ImgHTMLAttributes, useSyncExternalStore } from 'react'

// Drawings are plain light-theme SVGs. Each is shown as a data URL built for the site's current theme,
// because <img> SVGs cannot see the page's toggle and some browsers follow the system setting instead.
const root = document.documentElement
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}
const isDark = () => root.dataset.theme === 'dark'

const lightVars = '--diagram-blue: #0864C5; --diagram-muted: #435E78;'
const darkVars = '--diagram-blue: #409AFF; --diagram-muted: #A3B5C3;'
const toUrl = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`
const cache = new Map<string, { light: string; dark: string }>()

const urls = (svg: string) => {
  let entry = cache.get(svg)
  if (!entry) {
    entry = { light: toUrl(svg), dark: toUrl(svg.replace(lightVars, darkVars)) }
    cache.set(svg, entry)
  }
  return entry
}

type ArtProps = { svg: string; alt: string } & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'>

export const Art = ({ svg, alt, ...props }: ArtProps) => {
  const dark = useSyncExternalStore(subscribe, isDark)
  const { light, dark: darkUrl } = urls(svg)
  return <img {...props} alt={alt} src={dark ? darkUrl : light} />
}

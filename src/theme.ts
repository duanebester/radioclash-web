import { useEffect, useState, useSyncExternalStore } from 'react'

// Keep in sync with the pre-paint script in the page HTML heads (index, platform, evidence, clinicians).
const themeKey = 'radioclash-theme'
const systemTheme = matchMedia('(prefers-color-scheme: dark)')

type Theme = 'light' | 'dark'

const subscribe = (onChange: () => void) => {
  systemTheme.addEventListener('change', onChange)
  return () => systemTheme.removeEventListener('change', onChange)
}

const readSelected = (): Theme | null => {
  try {
    const value = localStorage.getItem(themeKey)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

// Follows the system theme until the visitor picks one; that choice persists.
export const useTheme = () => {
  const systemDark = useSyncExternalStore(subscribe, () => systemTheme.matches)
  const [selected, setSelected] = useState(readSelected)
  const theme: Theme = selected ?? (systemDark ? 'dark' : 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(themeKey, next)
    } catch {}
    setSelected(next)
  }

  return [theme, toggle] as const
}

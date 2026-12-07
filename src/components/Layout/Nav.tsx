import { useState } from 'react'
import logoInk from '../../assets/logo-ink.png'
import logoWhite from '../../assets/logo-white.png'
import { useTheme } from '../../theme'

export type Page = 'index' | 'platform' | 'evidence' | 'clinicians'

const links = [
  ['/platform', 'Platform'],
  ['/evidence', 'Evidence'],
  ['/clinicians', 'Clinicians'],
  ['/#company', 'Company'],
  ['/#news', 'Newsroom'],
]

const ThemeToggle = () => {
  const [theme, toggle] = useTheme()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      className="btn line theme-toggle"
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
    >
      <svg
        className="moon"
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        <path d="M20.9 13.3A9 9 0 1 1 10.7 3.1a7 7 0 0 0 10.2 10.2Z" />
      </svg>
      <svg
        className="sun"
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42" />
      </svg>
    </button>
  )
}

export const Logo = (props: { width?: number; height?: number }) => (
  <>
    <img className="logo-light" src={logoInk} alt="RadioClash" {...props} />
    <img className="logo-dark" src={logoWhite} alt="RadioClash" {...props} />
  </>
)

export const Nav = ({ page }: { page: Page }) => {
  // Below 860px the links collapse into this menu.
  const [open, setOpen] = useState(false)
  return (
    <nav className={open ? 'nav open' : 'nav'} onKeyDown={event => event.key === 'Escape' && setOpen(false)}>
      <div className="frame">
        <a href="/">
          <Logo />
        </a>
        <ul id="nav-links">
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href} className={href === `/${page}` ? 'on' : undefined} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <ThemeToggle />
          <button
            type="button"
            className="btn line menu-toggle"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen(!open)}
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              <path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
          <a className="btn line" href="/clinicians#interest">
            Get in touch
          </a>
        </div>
      </div>
    </nav>
  )
}

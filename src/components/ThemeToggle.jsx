import { useEffect, useState } from 'react'

// localStorage can throw (private windows, blocked storage), so reads and writes are guarded.
function savedTheme() {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null
  }
}

function applyTheme(dark) {
  const root = document.documentElement
  root.classList.toggle('dark', dark)
  // Browser UI colour (phone address bars) follows the page colour from index.css
  const page = getComputedStyle(root).getPropertyValue('--color-page').trim()
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', page)
}

function SunIcon() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
    </svg>
  )
}

// Light / dark switch in the nav. index.html has already picked the theme before the page drew
// (saved choice first, then the system setting); this button flips it and remembers the choice.
export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    applyTheme(dark)
  }, [dark])

  // Until the visitor picks a theme, follow the system setting if it changes
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => {
      if (!savedTheme()) setDark(e.matches)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const next = !dark
    setDark(next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // the choice just won't be remembered next visit
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light mode' : 'Dark mode'}
      className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-strong text-heading transition-colors hover:border-heading"
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}

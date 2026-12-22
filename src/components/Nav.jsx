import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { site } from '../data/site'
import ThemeToggle from './ThemeToggle'

const sections = [
  { hash: '#work', label: 'Work' },
  { hash: '#skills', label: 'Skills' },
  { hash: '#about', label: 'About' },
]

const linkClass = 'font-medium text-body transition-colors hover:text-heading'

// Sticky top bar. On phones the links move into a dropdown behind a Menu button.
export default function Nav() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [openFor, setOpenFor] = useState(location.key)
  const button = useRef(null)

  // Close the menu whenever the page or section changes
  if (openFor !== location.key) {
    setOpenFor(location.key)
    setOpen(false)
  }

  // ...and on Escape, handing focus back to the button
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-nav backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-full focus:bg-heading focus:px-5 focus:py-2.5 focus:font-semibold focus:text-page"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 w-full max-w-[74rem] items-center justify-between gap-6 px-5 sm:px-8">
        <Link to="/" className="text-lg font-extrabold tracking-[-0.02em] text-heading">
          {site.name}
        </Link>

        <div className="flex items-center gap-3 md:gap-6">
          <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] md:flex">
            {sections.map((s) => (
              <Link key={s.hash} to={{ pathname: '/', hash: s.hash }} className={linkClass}>
                {s.label}
              </Link>
            ))}
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Resume
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex h-10 items-center rounded-full bg-heading px-5 font-semibold text-page transition-colors hover:bg-accent"
            >
              Email me
            </a>
          </nav>

          <ThemeToggle />

          <button
            ref={button}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-10 cursor-pointer items-center rounded-full border border-line-strong px-4.5 text-[15px] font-semibold text-heading transition-colors hover:border-heading md:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="absolute inset-x-0 top-full border-y border-line bg-page shadow-soft md:hidden">
          <div className="px-5 pt-2 pb-6 sm:px-8">
            {sections.map((s) => (
              <Link
                key={s.hash}
                to={{ pathname: '/', hash: s.hash }}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-4 text-xl font-semibold text-heading"
              >
                {s.label}
              </Link>
            ))}
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="block border-b border-line py-4 text-xl font-semibold text-heading"
            >
              Resume
            </a>
            <a
              href={`mailto:${site.email}`}
              onClick={() => setOpen(false)}
              className="mt-6 flex h-12 items-center justify-center rounded-full bg-heading font-semibold text-page"
            >
              Email me
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}

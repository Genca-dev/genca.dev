import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const links = [
  { href: '#progetti', label: 'Progetti' },
  { href: '#stack', label: 'Stack' },
  { href: '#contatti', label: 'Contatti' },
]

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)
  const [pastTop, setPastTop] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const dock = y > 80
      setIsScrolled(dock)
      setPastTop(y > 8)
      if (dock) setMobileOpen(false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMobile = () => setMobileOpen(false)

  const dock = isScrolled

  return (
    <header
      className={`transition-all duration-300 ease-out ${
        dock
          ? 'fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-40 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2'
          : `fixed inset-x-0 top-0 z-50 ${pastTop ? 'shadow-sm shadow-black/5 dark:shadow-black/30' : ''}`
      }`}
    >
      <nav
        key={dock ? 'dock' : 'top'}
        className={
          dock
            ? 'flex items-center gap-1 rounded-full border border-zinc-200/80 bg-white/80 px-3 py-2 shadow-lg shadow-black/10 backdrop-blur-xl transition-all duration-300 ease-out dark:border-white/15 dark:bg-[#111115]/80 dark:shadow-black/40 sm:gap-2 motion-safe:animate-[navbarDockIn_300ms_ease-out]'
            : 'glass glass-nav mx-4 mt-4 max-w-5xl rounded-2xl px-4 py-3 transition-all duration-300 ease-out md:mx-auto md:px-6'
        }
        aria-label="Principale"
      >
        <div
          className={`flex items-center gap-2 sm:gap-4 ${
            dock ? 'flex-nowrap' : 'w-full justify-between gap-4'
          }`}
        >
          <a
            href="#top"
            className={`shrink-0 font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 ${
              dock
                ? 'flex min-h-10 max-w-[4.5rem] items-center truncate px-1 text-sm sm:max-w-none sm:px-2 sm:text-base'
                : 'text-lg'
            }`}
          >
            genca
            <span className="text-neutral-500 dark:text-neutral-400">.dev</span>
          </a>

          {dock ? (
            <div className="flex items-center gap-0.5 sm:gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-10 items-center rounded-full px-2.5 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-900 sm:px-3 sm:text-sm dark:text-zinc-400 dark:hover:text-zinc-50"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ) : (
            <div className="hidden items-center gap-8 md:flex">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className={`flex h-10 w-10 min-h-10 min-w-10 items-center justify-center border text-zinc-700 transition hover:bg-white dark:text-zinc-200 dark:hover:bg-zinc-800 ${
                dock
                  ? 'rounded-full border-zinc-200/80 bg-white/50 dark:border-white/15 dark:bg-white/5'
                  : 'rounded-xl border-zinc-200/80 bg-white/60 dark:border-zinc-600 dark:bg-zinc-800/60'
              }`}
              aria-label={
                theme === 'dark' ? 'Attiva modalità chiara' : 'Attiva modalità scura'
              }
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" />
              ) : (
                <Moon className="h-[18px] w-[18px]" />
              )}
            </button>
            {!dock && (
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/80 bg-white/60 text-zinc-700 md:hidden dark:border-zinc-600 dark:bg-zinc-800/60 dark:text-zinc-200"
                onClick={() => setMobileOpen((o) => !o)}
                aria-expanded={mobileOpen}
                aria-label="Menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            )}
          </div>
        </div>

        {!dock && mobileOpen && (
          <div className="mt-4 flex flex-col gap-3 border-t border-zinc-200/80 pt-4 md:hidden dark:border-zinc-700">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobile}
                className="min-h-10 text-sm font-medium leading-10 text-zinc-700 dark:text-zinc-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}
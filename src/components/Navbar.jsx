import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'
import { LanguageSwitch } from './LanguageSwitch'

const links = [
  { href: '/#progetti', id: '#progetti', key: 'projects' },
  { href: '/#stack', id: '#stack', key: 'stack' },
  { href: '/#contatti', id: '#contatti', key: 'contact' },
]

const motionClass =
  'transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none'

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [pastTop, setPastTop] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('')

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const dock = y > 80
      setIsScrolled(dock)
      setPastTop(y > 8)
      if (dock) setMobileOpen(false)

      const visible = links
        .map((link) => {
          const section = document.querySelector(link.id)
          if (!section) return null
          const rect = section.getBoundingClientRect()
          const visiblePx = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0)
          return { id: link.id, visiblePx, top: rect.top }
        })
        .filter((item) => item && item.visiblePx > 80 && item.top < window.innerHeight * 0.55)
        .sort((a, b) => b.visiblePx - a.visiblePx)
      setActiveHref(visible[0]?.id || '')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('scrollend', onScroll)
    window.addEventListener('hashchange', onScroll)
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('scrollend', onScroll)
      window.removeEventListener('hashchange', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const closeMobile = () => setMobileOpen(false)
  const dock = isScrolled

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 ${motionClass} ${
          dock
            ? 'pointer-events-none -translate-y-3 opacity-0'
            : 'translate-y-0 opacity-100'
        } ${pastTop && !dock ? 'shadow-sm shadow-black/5 dark:shadow-black/30' : ''}`}
        aria-hidden={dock}
      >
        <nav
          className="glass glass-nav mx-4 mt-4 max-w-5xl rounded-2xl px-4 py-3 md:mx-auto md:px-6"
          aria-label={t.nav.primary}
        >
          <div className="flex items-center justify-between gap-4">
            <a
              href="/"
              className="focus-ring rounded-md text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
              tabIndex={dock ? -1 : 0}
            >
              genca
              <span className="text-neutral-500 dark:text-neutral-400">.dev</span>
            </a>

            <div className="hidden items-center gap-8 md:flex">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  tabIndex={dock ? -1 : 0}
                  aria-current={activeHref === link.id ? 'location' : undefined}
                  className="focus-ring rounded-md text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                >
                  {t.nav[link.key]}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <LanguageSwitch tabIndex={dock ? -1 : 0} />
              <ThemeToggle
                theme={theme}
                onToggle={toggleTheme}
                tabIndex={dock ? -1 : 0}
                t={t}
              />
              <button
                type="button"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/80 bg-white/60 text-zinc-700 md:hidden dark:border-zinc-600 dark:bg-zinc-800/60 dark:text-zinc-200"
                onClick={() => setMobileOpen((o) => !o)}
                aria-expanded={mobileOpen}
                aria-label={t.nav.menu}
                tabIndex={dock ? -1 : 0}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="mt-4 flex flex-col gap-3 border-t border-zinc-200/80 pt-4 md:hidden dark:border-zinc-700">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  tabIndex={dock ? -1 : 0}
                  aria-current={activeHref === link.id ? 'location' : undefined}
                  className="focus-ring min-h-10 rounded-md text-sm font-medium leading-10 text-zinc-700 dark:text-zinc-300"
                >
                  {t.nav[link.key]}
                </a>
              ))}
            </div>
          )}
        </nav>
      </header>

      <header
        className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-40 w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2 ${motionClass} ${
          dock
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
        aria-hidden={!dock}
      >
        <nav
          className="flex items-center gap-0.5 rounded-full border border-zinc-200/90 bg-white/95 px-2 py-1.5 shadow-lg shadow-black/10 backdrop-blur-2xl dark:border-white/20 dark:bg-[#111115]/95 dark:shadow-black/40 sm:gap-1 sm:px-3 sm:py-2"
          aria-label={t.nav.primary}
        >
          <a
            href="/"
            tabIndex={dock ? 0 : -1}
            className="focus-ring flex min-h-10 shrink-0 items-center rounded-full px-2 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            genca
            <span className="text-neutral-500 dark:text-neutral-400">.dev</span>
          </a>

          <div className="flex items-center">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                tabIndex={dock ? 0 : -1}
                aria-current={activeHref === link.id ? 'location' : undefined}
                className="focus-ring inline-flex min-h-10 min-w-10 items-center justify-center rounded-full px-2 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-900 sm:px-2.5 sm:text-sm dark:text-zinc-400 dark:hover:text-zinc-50"
              >
                {t.nav[link.key]}
              </a>
            ))}
          </div>

          <LanguageSwitch dock tabIndex={dock ? 0 : -1} />
        </nav>
      </header>

      <div
        className={`fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-[55] ${motionClass} ${
          dock
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
        aria-hidden={!dock}
      >
        <ThemeToggle
          theme={theme}
          onToggle={toggleTheme}
          floating
          tabIndex={dock ? 0 : -1}
          t={t}
        />
      </div>
    </>
  )
}

function ThemeToggle({
  theme,
  onToggle,
  dock = false,
  floating = false,
  tabIndex = 0,
  t,
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      tabIndex={tabIndex}
      className={`focus-ring flex h-10 w-10 min-h-10 min-w-10 shrink-0 items-center justify-center border text-zinc-700 transition-colors hover:bg-white dark:text-zinc-200 dark:hover:bg-zinc-800 ${
        floating
          ? 'rounded-full border-zinc-200/90 bg-white/90 shadow-lg shadow-black/10 backdrop-blur-2xl dark:border-white/20 dark:bg-[#111115]/90 dark:shadow-black/40'
          : dock
            ? 'rounded-full border-zinc-200/80 bg-white/50 dark:border-white/15 dark:bg-white/5'
            : 'rounded-xl border-zinc-200/80 bg-white/60 dark:border-zinc-600 dark:bg-zinc-800/60'
      }`}
      aria-pressed={theme === 'dark'}
      aria-label={theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
    >
      {theme === 'dark' ? (
        <Sun className="h-[18px] w-[18px]" />
      ) : (
        <Moon className="h-[18px] w-[18px]" />
      )}
    </button>
  )
}

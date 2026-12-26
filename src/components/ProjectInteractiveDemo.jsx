import { Moon, Sun, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'
import { formatMessage } from '../data/content'
import { MOTION_DURATION_MS, motionTransitionStyle } from '../utils/motion'

export function ProjectInteractiveDemo({ demo, title, onClose }) {
  const { theme, setTheme } = useTheme()
  const { t } = useLanguage()
  const iframeRef = useRef(null)
  const [previewTheme, setPreviewTheme] = useState(theme)
  const [iframeSrc] = useState(() =>
    demo?.src ? `${demo.src}?theme=${theme}` : null,
  )
  const [visible, setVisible] = useState(false)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    setPreviewTheme(theme)
  }, [theme])

  const postTheme = useCallback((nextTheme) => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'genca-theme', theme: nextTheme },
      '*',
    )
  }, [])

  useEffect(() => {
    postTheme(previewTheme)
  }, [postTheme, previewTheme])

  useEffect(() => {
    if (!iframeSrc) return
    setClosing(false)
    setVisible(false)
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true))
    })
    return () => cancelAnimationFrame(frame)
  }, [iframeSrc])

  const requestClose = useCallback(() => {
    if (closing) return
    setClosing(true)
    setVisible(false)
    window.setTimeout(() => onClose(), MOTION_DURATION_MS)
  }, [closing, onClose])

  const togglePreviewTheme = () => {
    const next = previewTheme === 'dark' ? 'light' : 'dark'
    setPreviewTheme(next)
    setTheme(next)
    postTheme(next)
  }

  useEffect(() => {
    if (!iframeSrc) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        requestClose()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [iframeSrc, requestClose])

  const shellClass = visible
    ? 'translate-y-0 scale-100 opacity-100'
    : 'translate-y-4 scale-[0.98] opacity-0 sm:translate-y-2'
  const backdropClass = visible ? 'opacity-100' : 'opacity-0'
  const iframeBg = previewTheme === 'dark' ? 'bg-[#0f0f0e]' : 'bg-[#ebeae6]'

  if (!iframeSrc) return null

  return (
    <div
      className="fixed inset-0 z-[150] flex items-stretch justify-center p-2 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={formatMessage(t.demo.dialog, { title })}
    >
      <button
        type="button"
        className={`absolute inset-0 bg-neutral-900/50 backdrop-blur-sm transition-opacity motion-reduce:transition-none dark:bg-black/70 ${backdropClass}`}
        style={motionTransitionStyle()}
        onClick={requestClose}
        aria-label={t.demo.close}
      />
      <div
        className={`glass-card relative flex max-h-[96dvh] w-full max-w-6xl min-h-0 flex-col rounded-2xl shadow-2xl transition-all motion-reduce:scale-100 motion-reduce:transition-none sm:max-h-[92dvh] sm:rounded-3xl ${shellClass}`}
        style={motionTransitionStyle(visible ? 40 : 0)}
      >
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-neutral-200/80 px-3 py-3 sm:px-4 dark:border-white/10">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-neutral-900 dark:text-white">
              {title}
            </p>
            <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
              {t.demo.subtitle}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={togglePreviewTheme}
              className="focus-ring flex h-10 w-10 min-h-10 min-w-10 items-center justify-center rounded-full border border-zinc-200/80 bg-white/70 text-zinc-700 shadow-sm backdrop-blur-xl transition-colors hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-zinc-100 dark:hover:bg-white/15"
              aria-pressed={previewTheme === 'dark'}
              aria-label={
                previewTheme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark
              }
            >
              {previewTheme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" />
              ) : (
                <Moon className="h-[18px] w-[18px]" />
              )}
            </button>
            <button
              type="button"
              onClick={requestClose}
              className="focus-ring flex h-10 w-10 min-h-10 min-w-10 items-center justify-center rounded-full border border-zinc-200/80 bg-white/70 text-zinc-700 shadow-sm backdrop-blur-xl transition-colors hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-zinc-100 dark:hover:bg-white/15"
              aria-label={t.demo.close}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </header>
        <div className="min-h-0 flex-1">
          <iframe
            ref={iframeRef}
            title={formatMessage(t.demo.iframeTitle, { title })}
            src={iframeSrc}
            className={`block h-full min-h-[75dvh] w-full border-0 ${iframeBg}`}
            sandbox="allow-scripts"
            scrolling="yes"
            loading="lazy"
            onLoad={() => postTheme(previewTheme)}
          />
        </div>
      </div>
    </div>
  )
}

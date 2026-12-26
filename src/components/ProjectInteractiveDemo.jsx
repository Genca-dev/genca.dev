import { X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'
import { formatMessage } from '../data/content'
import { MOTION_DURATION_MS, motionTransitionStyle } from '../utils/motion'

export function ProjectInteractiveDemo({ demo, title, onClose }) {
  const { theme } = useTheme()
  const { t } = useLanguage()
  const iframeRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'genca-theme', theme },
      '*',
    )
  }, [theme])

  const iframeSrc = demo?.src
    ? `${demo.src}?theme=${theme}`
    : null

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
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-neutral-200/80 px-4 py-3 dark:border-neutral-700">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-neutral-900 dark:text-white">
              {title}
            </p>
            <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
              {t.demo.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={requestClose}
            className="focus-ring flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white/80 text-neutral-600 hover:bg-white dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
            aria-label={t.demo.close}
          >
            <X className="h-4 w-4" />
          </button>
        </header>
        <div className="min-h-0 flex-1">
          <iframe
            key={theme}
            ref={iframeRef}
            title={formatMessage(t.demo.iframeTitle, { title })}
            src={iframeSrc}
            className="block h-full min-h-[75dvh] w-full border-0 bg-zinc-100 dark:bg-zinc-950"
            sandbox="allow-scripts"
            scrolling="yes"
            loading="lazy"
            onLoad={() => {
              iframeRef.current?.contentWindow?.postMessage(
                { type: 'genca-theme', theme },
                '*',
              )
            }}
          />
        </div>
      </div>
    </div>
  )
}
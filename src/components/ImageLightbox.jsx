import { X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { MOTION_DURATION_MS, motionTransitionStyle } from '../utils/motion'

export function ImageLightbox({ src, alt, onClose }) {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(false)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    setClosing(false)
    setVisible(false)
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true))
    })
    return () => cancelAnimationFrame(frame)
  }, [src])

  const requestClose = useCallback(() => {
    if (closing) return
    setClosing(true)
    setVisible(false)
    window.setTimeout(() => onClose(), MOTION_DURATION_MS)
  }, [closing, onClose])

  useEffect(() => {
    if (!src) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        requestClose()
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey, true)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey, true)
    }
  }, [requestClose, src])

  if (!src) return null

  const imageClass = visible
    ? 'scale-100 opacity-100'
    : 'scale-[0.98] opacity-0'
  const chromeClass = visible ? 'opacity-100' : 'opacity-0'

  return (
    <div
      className="fixed inset-0 z-[200] h-svh w-svw overflow-hidden bg-neutral-950"
      role="dialog"
      aria-modal="true"
      aria-label={alt || t.lightbox.fallback}
    >
      <button
        type="button"
        onClick={requestClose}
        className="absolute inset-0 z-[1] cursor-zoom-out border-0 bg-transparent p-0"
        aria-label={t.lightbox.closePreview}
      >
        <img
          src={src}
          alt={alt}
          className={`pointer-events-none absolute inset-0 h-full w-full origin-center object-cover object-top transition-all motion-reduce:scale-100 motion-reduce:transition-none ${imageClass}`}
          style={motionTransitionStyle(visible ? 40 : 0)}
          decoding="async"
          loading="eager"
        />
      </button>

      <div
        className={`pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-4 bg-gradient-to-b from-black/60 via-black/25 to-transparent px-4 py-4 transition-opacity motion-reduce:transition-none sm:px-6 ${chromeClass}`}
        style={motionTransitionStyle(visible ? 80 : 0)}
      >
        <p className="line-clamp-2 max-w-[calc(100%-3.5rem)] text-left text-sm font-medium text-white/95">
          {alt}
        </p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            requestClose()
          }}
          className="pointer-events-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/55"
          aria-label={t.lightbox.close}
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
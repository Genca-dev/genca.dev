import { Maximize2, MonitorPlay } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export function ProjectModalPreview({
  project,
  shot,
  onOpenDemo,
  onOpenLightbox,
}) {
  const { t } = useLanguage()
  const demo = project.interactiveDemo
  const badgeLabel =
    demo?.badgeLabel ?? t.modal.demoInteractive

  if (demo) {
    return (
      <button
        type="button"
        onClick={onOpenDemo}
        className="focus-ring group/preview relative overflow-hidden rounded-xl border border-neutral-200/80 bg-neutral-50 text-left dark:border-neutral-700 dark:bg-neutral-950/50"
        aria-label={badgeLabel}
      >
        <img
          src={shot.src}
          alt={shot.alt}
          className="w-full object-contain opacity-95 transition duration-300 group-hover/preview:scale-[1.02] group-hover/preview:opacity-100"
          loading="lazy"
          decoding="async"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-900/55 via-neutral-900/10 to-transparent" />
        <span className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 sm:left-4 sm:right-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
            <MonitorPlay className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {badgeLabel}
          </span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white opacity-0 backdrop-blur-md transition group-hover/preview:opacity-100">
            <Maximize2 className="h-4 w-4" aria-hidden />
          </span>
        </span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={() => onOpenLightbox?.({ src: shot.src, alt: shot.alt })}
      className="focus-ring group/shot relative overflow-hidden rounded-xl border border-neutral-200/80 bg-neutral-50 text-left dark:border-neutral-700 dark:bg-neutral-950/50"
      aria-label={t.modal.openScreenshot}
    >
      <img
        src={shot.src}
        alt={shot.alt}
        className="w-full cursor-zoom-in object-contain"
        loading="lazy"
        decoding="async"
      />
      <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200/80 bg-white/90 text-neutral-700 opacity-0 shadow-sm transition group-hover/shot:opacity-100 dark:border-neutral-600 dark:bg-neutral-800/90 dark:text-neutral-200">
        <Maximize2 className="h-4 w-4" aria-hidden />
      </span>
    </button>
  )
}
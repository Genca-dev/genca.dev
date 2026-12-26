import { ExternalLink, Lock, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { MOTION_DURATION_MS, motionTransitionStyle } from '../utils/motion'
import { ProjectInteractiveDemo } from './ProjectInteractiveDemo'
import { ProjectModalPreview } from './ProjectModalPreview'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

export function ProjectModal({ project, onClose, onOpenLightbox }) {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(false)
  const [closing, setClosing] = useState(false)
  const [demoOpen, setDemoOpen] = useState(false)
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const demoOpenerRef = useRef(null)

  useEffect(() => {
    if (!project) return
    setClosing(false)
    setVisible(false)
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true))
    })
    return () => cancelAnimationFrame(frame)
  }, [project])

  useEffect(() => {
    setDemoOpen(false)
  }, [project])

  const requestClose = useCallback(() => {
    if (demoOpen) return
    if (closing) return
    setClosing(true)
    setVisible(false)
    window.setTimeout(() => onClose(), MOTION_DURATION_MS)
  }, [closing, demoOpen, onClose])

  useEffect(() => {
    if (!project) return undefined

    const focusClose = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus()
    })

    const onKey = (e) => {
      if (e.key === 'Escape' && !demoOpen) {
        e.preventDefault()
        requestClose()
        return
      }

      if (e.key !== 'Tab' || demoOpen) return

      const dialog = dialogRef.current
      if (!dialog) return
      const focusable = [...dialog.querySelectorAll(FOCUSABLE_SELECTOR)].filter(
        (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true',
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      window.cancelAnimationFrame(focusClose)
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [demoOpen, project, requestClose])

  if (!project) return null

  const isPublished = project.status === 'published'
  const backdropClass = visible ? 'opacity-100' : 'opacity-0'
  const panelClass = visible
    ? 'translate-y-0 scale-100 opacity-100'
    : 'translate-y-8 scale-[0.97] opacity-0 sm:translate-y-4'

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <button
        type="button"
        className={`absolute inset-0 bg-neutral-900/40 backdrop-blur-sm transition-opacity motion-reduce:transition-none dark:bg-black/60 ${backdropClass}`}
        style={motionTransitionStyle()}
        onClick={requestClose}
        aria-label={t.modal.closeModal}
      />
      <div
        className={`glass-card relative max-h-[90vh] w-full max-w-2xl origin-bottom overflow-y-auto rounded-3xl p-6 shadow-2xl transition-all motion-reduce:scale-100 motion-reduce:transition-none sm:origin-center sm:p-8 ${panelClass}`}
        style={motionTransitionStyle(visible ? 50 : 0)}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={requestClose}
          className="focus-ring absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/80 text-neutral-600 hover:bg-white dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
          aria-label={t.modal.close}
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10">
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
              isPublished
                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                : 'bg-amber-500/15 text-amber-800 dark:text-amber-400'
            }`}
          >
            {project.statusLabel}
          </span>
          <h2
            id="modal-title"
            className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white"
          >
            {project.title}
          </h2>
          <ProjectModalDetails project={project} t={t} />
        </div>

        <section className="mt-8 space-y-3" aria-labelledby="preview-heading">
          <h3 id="preview-heading" className={sectionTitleClass}>
            {t.modal.preview}
          </h3>
          <div className="flex flex-col gap-3">
            {project.screenshots.map((shot) =>
              shot.src ? (
                <ProjectModalPreview
                  key={shot.id}
                  project={project}
                  shot={shot}
                  onOpenDemo={(event) => {
                    demoOpenerRef.current = event.currentTarget
                    setDemoOpen(true)
                  }}
                  onOpenLightbox={onOpenLightbox}
                />
              ) : (
                <div
                  key={shot.id}
                  className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-neutral-100/80 dark:border-neutral-600 dark:bg-neutral-800/50"
                >
                  <span className="text-xs text-neutral-400">{shot.alt}</span>
                </div>
              ),
            )}
          </div>
        </section>

        <div className="mt-8">
          {project.interactiveDemo ? (
            <p className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
              <Lock className="mr-1.5 inline h-4 w-4 -translate-y-px" aria-hidden />
              {t.modal.productionDisabled}
            </p>
          ) : project.demoPrivate ? (
            <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-neutral-200 bg-neutral-100 px-5 py-2.5 text-sm font-medium text-neutral-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400">
              <Lock className="h-4 w-4" />
              {t.modal.privateDemo}
            </span>
          ) : project.siteUrl ? (
            <a
              href={project.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-900"
            >
              {t.modal.visitSite}
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>

      {demoOpen && project.interactiveDemo && (
        <ProjectInteractiveDemo
          demo={project.interactiveDemo}
          title={project.title}
          onClose={() => {
            setDemoOpen(false)
            window.requestAnimationFrame(() => {
              demoOpenerRef.current?.focus()
            })
          }}
        />
      )}
    </div>
  )
}

const sectionTitleClass =
  'text-xs font-semibold tracking-wide text-neutral-500 uppercase dark:text-neutral-400'

function ProjectModalDetails({ project, t }) {
  const details = project.details
  const stack = details?.stack || project.technologies || []
  const architecture = details?.architecture || details?.overview || project.description
  const statusNote =
    details?.statusNote ||
    (project.status === 'published'
      ? t.modal.publishedFallback
      : t.modal.developmentFallback)
  const devNotes = details?.devNotes || []

  if (!architecture && !stack.length && !statusNote && !devNotes.length) return null

  return (
    <div className="mt-6 space-y-7">
      {architecture ? (
        <section className="space-y-2.5">
          <h3 className={sectionTitleClass}>{t.modal.architecture}</h3>
          <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            {architecture}
          </p>
        </section>
      ) : null}

      {stack.length ? (
        <section className="space-y-2.5">
          <h3 className={sectionTitleClass}>{t.modal.stack}</h3>
          <StackBadges stack={stack} />
        </section>
      ) : null}

      <section className="space-y-2.5">
        <h3 className={sectionTitleClass}>{t.modal.status}</h3>
        <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
          {statusNote}
        </p>
      </section>

      <section className="space-y-2.5">
        <h3 className={sectionTitleClass}>{t.modal.development}</h3>
        {project.siteUrl ? (
          <a
            href={project.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-2 text-sm font-medium text-neutral-800 underline-offset-4 hover:underline dark:text-neutral-200"
          >
            {t.modal.openSite}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        ) : (
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            {t.modal.noPublicLink}
          </p>
        )}
        {devNotes.length ? (
          <ul className="space-y-2 pl-0">
            {devNotes.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400"
              >
                <span
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </div>
  )
}

function StackBadges({ stack }) {
  return (
    <div className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <span
          key={tech}
          className="rounded-lg border border-neutral-200/80 bg-white/50 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-600 dark:bg-neutral-800/50 dark:text-neutral-300"
        >
          {tech}
        </span>
      ))}
    </div>
  )
}

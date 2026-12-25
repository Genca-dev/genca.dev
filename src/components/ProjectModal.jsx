import { ExternalLink, Lock, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { MOTION_DURATION_MS, motionTransitionStyle } from '../utils/motion'
import { ProjectInteractiveDemo } from './ProjectInteractiveDemo'
import { ProjectModalPreview } from './ProjectModalPreview'

export function ProjectModal({ project, onClose, onOpenLightbox }) {
  const [visible, setVisible] = useState(false)
  const [closing, setClosing] = useState(false)
  const [demoOpen, setDemoOpen] = useState(false)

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
    if (!project) return
    const onKey = (e) => {
      if (e.key === 'Escape' && !demoOpen) requestClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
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
        aria-label="Chiudi modale"
      />
      <div
        className={`glass-card relative max-h-[90vh] w-full max-w-2xl origin-bottom overflow-y-auto rounded-3xl p-6 shadow-2xl transition-all motion-reduce:scale-100 motion-reduce:transition-none sm:origin-center sm:p-8 ${panelClass}`}
        style={motionTransitionStyle(visible ? 50 : 0)}
      >
        <button
          type="button"
          onClick={requestClose}
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/80 text-neutral-600 hover:bg-white dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
          aria-label="Chiudi"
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
          <ProjectModalDetails project={project} />
        </div>

        <section className="mt-8 space-y-3" aria-labelledby="preview-heading">
          <h3 id="preview-heading" className={sectionTitleClass}>
            Anteprima
          </h3>
          <div className="flex flex-col gap-3">
            {project.screenshots.map((shot) =>
              shot.src ? (
                <ProjectModalPreview
                  key={shot.id}
                  project={project}
                  shot={shot}
                  onOpenDemo={() => setDemoOpen(true)}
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
              Accesso produzione disabilitato nel portfolio. Usa la demo
              interattiva dall&apos;anteprima sopra.
            </p>
          ) : project.demoPrivate ? (
            <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-neutral-200 bg-neutral-100 px-5 py-2.5 text-sm font-medium text-neutral-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400">
              <Lock className="h-4 w-4" />
              Demo privata
            </span>
          ) : project.siteUrl ? (
            <a
              href={project.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-900"
            >
              Visita sito
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>

      {demoOpen && project.interactiveDemo && (
        <ProjectInteractiveDemo
          demo={project.interactiveDemo}
          title={project.title}
          onClose={() => setDemoOpen(false)}
        />
      )}
    </div>
  )
}

const sectionTitleClass =
  'text-xs font-semibold tracking-wide text-neutral-500 uppercase dark:text-neutral-400'

function ProjectModalDetails({ project }) {
  if (project.details) {
    const { overview, features, stack } = project.details
    return (
      <div className="mt-6 space-y-8">
        <section className="space-y-3">
          <h3 className={sectionTitleClass}>Panoramica del progetto</h3>
          <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            {overview}
          </p>
        </section>
        <section className="space-y-3">
          <h3 className={sectionTitleClass}>Funzionalità principali</h3>
          <ul className="space-y-2.5 pl-0">
            {features.map((item) => (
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
        </section>
        <section className="space-y-3">
          <h3 className={sectionTitleClass}>Stack tecnologico</h3>
          <StackBadges stack={stack} />
        </section>
      </div>
    )
  }

  if (!project.description && !project.technologies?.length) return null

  return (
    <div className="mt-3 space-y-6">
      {project.description ? (
        <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
          {project.description}
        </p>
      ) : null}
      {project.technologies?.length ? (
        <StackBadges stack={project.technologies} />
      ) : null}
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
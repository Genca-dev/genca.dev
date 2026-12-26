import { useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { formatMessage } from '../data/content'
import { projectFilters, projects } from '../data/projects'
import { localizeProject } from '../utils/localizeProject'
import { getPreviewSource } from '../utils/projectPreview'
import { ImageLightbox } from './ImageLightbox'
import { ProjectModal } from './ProjectModal'
import { Reveal } from './Reveal'

export function Projects() {
  const { t } = useLanguage()
  const reducedMotion = usePrefersReducedMotion()
  const [filter, setFilter] = useState('all')
  const [shownFilter, setShownFilter] = useState('all')
  const [panelVisible, setPanelVisible] = useState(true)
  const [selectedId, setSelectedId] = useState(null)
  const [lightbox, setLightbox] = useState(null)
  const openerRef = useRef(null)

  useEffect(() => {
    if (filter === shownFilter) return undefined
    if (reducedMotion) {
      setShownFilter(filter)
      setPanelVisible(true)
      return undefined
    }

    setPanelVisible(false)
    const timer = window.setTimeout(() => {
      setShownFilter(filter)
      setPanelVisible(true)
    }, 180)
    return () => window.clearTimeout(timer)
  }, [filter, reducedMotion, shownFilter])

  const localizedProjects = useMemo(
    () => projects.map((project) => localizeProject(project, t)),
    [t],
  )

  const filtered = useMemo(() => {
    if (shownFilter === 'all') return localizedProjects
    return localizedProjects.filter((p) => p.status === shownFilter)
  }, [shownFilter, localizedProjects])

  const selected = localizedProjects.find((project) => project.id === selectedId) ?? null

  const featured = filtered.length === 1

  const openLightbox = (image) => {
    if (image?.src) setLightbox(image)
  }

  return (
    <section id="progetti" className="scroll-mt-28 px-6 py-20">
      <Reveal className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
          {t.projects.title}
        </h2>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          {t.projects.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {projectFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={`focus-ring rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === f.id
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'surface-muted text-zinc-600 hover:bg-white dark:text-zinc-400 dark:hover:bg-white/[0.08]'
              }`}
            >
              {t.projects.filters[f.id]}
            </button>
          ))}
        </div>

        <div
          className={`filter-panel ${panelVisible ? '' : 'filter-panel-hidden'}`}
        >
        {filtered.length === 0 ? (
          <ProjectsEmptyState filter={shownFilter} t={t} />
        ) : (
          <ul
            className={`mt-10 grid gap-6 ${featured ? 'grid-cols-1' : 'sm:grid-cols-2'}`}
          >
            {filtered.map((project) => {
              const isPublished = project.status === 'published'
              const preview = getPreviewSource(project)

              return (
                <li key={project.id}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={project.openDetailLabel}
                    onClick={(event) => {
                      openerRef.current = event.currentTarget
                      setSelectedId(project.id)
                    }}
                    className={`focus-ring surface-card group flex w-full overflow-hidden rounded-2xl text-left transition hover:bg-zinc-50/50 hover:shadow-md dark:hover:bg-white/[0.04] dark:hover:shadow-lg dark:hover:shadow-black/20 ${
                      featured
                        ? 'flex-col md:flex-row md:items-stretch'
                        : 'flex-col'
                    }`}
                  >
                    <ProjectCardPreview
                      project={project}
                      preview={preview}
                      featured={featured}
                      t={t}
                    />
                    <div
                      className={`flex flex-1 flex-col ${
                        featured ? 'justify-center p-5 md:p-8' : 'p-5'
                      }`}
                    >
                      <ProjectCardBody
                        project={project}
                        isPublished={isPublished}
                        featured={featured}
                      />
                    </div>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
        </div>
      </Reveal>

      {selected && (
        <ProjectModal
          project={selected}
          onClose={() => {
            setSelectedId(null)
            window.requestAnimationFrame(() => {
              openerRef.current?.focus()
            })
          }}
          onOpenLightbox={openLightbox}
        />
      )}

      {lightbox && (
        <ImageLightbox
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  )
}

function ProjectsEmptyState({ filter, t }) {
  const isPublished = filter === 'published'

  return (
    <div className="surface-card mt-10 rounded-2xl px-6 py-12 text-center md:px-10">
      <p className="text-base font-medium text-zinc-900 dark:text-zinc-50">
        {isPublished ? t.projects.emptyPublishedTitle : t.projects.emptyFilterTitle}
      </p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {isPublished ? t.projects.emptyPublishedBody : t.projects.emptyFilterBody}
      </p>
    </div>
  )
}

function ProjectCardPreview({ project, preview, featured, t }) {
  return (
    <div
      className={`bg-zinc-100/60 p-3 sm:p-4 dark:bg-white/[0.03] ${
        featured
          ? 'border-b border-zinc-200/80 md:w-[54%] md:shrink-0 md:border-r md:border-b-0 dark:border-white/10'
          : 'border-b border-zinc-200/80 dark:border-white/10'
      }`}
    >
      <ProjectPreviewFrame project={project} preview={preview} featured={featured} t={t} />
    </div>
  )
}

function ProjectPreviewFrame({ project, preview, featured, t }) {
  const frameClass = `relative overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm ring-1 ring-inset ring-zinc-900/[0.04] dark:border-white/15 dark:bg-[#0c0c0f] dark:shadow-md dark:shadow-black/30 dark:ring-white/10 ${
    featured ? 'aspect-[16/10] md:h-full md:min-h-[240px] md:aspect-auto' : 'aspect-[16/10]'
  }`

  if (!preview) {
    return (
      <div className={`flex items-center justify-center ${frameClass}`}>
        <div className="preview-grid-overlay pointer-events-none absolute inset-0 opacity-60 dark:opacity-100" />
        <span className="relative text-sm font-medium text-zinc-400 dark:text-zinc-500">
          {formatMessage(t.projects.previewFallback, { title: project.title })}
        </span>
      </div>
    )
  }

  return (
    <div className={frameClass}>
      <div className="preview-grid-overlay pointer-events-none absolute inset-0 z-[1] opacity-30 dark:opacity-50" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-14 bg-gradient-to-t from-zinc-900/20 to-transparent dark:from-black/45" />
      <img
        src={preview.src}
        alt=""
        aria-hidden
        className="relative z-0 h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        loading="lazy"
        decoding="async"
        fetchPriority="low"
      />
      <span className="absolute bottom-2.5 left-2.5 z-[2] rounded-full border border-white/25 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
        {project.title}
      </span>
    </div>
  )
}

function ProjectCardBody({ project, isPublished, featured }) {
  return (
    <>
      <div className="flex items-start justify-between gap-2">
        <h3
          className={`font-semibold text-neutral-900 dark:text-white ${
            featured ? 'text-xl md:text-2xl' : 'text-lg'
          }`}
        >
          {project.title}
        </h3>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
            isPublished
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
              : 'bg-amber-500/15 text-amber-800 dark:text-amber-400'
          }`}
        >
          {project.statusLabel}
        </span>
      </div>
      <p
        className={`mt-2 leading-relaxed text-neutral-600 dark:text-neutral-400 ${
          featured ? 'text-sm md:text-[15px]' : 'text-sm'
        }`}
      >
        {project.shortDescription}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-neutral-200/60 px-2 py-0.5 text-xs text-neutral-500 dark:border-neutral-700"
          >
            {tech}
          </span>
        ))}
      </div>
    </>
  )
}

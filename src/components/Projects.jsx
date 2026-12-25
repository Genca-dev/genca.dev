import { useMemo, useState } from 'react'
import { projectFilters, projects } from '../data/projects'
import { getPreviewSource } from '../utils/projectPreview'
import { ImageLightbox } from './ImageLightbox'
import { ProjectModal } from './ProjectModal'

export function Projects() {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [lightbox, setLightbox] = useState(null)

  const filtered = useMemo(() => {
    if (filter === 'all') return projects
    return projects.filter((p) => p.status === filter)
  }, [filter])

  const openLightbox = (image) => {
    if (image?.src) setLightbox(image)
  }

  return (
    <section id="progetti" className="scroll-mt-28 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
          Progetti
        </h2>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          Una selezione di lavori pubblicati e prototipi in corso.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {projectFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === f.id
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'surface-muted text-zinc-600 hover:bg-white dark:text-zinc-400 dark:hover:bg-white/[0.08]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-zinc-200/80 bg-white/70 px-5 py-8 text-center text-sm text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400">
            Nessun progetto in questa categoria al momento.
          </p>
        ) : (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {filtered.map((project) => {
            const isPublished = project.status === 'published'
            const preview = getPreviewSource(project)

            return (
              <li key={project.id}>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="surface-card group flex w-full flex-col overflow-hidden rounded-2xl text-left transition hover:bg-zinc-50/50 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 dark:hover:bg-white/[0.04] dark:hover:shadow-lg dark:hover:shadow-black/20 dark:focus-visible:outline-zinc-500"
                >
                  <ProjectCardPreview project={project} preview={preview} />
                  <div className="flex flex-1 flex-col p-5">
                    <ProjectCardBody project={project} isPublished={isPublished} />
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
        )}
      </div>

      {selected && (
        <ProjectModal
          project={selected}
          onClose={() => setSelected(null)}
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

function ProjectCardPreview({ project, preview }) {
  return (
    <div className="border-b border-zinc-200/80 bg-zinc-100/60 p-3 sm:p-4 dark:border-white/10 dark:bg-white/[0.03]">
      <ProjectPreviewFrame project={project} preview={preview} />
    </div>
  )
}

function ProjectPreviewFrame({ project, preview }) {
  const frameClass =
    'relative aspect-[16/10] overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm ring-1 ring-inset ring-zinc-900/[0.04] dark:border-white/15 dark:bg-[#0c0c0f] dark:shadow-md dark:shadow-black/30 dark:ring-white/10'

  if (!preview) {
    return (
      <div className={`flex items-center justify-center ${frameClass}`}>
        <div className="preview-grid-overlay pointer-events-none absolute inset-0 opacity-60 dark:opacity-100" />
        <span className="relative text-sm font-medium text-zinc-400 dark:text-zinc-500">
          Anteprima — {project.title}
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
      />
      <span className="absolute bottom-2.5 left-2.5 z-[2] rounded-full border border-white/25 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
        {project.title}
      </span>
    </div>
  )
}

function ProjectCardBody({ project, isPublished }) {
  return (
    <>
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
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
      <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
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
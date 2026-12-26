import { formatMessage } from '../data/content'

export function localizeProject(project, t) {
  const copy = t.projects.items[project.id] ?? {}
  return {
    ...project,
    statusLabel: t.projects.status[project.status] ?? project.status,
    shortDescription: copy.shortDescription ?? '',
    details: {
      ...project.details,
      overview: copy.overview,
      architecture: copy.architecture,
      statusNote: copy.statusNote,
      devNotes: copy.devNotes ?? [],
    },
    previewImage: project.previewImage
      ? { ...project.previewImage, alt: copy.previewAlt ?? project.title }
      : project.previewImage,
    screenshots: (project.screenshots ?? []).map((shot) => ({
      ...shot,
      alt: copy.screenshotAlt ?? copy.previewAlt ?? project.title,
    })),
    interactiveDemo: project.interactiveDemo
      ? {
          ...project.interactiveDemo,
          badgeLabel: copy.demoBadge ?? t.modal.demoInteractive,
        }
      : project.interactiveDemo,
    openDetailLabel: formatMessage(t.projects.openDetail, { title: project.title }),
  }
}

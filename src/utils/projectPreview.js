/** @param {{ previewImage?: { src: string, alt: string }, screenshots?: { src?: string, alt: string }[] }} project */
export function getPreviewSource(project) {
  if (project.previewImage?.src) {
    return {
      src: project.previewImage.src,
      alt: project.previewImage.alt,
    }
  }
  const shot = project.screenshots?.find((s) => s.src)
  if (shot) {
    return { src: shot.src, alt: shot.alt }
  }
  return null
}
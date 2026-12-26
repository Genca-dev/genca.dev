export const THEME_STORAGE_KEY = 'genca-theme'

export function readStoredTheme() {
  if (typeof window === 'undefined') return 'light'
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    /* ignore */
  }
  if (document.documentElement.classList.contains('dark')) return 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function applyDocumentTheme(theme) {
  if (typeof document === 'undefined') return
  const isDark = theme === 'dark'
  const root = document.documentElement
  root.classList.toggle('dark', isDark)
  root.style.colorScheme = isDark ? 'dark' : 'light'
  const themeColor = document.querySelector('meta[name="theme-color"]:not([media])')
  if (themeColor) {
    themeColor.setAttribute('content', isDark ? '#09090b' : '#f8f9fa')
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    /* ignore */
  }
}
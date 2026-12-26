export const LANGUAGE_STORAGE_KEY = 'genca-lang'
export const DEFAULT_LANGUAGE = 'it'
export const SUPPORTED_LANGUAGES = ['it', 'en']

export function isSupportedLanguage(value) {
  return SUPPORTED_LANGUAGES.includes(value)
}

export function readStoredLanguage() {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (isSupportedLanguage(stored)) return stored
  } catch {
    /* ignore quota / private mode */
  }
  return DEFAULT_LANGUAGE
}

export function applyDocumentLanguage(lang) {
  const next = isSupportedLanguage(lang) ? lang : DEFAULT_LANGUAGE
  document.documentElement.lang = next
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, next)
  } catch {
    /* ignore quota / private mode */
  }
}

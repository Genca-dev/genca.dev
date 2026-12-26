import { createContext, useContext, useLayoutEffect, useMemo, useState } from 'react'
import { content } from '../data/content'
import {
  applyDocumentLanguage,
  DEFAULT_LANGUAGE,
  isSupportedLanguage,
  readStoredLanguage,
} from '../utils/language'
import { isHomePath } from '../utils/routes'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => readStoredLanguage())

  useLayoutEffect(() => {
    applyDocumentLanguage(lang)
    const copy = content[lang] ?? content[DEFAULT_LANGUAGE]
    const home = isHomePath()
    document.title = home ? copy.meta.title : copy.notFound.metaTitle
    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.setAttribute(
        'content',
        home ? copy.meta.description : copy.notFound.body,
      )
    }
  }, [lang])

  const setLang = (value) => {
    if (!isSupportedLanguage(value)) return
    setLangState(value)
  }

  const value = useMemo(() => {
    const t = content[lang] ?? content[DEFAULT_LANGUAGE]
    return { lang, setLang, t }
  }, [lang])

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

import { createContext, useContext, useLayoutEffect, useState } from 'react'
import { applyDocumentTheme, readStoredTheme } from '../utils/theme'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => readStoredTheme())

  useLayoutEffect(() => {
    applyDocumentTheme(theme)
  }, [theme])

  const setTheme = (value) => {
    setThemeState((current) => {
      const next = typeof value === 'function' ? value(current) : value
      if (next === 'light' || next === 'dark') {
        applyDocumentTheme(next)
      }
      return next
    })
  }

  const toggleTheme = () => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
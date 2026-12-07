import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { TRANSLATIONS } from './translations'

const STORAGE_KEY = 'portfolio_language'

function resolveInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'fr') return saved
  } catch {
    // Ignore storage access restrictions
  }

  if (typeof navigator !== 'undefined') {
    const browserLang = (navigator.language || '').toLowerCase()
    if (browserLang.startsWith('fr')) return 'fr'
  }

  return 'en'
}

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj)
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(resolveInitialLanguage)
  const [missingKeys, setMissingKeys] = useState([])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // Ignore storage access restrictions
    }

    const copy = TRANSLATIONS[language]
    document.documentElement.lang = language
    document.title = copy.meta.title

    const setMeta = (selector, attr, val) => {
      const el = document.querySelector(selector)
      if (el) el.setAttribute(attr, val)
    }

    setMeta('meta[name="description"]', 'content', copy.meta.description)
    setMeta('meta[property="og:title"]', 'content', copy.meta.title)
    setMeta('meta[property="og:description"]', 'content', copy.meta.description)
    setMeta('meta[property="og:locale"]', 'content', copy.meta.ogLocale)
    setMeta('meta[name="twitter:title"]', 'content', copy.meta.title)
    setMeta('meta[name="twitter:description"]', 'content', copy.meta.description)
  }, [language])

  const tr = useCallback(
    (keyPath) => {
      const val = getNestedValue(TRANSLATIONS[language], keyPath)
      if (val === undefined) {
        if (import.meta.env.DEV) {
          console.warn(`[i18n] Missing translation key "${keyPath}" for "${language}"`)
          setMissingKeys((prev) => (prev.includes(keyPath) ? prev : [...prev, keyPath]))
        }
        return `[missing: ${keyPath}]`
      }
      return val
    },
    [language]
  )

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: TRANSLATIONS[language],
        tr,
        missingKeys,
      }}
    >
      {import.meta.env.DEV && missingKeys.length > 0 && (
        <div
          role="alert"
          style={{
            background: '#991B1B',
            color: '#F4EFE4',
            fontFamily: 'var(--ff-mono)',
            fontSize: '12px',
            padding: '8px 16px',
          }}
        >
          Missing i18n keys ({language}): {missingKeys.join(', ')}
        </div>
      )}
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}

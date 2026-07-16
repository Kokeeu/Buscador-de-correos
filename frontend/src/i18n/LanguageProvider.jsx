import { useState, useCallback } from 'react'
import translations from './translations.js'
import { LanguageContext } from './LanguageContext.jsx'

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('es')

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'es' ? 'en' : 'es'))
  }, [])

  const t = useCallback(
    (key, values = {}) => {
      const keys = key.split('.')
      let value = translations[language]

      for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
          value = value[k]
        } else {
          return key
        }
      }

      if (typeof value !== 'string') return key

      return value.replace(/\{(\w+)\}/g, (_, placeholder) => {
        return values[placeholder] !== undefined ? String(values[placeholder]) : `{${placeholder}}`
      })
    },
    [language]
  )

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react'
import {
  DEFAULT_SETTINGS,
  readSettings,
  writeSettings
} from './settingsStorage.js'

const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {
  const initialSettings = useMemo(() => {
    const storage = typeof window !== 'undefined' ? window.localStorage : null
    return readSettings(storage)
  }, [])

  const [theme, setTheme] = useState(initialSettings.theme)
  const [language, setLanguage] = useState(initialSettings.language)

  useEffect(() => {
    const storage = typeof window !== 'undefined' ? window.localStorage : null
    writeSettings(storage, { theme, language })
  }, [theme, language])

  const resetSettings = () => {
    setTheme(DEFAULT_SETTINGS.theme)
    setLanguage(DEFAULT_SETTINGS.language)
  }

  const value = {
    theme,
    language,
    setTheme,
    setLanguage,
    resetSettings
  }

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const context = useContext(SettingsContext)

  if (!context) {
    throw new Error('useSettings must be used inside SettingsProvider')
  }

  return context
}

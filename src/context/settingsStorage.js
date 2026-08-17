export const STORAGE_KEY = 'app-settings'

export const DEFAULT_SETTINGS = Object.freeze({
  theme: 'light',
  language: 'en'
})

const isValidSettings = (settings) => {
  return (
    settings &&
    (settings.theme === 'light' || settings.theme === 'dark') &&
    (settings.language === 'en' || settings.language === 'th')
  )
}

export function readSettings(storage) {
  if (!storage) return { ...DEFAULT_SETTINGS }

  try {
    const saved = storage.getItem(STORAGE_KEY)
    if (!saved) return { ...DEFAULT_SETTINGS }

    const parsed = JSON.parse(saved)
    return isValidSettings(parsed) ? parsed : { ...DEFAULT_SETTINGS }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

export function writeSettings(storage, settings) {
  if (!storage) return

  storage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      theme: settings.theme,
      language: settings.language
    })
  )
}

import { useSettings } from '../context/SettingsContext.jsx'
import { getText } from '../i18n.js'

export default function SettingsPanel() {
  const {
    theme,
    language,
    setTheme,
    setLanguage,
    resetSettings
  } = useSettings()

  const text = getText(language)

  return (
    <section className="panel settings-panel" aria-labelledby="settings-title">
      <div className="panel-heading">
        <h2 id="settings-title">{text.settings}</h2>
      </div>

      <div className="setting-group">
        <span className="setting-label">{text.theme}</span>
        <div className="button-group" role="group" aria-label={text.theme}>
          <button
            type="button"
            className={theme === 'light' ? 'option-button active' : 'option-button'}
            aria-pressed={theme === 'light'}
            onClick={() => setTheme('light')}
          >
            ☀️ {text.light}
          </button>
          <button
            type="button"
            className={theme === 'dark' ? 'option-button active' : 'option-button'}
            aria-pressed={theme === 'dark'}
            onClick={() => setTheme('dark')}
          >
            🌙 {text.dark}
          </button>
        </div>
      </div>

      <div className="setting-group">
        <span className="setting-label">{text.language}</span>
        <div className="button-group" role="group" aria-label={text.language}>
          <button
            type="button"
            className={language === 'en' ? 'option-button active' : 'option-button'}
            aria-pressed={language === 'en'}
            onClick={() => setLanguage('en')}
          >
            EN · {text.english}
          </button>
          <button
            type="button"
            className={language === 'th' ? 'option-button active' : 'option-button'}
            aria-pressed={language === 'th'}
            onClick={() => setLanguage('th')}
          >
            TH · {text.thai}
          </button>
        </div>
      </div>

      <button type="button" className="reset-button" onClick={resetSettings}>
        {text.reset}
      </button>
    </section>
  )
}

import { useSettings } from '../context/SettingsContext.jsx'
import { getText } from '../i18n.js'

export default function PreviewCard() {
  const { theme, language } = useSettings()
  const text = getText(language)

  const themeName = theme === 'light' ? text.light : text.dark
  const languageName = language === 'en' ? text.english : text.thai

  return (
    <section className="panel preview-card" aria-labelledby="preview-title">
      <div className="panel-heading">
        <h2 id="preview-title">{text.preview}</h2>
      </div>

      <div className="preview-status">
        <div className="status-item">
          <span>{text.currentTheme}</span>
          <strong>{themeName}</strong>
        </div>
        <div className="status-item">
          <span>{text.currentLanguage}</span>
          <strong>{languageName}</strong>
        </div>
      </div>

      <div className="message-box">
        <span className="message-icon" aria-hidden="true">✓</span>
        <p>{text.previewMessage}</p>
      </div>
    </section>
  )
}

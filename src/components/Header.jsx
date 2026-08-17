import { useSettings } from '../context/SettingsContext.jsx'
import { getText } from '../i18n.js'

export default function Header() {
  const { language } = useSettings()
  const text = getText(language)

  return (
    <header className="header">
      <div className="brand-mark" aria-hidden="true">UI</div>
      <div>
        <h1>{text.welcome}</h1>
        <p>{text.subtitle}</p>
      </div>
    </header>
  )
}

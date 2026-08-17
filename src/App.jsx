import Header from './components/Header.jsx'
import SettingsPanel from './components/SettingsPanel.jsx'
import PreviewCard from './components/PreviewCard.jsx'
import { useSettings } from './context/SettingsContext.jsx'

export default function App() {
  const { theme, language } = useSettings()

  return (
    <main className="app" data-theme={theme} lang={language}>
      <div className="app-shell">
        <Header />

        <div className="content-grid">
          <SettingsPanel />
          <PreviewCard />
        </div>
      </div>
    </main>
  )
}

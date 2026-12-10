import { LanguageProvider } from './i18n/LanguageContext'
import { SettingsProvider } from './os/SettingsContext'
import { DialogProvider } from './os/Dialogs'
import { XpIconDefs } from './os/icons/XpIcon'
import Session from './os/Session'
import './os/xp.css'
import './apps/apps.css'

export default function App() {
  return (
    <LanguageProvider>
      <SettingsProvider>
        <DialogProvider>
          <XpIconDefs />
          <Session />
        </DialogProvider>
      </SettingsProvider>
    </LanguageProvider>
  )
}

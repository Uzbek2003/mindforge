import { Capacitor } from '@capacitor/core'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { migrateQuizNovaStorageKeys } from './utils/storageMigration'
import { isPlayPath, legalPathToScreen } from './utils/routes'

migrateQuizNovaStorageKeys()

if (Capacitor.isNativePlatform()) {
  document.documentElement.classList.add('native-app')
} else if (
  !isPlayPath(window.location.pathname) &&
  !legalPathToScreen(window.location.pathname)
) {
  document.documentElement.classList.add('site-landing')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

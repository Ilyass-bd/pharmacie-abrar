import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/figtree'
import '@fontsource/almarai/400.css'
import '@fontsource/almarai/700.css'
import { applyTheme, startsDark } from './theme.js'
import './styles.css'
import App from './App.jsx'

// Colours come from the settings file; set them before the first paint.
applyTheme(startsDark())

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)

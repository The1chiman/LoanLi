import { createRoot } from 'react-dom/client'
import App from './app/App.jsx'
import { applyTheme, loadTheme } from './lib/theme'
import './styles/index.css'

applyTheme(loadTheme()) // before the first draw, so there is no flash of the wrong theme
window.matchMedia('(prefers-color-scheme: dark)')
  .addEventListener('change', () => applyTheme(loadTheme()))

// Mount the React app into the empty #root element.
createRoot(document.getElementById('root')).render(<App />)

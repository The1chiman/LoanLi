import { createRoot } from 'react-dom/client'
import AdminApp from './AdminApp.jsx'
import { applyTheme, loadTheme } from '../lib/theme'
import '../styles/index.css'

applyTheme(loadTheme())
createRoot(document.getElementById('root')).render(<AdminApp />)

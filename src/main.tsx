import { createRoot } from 'react-dom/client'
import { CloudApp } from './CloudApp'
import { applyTheme } from './theme'
import './styles.css'

applyTheme()
createRoot(document.getElementById('root')!).render(<CloudApp />)

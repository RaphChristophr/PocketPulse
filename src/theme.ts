export type Theme = 'system' | 'light' | 'dark'

const preferenceKey = 'pocketpulse.theme'
const deviceTheme = window.matchMedia('(prefers-color-scheme: dark)')

function savedTheme(): Theme {
  try {
    const value = localStorage.getItem(preferenceKey)
    if (value === 'light' || value === 'dark') return value
  } catch { /* Use the device preference when storage is unavailable. */ }
  return 'system'
}

let theme = savedTheme()

export const getTheme = () => theme

export function applyTheme() {
  const root = document.documentElement
  root.dataset.theme = theme === 'system' ? (deviceTheme.matches ? 'dark' : 'light') : theme
  const canvas = getComputedStyle(root).getPropertyValue('--canvas').trim()
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', canvas)
}

export function setTheme(next: Theme) {
  theme = next
  try { localStorage.setItem(preferenceKey, theme) } catch { /* Continue for this session. */ }
  applyTheme()
}

deviceTheme.addEventListener('change', () => {
  if (theme === 'system') applyTheme()
})

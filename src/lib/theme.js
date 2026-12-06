export const ACCENTS = ['#9f521f', '#1f6f9f', '#2e7d4f', '#7a4bb3', '#b3365f', '#e2c275']

// Chooses black or white text, whichever is easier to read on the given color.
export function textOn(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? '#000000' : '#ffffff'
}

// Saved per device. Storage can be blocked, so failures are ignored.
export function loadTheme() {
  const fallback = { mode: 'system', accent: ACCENTS[0] }
  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem('theme')) }
  } catch {
    return fallback
  }
}

export function applyTheme(theme) {
  const dark = theme.mode === 'dark'
    || (theme.mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  const root = document.documentElement
  root.dataset.theme = dark ? 'dark' : 'light'
  root.style.setProperty('--color-primary', theme.accent)
  root.style.setProperty('--color-on-primary', textOn(theme.accent))
}

export function saveTheme(theme) {
  applyTheme(theme)
  try { localStorage.setItem('theme', JSON.stringify(theme)) } catch { /* applies until reload */ }
}

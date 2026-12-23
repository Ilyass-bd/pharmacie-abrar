import config from '../site.config.json'

/** The visitor's saved choice, otherwise the phone's own setting. */
export function startsDark() {
  try {
    const saved = localStorage.getItem('ph-theme')
    if (saved) return saved === 'dark'
  } catch { /* private browsing */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function applyTheme(dark) {
  const colors = dark ? config.darkColors : config.colors
  for (const [key, value] of Object.entries(colors)) document.documentElement.style.setProperty(`--${key}`, value)
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
  document.querySelector('meta[name="theme-color"]').content = colors.bg
}

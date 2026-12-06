import { useState } from 'react'
import { ACCENTS, loadTheme, saveTheme } from '../lib/theme'
import Icon from './Icon.jsx'

export function useTheme() {
  const [theme, setTheme] = useState(loadTheme)
  function change(part) {
    const next = { ...loadTheme(), ...part }
    setTheme(next)
    saveTheme(next)
  }
  return [theme, change]
}

export function Swatches({ theme, change }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {ACCENTS.map((accent) => (
        <button type="button" key={accent} aria-label={`Accent ${accent}`} aria-pressed={theme.accent === accent}
          onClick={() => change({ accent })} style={{ background: accent }}
          className="size-9 cursor-pointer rounded-full aria-pressed:ring-2 aria-pressed:ring-text aria-pressed:ring-offset-2 aria-pressed:ring-offset-surface" />
      ))}
      <label className="flex items-center gap-2">Custom
        <input type="color" value={theme.accent} onChange={(e) => change({ accent: e.target.value })} />
      </label>
    </div>
  )
}

// The palette button on the home page and dashboard.
export default function AccentPicker() {
  const [theme, change] = useTheme()
  return (
    <>
      <button type="button" popoverTarget="accent-menu" aria-label="Change accent color" className="icon-btn grid size-11 place-items-center">
        <Icon name="palette" />
      </button>
      <div id="accent-menu" popover="auto" className="menu w-64">
        <p className="mb-3 font-bold">Accent color</p>
        <Swatches theme={theme} change={change} />
      </div>
    </>
  )
}


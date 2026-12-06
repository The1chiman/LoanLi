import { Swatches, useTheme } from '../../components/AccentPicker.jsx'

export default function Appearance() {
  const [theme, change] = useTheme()
  return (
    <div className="space-y-4">
      <fieldset>
        <legend className="mb-1">Mode</legend>
        <div className="flex gap-2">
          {['light', 'dark', 'system'].map((mode) => (
            <button key={mode} aria-pressed={theme.mode === mode} onClick={() => change({ mode })}
              className="btn-soft capitalize aria-pressed:bg-primary aria-pressed:text-on-primary">
              {mode}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-1">Accent color</legend>
        <Swatches theme={theme} change={change} />
      </fieldset>
      <p className="text-sm text-muted">Saved on this device.</p>
    </div>
  )
}

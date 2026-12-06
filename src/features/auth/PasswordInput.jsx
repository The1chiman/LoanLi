import { useState } from 'react'
import { RULES } from './password'
import Icon from '../../components/Icon.jsx'

// A password box with show/hide. `showRules` adds a live checklist for new passwords.
export default function PasswordInput({ label = 'Password', showRules, ...props }) {
  const [visible, setVisible] = useState(false)
  const [value, setValue] = useState('')

  return (
    <div>
      <label className="block">{label}
        <span className="relative block">
          <input {...props} className="field pr-11" name="password" required
            type={visible ? 'text' : 'password'}
            onChange={(e) => {
              setValue(e.target.value)
              if (!e.target.value) setVisible(false)
            }} />
          {value && (
            <button type="button" onClick={() => setVisible(!visible)}
              aria-label={visible ? 'Hide password' : 'Show password'}
              className="icon-btn absolute top-1/2 right-1 -translate-y-1/2">
              <Icon name={visible ? 'visibility_off' : 'visibility'} />
            </button>
          )}
        </span>
      </label>
      {showRules && (
        <ul className="mt-1 text-sm">
          {RULES.map((rule) => (
            <li key={rule.label} className={rule.test(value) ? 'font-medium' : 'text-muted'}>
              {rule.test(value) ? '✓' : '○'} {rule.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

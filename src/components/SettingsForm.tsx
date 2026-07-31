import { useState, type FormEvent } from 'react'
import './SettingsForm.css'

type Settings = {
  displayName: string
  email: string
  theme: 'system' | 'light' | 'dark'
  language: string
  emailNotifications: boolean
  pushNotifications: boolean
}

const defaultSettings: Settings = {
  displayName: '',
  email: '',
  theme: 'system',
  language: 'en',
  emailNotifications: true,
  pushNotifications: false,
}

export default function SettingsForm() {
  const [settings, setSettings] = useState<Settings>(defaultSettings)
  const [saved, setSaved] = useState(false)

  function updateField<K extends keyof Settings>(key: K, value: Settings[K]) {
    setSettings((prev) => ({ ...prev, [key]: value }))
    setSaved(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved(true)
  }

  function handleReset() {
    setSettings(defaultSettings)
    setSaved(false)
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit}>
      <header className="settings-form__header">
        <h1>Settings</h1>
        <p>Manage your account preferences and notifications.</p>
      </header>

      <fieldset className="settings-form__section">
        <legend>Profile</legend>

        <label className="settings-form__field">
          <span>Display name</span>
          <input
            type="text"
            value={settings.displayName}
            onChange={(e) => updateField('displayName', e.target.value)}
            placeholder="Your name"
            autoComplete="name"
          />
        </label>

        <label className="settings-form__field">
          <span>Email</span>
          <input
            type="email"
            value={settings.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </label>
      </fieldset>

      <fieldset className="settings-form__section">
        <legend>Preferences</legend>

        <label className="settings-form__field">
          <span>Theme</span>
          <select
            value={settings.theme}
            onChange={(e) =>
              updateField('theme', e.target.value as Settings['theme'])
            }
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>

        <label className="settings-form__field">
          <span>Language</span>
          <select
            value={settings.language}
            onChange={(e) => updateField('language', e.target.value)}
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
          </select>
        </label>
      </fieldset>

      <fieldset className="settings-form__section">
        <legend>Notifications</legend>

        <label className="settings-form__checkbox">
          <input
            type="checkbox"
            checked={settings.emailNotifications}
            onChange={(e) =>
              updateField('emailNotifications', e.target.checked)
            }
          />
          <span>Email notifications</span>
        </label>

        <label className="settings-form__checkbox">
          <input
            type="checkbox"
            checked={settings.pushNotifications}
            onChange={(e) => updateField('pushNotifications', e.target.checked)}
          />
          <span>Push notifications</span>
        </label>
      </fieldset>

      <div className="settings-form__actions">
        <button type="button" className="settings-form__btn secondary" onClick={handleReset}>
          Reset
        </button>
        <button type="submit" className="settings-form__btn primary">
          Save changes
        </button>
      </div>

      {saved && (
        <p className="settings-form__status" role="status">
          Settings saved successfully.
        </p>
      )}
    </form>
  )
}

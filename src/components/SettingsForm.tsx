import { useState, type FormEvent } from 'react'
import {
  validateSettingsForm,
  type SettingsFormErrors,
  type SettingsFormValues,
} from '../validation'
import './SettingsForm.css'

const initialValues: SettingsFormValues = {
  fullName: '',
  email: '',
  password: '',
}

export default function SettingsForm() {
  const [values, setValues] = useState<SettingsFormValues>(initialValues)
  const [errors, setErrors] = useState<SettingsFormErrors>({})
  const [saved, setSaved] = useState(false)

  function handleChange(field: keyof SettingsFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setSaved(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = validateSettingsForm(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setSaved(true)
    }
  }

  return (
    <section className="settings-form">
      <h1>Settings</h1>
      <form className="settings-form__form" onSubmit={handleSubmit} noValidate>
        <div className="settings-form__field">
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(event) => handleChange('fullName', event.target.value)}
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
          />
          {errors.fullName && (
            <p id="fullName-error" className="settings-form__error" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="settings-form__field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => handleChange('email', event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="settings-form__error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="settings-form__field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={values.password}
            onChange={(event) => handleChange('password', event.target.value)}
            aria-invalid={errors.password ? true : undefined}
            aria-describedby={errors.password ? 'password-error' : undefined}
          />
          {errors.password && (
            <p id="password-error" className="settings-form__error" role="alert">
              {errors.password}
            </p>
          )}
        </div>

        <button type="submit" className="settings-form__submit">
          Save Settings
        </button>

        {saved && (
          <p className="settings-form__success" role="status">
            Settings saved.
          </p>
        )}
      </form>
    </section>
  )
}

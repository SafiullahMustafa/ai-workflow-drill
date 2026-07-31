export type SettingsFormValues = {
  fullName: string
  email: string
  password: string
}

export type SettingsFormErrors = Partial<
  Record<keyof SettingsFormValues, string>
>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateSettingsForm(
  values: SettingsFormValues,
): SettingsFormErrors {
  const errors: SettingsFormErrors = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.'
  }

  if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.'
  }

  return errors
}

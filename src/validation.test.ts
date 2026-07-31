import { validateSettingsForm } from './validation'

describe('validateSettingsForm', () => {
  it('returns no errors for valid values', () => {
    expect(
      validateSettingsForm({
        fullName: 'Jane Doe',
        email: 'jane@example.com',
        password: 'password123',
      }),
    ).toEqual({})
  })

  it('requires full name', () => {
    expect(
      validateSettingsForm({
        fullName: '   ',
        email: 'jane@example.com',
        password: 'password123',
      }),
    ).toEqual({ fullName: 'Full name is required.' })
  })

  it('requires a valid email', () => {
    expect(
      validateSettingsForm({
        fullName: 'Jane Doe',
        email: 'invalid',
        password: 'password123',
      }),
    ).toEqual({ email: 'Enter a valid email address.' })
  })

  it('requires password of at least 8 characters', () => {
    expect(
      validateSettingsForm({
        fullName: 'Jane Doe',
        email: 'jane@example.com',
        password: 'short',
      }),
    ).toEqual({ password: 'Password must be at least 8 characters.' })
  })
})

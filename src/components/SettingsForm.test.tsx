import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SettingsForm from './SettingsForm'

describe('SettingsForm', () => {
  it('renders labels for all fields', () => {
    render(<SettingsForm />)

    expect(screen.getByLabelText('Full Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Save Settings' }),
    ).toBeInTheDocument()
  })

  it('shows validation messages when submitted empty', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.click(screen.getByRole('button', { name: 'Save Settings' }))

    expect(screen.getByText('Full name is required.')).toBeInTheDocument()
    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument()
    expect(
      screen.getByText('Password must be at least 8 characters.'),
    ).toBeInTheDocument()
  })

  it('shows email error when email is invalid', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.type(screen.getByLabelText('Full Name'), 'Jane Doe')
    await user.type(screen.getByLabelText('Email'), 'not-an-email')
    await user.type(screen.getByLabelText('Password'), 'password123')
    await user.click(screen.getByRole('button', { name: 'Save Settings' }))

    expect(screen.queryByText('Full name is required.')).not.toBeInTheDocument()
    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument()
    expect(
      screen.queryByText('Password must be at least 8 characters.'),
    ).not.toBeInTheDocument()
  })

  it('shows password error when password is too short', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.type(screen.getByLabelText('Full Name'), 'Jane Doe')
    await user.type(screen.getByLabelText('Email'), 'jane@example.com')
    await user.type(screen.getByLabelText('Password'), 'short')
    await user.click(screen.getByRole('button', { name: 'Save Settings' }))

    expect(screen.queryByText('Full name is required.')).not.toBeInTheDocument()
    expect(
      screen.queryByText('Enter a valid email address.'),
    ).not.toBeInTheDocument()
    expect(
      screen.getByText('Password must be at least 8 characters.'),
    ).toBeInTheDocument()
  })

  it('shows success message on valid submit', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.type(screen.getByLabelText('Full Name'), 'Jane Doe')
    await user.type(screen.getByLabelText('Email'), 'jane@example.com')
    await user.type(screen.getByLabelText('Password'), 'password123')
    await user.click(screen.getByRole('button', { name: 'Save Settings' }))

    expect(screen.queryByText('Full name is required.')).not.toBeInTheDocument()
    expect(
      screen.queryByText('Enter a valid email address.'),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByText('Password must be at least 8 characters.'),
    ).not.toBeInTheDocument()
    expect(screen.getByText('Settings saved.')).toBeInTheDocument()
  })
})

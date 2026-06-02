import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App', () => {
  it('renders search view by default', () => {
    render(<App />)
    expect(screen.getByPlaceholderText(/doctor/i)).toBeInTheDocument()
  })

  it('renders Header', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /Career Pathways/i })).toBeInTheDocument()
  })

  it('shows dropdown results when typing a known career', async () => {
    render(<App />)
    await userEvent.type(screen.getByRole('textbox'), 'software')
    await waitFor(() => {
      expect(screen.getByText('Software Engineer')).toBeInTheDocument()
    })
  })

  it('shows career card when result is selected', async () => {
    render(<App />)
    await userEvent.type(screen.getByRole('textbox'), 'software')
    await waitFor(() => screen.getByText('Software Engineer'))
    await userEvent.click(screen.getByText('Software Engineer'))
    await waitFor(() => {
      expect(screen.getByText('Back to search')).toBeInTheDocument()
    })
  })

  it('returns to search view when back button clicked', async () => {
    render(<App />)
    await userEvent.type(screen.getByRole('textbox'), 'software')
    await waitFor(() => screen.getByText('Software Engineer'))
    await userEvent.click(screen.getByText('Software Engineer'))
    await waitFor(() => screen.getByText('Back to search'))
    await userEvent.click(screen.getByText('Back to search'))
    await waitFor(() => {
      expect(screen.getByPlaceholderText(/doctor/i)).toBeInTheDocument()
    })
  })

  it('shows no-results message for unrecognised career', async () => {
    render(<App />)
    await userEvent.type(screen.getByRole('textbox'), 'zzz')
    await waitFor(() => {
      expect(screen.getByText(/No career found for/i)).toBeInTheDocument()
    })
  })

  it('closes dropdown on Escape key', async () => {
    render(<App />)
    await userEvent.type(screen.getByRole('textbox'), 'software')
    await waitFor(() => screen.getByText('Software Engineer'))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => {
      expect(screen.queryByText('Software Engineer')).not.toBeInTheDocument()
    })
  })

  it('navigates back from career card on Escape key', async () => {
    render(<App />)
    await userEvent.type(screen.getByRole('textbox'), 'software')
    await waitFor(() => screen.getByText('Software Engineer'))
    await userEvent.click(screen.getByText('Software Engineer'))
    await waitFor(() => screen.getByText('Back to search'))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => {
      expect(screen.getByPlaceholderText(/doctor/i)).toBeInTheDocument()
    })
  })
})

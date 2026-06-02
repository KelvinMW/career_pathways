import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BackButton } from './BackButton'

describe('BackButton', () => {
  it('renders back to search label', () => {
    render(<BackButton onBack={vi.fn()} />)
    expect(screen.getByText('Back to search')).toBeInTheDocument()
  })

  it('calls onBack when clicked', async () => {
    const onBack = vi.fn()
    render(<BackButton onBack={onBack} />)
    await userEvent.click(screen.getByRole('button'))
    expect(onBack).toHaveBeenCalledOnce()
  })
})

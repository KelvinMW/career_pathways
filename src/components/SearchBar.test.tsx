import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchBar } from './SearchBar'

describe('SearchBar', () => {
  it('renders search input with placeholder', () => {
    render(<SearchBar value="" onChange={vi.fn()} />)
    expect(screen.getByPlaceholderText(/doctor/i)).toBeInTheDocument()
  })

  it('calls onChange with typed value', async () => {
    const onChange = vi.fn()
    render(<SearchBar value="" onChange={onChange} />)
    await userEvent.type(screen.getByRole('textbox'), 'eng')
    expect(onChange).toHaveBeenCalledTimes(3)
    expect(onChange).toHaveBeenNthCalledWith(1, 'e')
  })

  it('displays current value', () => {
    render(<SearchBar value="doctor" onChange={vi.fn()} />)
    expect(screen.getByDisplayValue('doctor')).toBeInTheDocument()
  })

  it('shows search icon', () => {
    render(<SearchBar value="" onChange={vi.fn()} />)
    expect(document.querySelector('svg')).toBeInTheDocument()
  })
})

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Header } from './Header'

describe('Header', () => {
  it('renders school name', () => {
    render(<Header />)
    expect(screen.getByText('Independent School')).toBeInTheDocument()
  })

  it('renders department title', () => {
    render(<Header />)
    expect(screen.getByText('IT Department – Career Pathways')).toBeInTheDocument()
  })

  it('has indigo background', () => {
    const { container } = render(<Header />)
    expect(container.firstChild).toHaveClass('bg-indigo-600')
  })
})

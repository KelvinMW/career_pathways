import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SubjectBadge } from './SubjectBadge'

describe('SubjectBadge', () => {
  it('renders CS label', () => {
    render(<SubjectBadge recommendation="CS" />)
    expect(screen.getByText('Computer Science 0478')).toBeInTheDocument()
  })

  it('renders ICT label', () => {
    render(<SubjectBadge recommendation="ICT" />)
    expect(screen.getByText('ICT 0417')).toBeInTheDocument()
  })

  it('renders Both label', () => {
    render(<SubjectBadge recommendation="Both" />)
    expect(screen.getByText('CS 0478 or ICT 0417')).toBeInTheDocument()
  })

  it('applies indigo classes for CS', () => {
    const { container } = render(<SubjectBadge recommendation="CS" />)
    expect(container.firstChild).toHaveClass('bg-indigo-700')
  })

  it('applies teal classes for ICT', () => {
    const { container } = render(<SubjectBadge recommendation="ICT" />)
    expect(container.firstChild).toHaveClass('bg-teal-600')
  })

  it('applies violet classes for Both', () => {
    const { container } = render(<SubjectBadge recommendation="Both" />)
    expect(container.firstChild).toHaveClass('bg-violet-600')
  })
})

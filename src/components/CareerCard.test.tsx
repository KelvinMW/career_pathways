import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CareerCard } from './CareerCard'
import type { Career } from '../data/careers'

const mockCareer: Career = {
  id: 'software-engineer',
  title: 'Software Engineer',
  aliases: ['programmer'],
  category: 'Technology',
  recommendation: 'CS',
  recommendationReason: 'CS teaches Python programming and algorithms — the exact foundations of software engineering.',
  skillsApplied: ['Python programming', 'Algorithm design'],
  pathway: {
    igcse: 'CS 0478',
    aLevel: 'Computer Science – Cambridge 9618',
    universityCourses: ['Computer Science', 'Software Engineering'],
    otherSubjects: ['Mathematics', 'Physics'],
  },
  description: 'Software engineers design and build applications.',
}

describe('CareerCard', () => {
  it('renders career title', () => {
    render(<CareerCard career={mockCareer} onBack={vi.fn()} />)
    expect(screen.getByText('Software Engineer')).toBeInTheDocument()
  })

  it('renders career description', () => {
    render(<CareerCard career={mockCareer} onBack={vi.fn()} />)
    expect(screen.getByText('Software engineers design and build applications.')).toBeInTheDocument()
  })

  it('renders category badge', () => {
    render(<CareerCard career={mockCareer} onBack={vi.fn()} />)
    expect(screen.getByText('Technology')).toBeInTheDocument()
  })

  it('renders recommendation reason', () => {
    render(<CareerCard career={mockCareer} onBack={vi.fn()} />)
    expect(screen.getByText(/CS teaches Python programming/i)).toBeInTheDocument()
  })

  it('renders subject badge', () => {
    render(<CareerCard career={mockCareer} onBack={vi.fn()} />)
    expect(screen.getByText('Computer Science 0478')).toBeInTheDocument()
  })

  it('renders skills', () => {
    render(<CareerCard career={mockCareer} onBack={vi.fn()} />)
    expect(screen.getByText('Python programming')).toBeInTheDocument()
    expect(screen.getByText('Algorithm design')).toBeInTheDocument()
  })

  it('renders other subjects', () => {
    render(<CareerCard career={mockCareer} onBack={vi.fn()} />)
    expect(screen.getByText('Mathematics')).toBeInTheDocument()
    expect(screen.getByText('Physics')).toBeInTheDocument()
  })

  it('calls onBack when back button clicked', async () => {
    const onBack = vi.fn()
    render(<CareerCard career={mockCareer} onBack={onBack} />)
    await userEvent.click(screen.getByText('Back to search'))
    expect(onBack).toHaveBeenCalledOnce()
  })
})

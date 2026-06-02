import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchDropdown } from './SearchDropdown'
import type { Career } from '../data/careers'

const mockCareers: Career[] = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    aliases: ['programmer'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason: 'CS teaches programming.',
    skillsApplied: ['Python'],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'CS 9618',
      universityCourses: ['Computer Science'],
      otherSubjects: ['Mathematics'],
    },
    description: 'Builds software.',
  },
  {
    id: 'web-designer',
    title: 'Web Designer',
    aliases: ['frontend'],
    category: 'Technology',
    recommendation: 'ICT',
    recommendationReason: 'ICT teaches HTML.',
    skillsApplied: ['HTML'],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'CS 9618',
      universityCourses: ['Web Design'],
      otherSubjects: ['Art & Design'],
    },
    description: 'Designs websites.',
  },
]

describe('SearchDropdown', () => {
  it('renders career titles', () => {
    render(<SearchDropdown results={mockCareers} query="web" onSelect={vi.fn()} />)
    expect(screen.getByText('Software Engineer')).toBeInTheDocument()
    expect(screen.getByText('Web Designer')).toBeInTheDocument()
  })

  it('renders category for each result', () => {
    render(<SearchDropdown results={mockCareers} query="web" onSelect={vi.fn()} />)
    expect(screen.getAllByText('Technology')).toHaveLength(2)
  })

  it('calls onSelect with career when clicked', async () => {
    const onSelect = vi.fn()
    render(<SearchDropdown results={mockCareers} query="web" onSelect={onSelect} />)
    await userEvent.click(screen.getByText('Web Designer'))
    expect(onSelect).toHaveBeenCalledWith(mockCareers[1])
  })

  it('shows no-results message when results empty and query >= 3 chars', () => {
    render(<SearchDropdown results={[]} query="xyz" onSelect={vi.fn()} />)
    expect(screen.getByText(/No career found for/i)).toBeInTheDocument()
    expect(screen.getByText(/"xyz"/i)).toBeInTheDocument()
  })

  it('does not show no-results message when query is less than 3 chars', () => {
    render(<SearchDropdown results={[]} query="xy" onSelect={vi.fn()} />)
    expect(screen.queryByText(/No career found/i)).not.toBeInTheDocument()
  })

  it('renders nothing when results empty and query is empty', () => {
    const { container } = render(<SearchDropdown results={[]} query="" onSelect={vi.fn()} />)
    expect(container.firstChild).toBeNull()
  })
})

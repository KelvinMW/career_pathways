import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PathwayTimeline } from './PathwayTimeline'

const pathway = {
  igcse: 'CS 0478',
  aLevel: 'Computer Science – Cambridge 9618',
  universityCourses: ['Computer Science', 'Software Engineering'],
  otherSubjects: [],
}

describe('PathwayTimeline', () => {
  it('renders S4–S5 step with igcse value', () => {
    render(<PathwayTimeline pathway={pathway} />)
    expect(screen.getByText('S4 – S5')).toBeInTheDocument()
    expect(screen.getByText('CS 0478')).toBeInTheDocument()
  })

  it('renders A Level step', () => {
    render(<PathwayTimeline pathway={pathway} />)
    expect(screen.getByText('A Level')).toBeInTheDocument()
    expect(screen.getByText('Computer Science – Cambridge 9618')).toBeInTheDocument()
  })

  it('renders university step with courses', () => {
    render(<PathwayTimeline pathway={pathway} />)
    expect(screen.getByText('University')).toBeInTheDocument()
    expect(screen.getByText('Computer Science')).toBeInTheDocument()
    expect(screen.getByText('Software Engineering')).toBeInTheDocument()
  })
})

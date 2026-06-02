import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { OtherSubjects } from './OtherSubjects'

describe('OtherSubjects', () => {
  it('renders all subject chips', () => {
    render(<OtherSubjects subjects={['Mathematics', 'Physics', 'Biology']} />)
    expect(screen.getByText('Mathematics')).toBeInTheDocument()
    expect(screen.getByText('Physics')).toBeInTheDocument()
    expect(screen.getByText('Biology')).toBeInTheDocument()
  })

  it('renders section heading', () => {
    render(<OtherSubjects subjects={['Mathematics']} />)
    expect(screen.getByText(/Other subjects that strengthen this path/i)).toBeInTheDocument()
  })
})

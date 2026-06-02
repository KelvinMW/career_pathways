import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SkillsList } from './SkillsList'

describe('SkillsList', () => {
  const skills = ['Python programming', 'Algorithm design', 'SQL queries']

  it('renders all skills', () => {
    render(<SkillsList skills={skills} subject="CS" />)
    expect(screen.getByText('Python programming')).toBeInTheDocument()
    expect(screen.getByText('Algorithm design')).toBeInTheDocument()
    expect(screen.getByText('SQL queries')).toBeInTheDocument()
  })

  it('renders section heading with CS subject label', () => {
    render(<SkillsList skills={skills} subject="CS" />)
    expect(screen.getByText(/Skills you will use from CS 0478/i)).toBeInTheDocument()
  })

  it('renders section heading with ICT subject label', () => {
    render(<SkillsList skills={['HTML', 'CSS']} subject="ICT" />)
    expect(screen.getByText(/Skills you will use from ICT 0417/i)).toBeInTheDocument()
  })

  it('renders section heading for Both', () => {
    render(<SkillsList skills={['HTML', 'Python']} subject="Both" />)
    expect(screen.getByText(/Skills you will use from CS 0478 & ICT 0417/i)).toBeInTheDocument()
  })
})

import { describe, it, expect } from 'vitest'
import { careers } from './careers'

describe('careers data', () => {
  it('has at least 28 entries', () => {
    expect(careers.length).toBeGreaterThanOrEqual(28)
  })

  it('every career has required fields', () => {
    careers.forEach((career) => {
      expect(career.id, `${career.title} missing id`).toBeTruthy()
      expect(career.title, `${career.id} missing title`).toBeTruthy()
      expect(career.aliases.length, `${career.id} needs aliases`).toBeGreaterThan(0)
      expect(career.category, `${career.id} missing category`).toBeTruthy()
      expect(['CS', 'ICT', 'Both']).toContain(career.recommendation)
      expect(career.recommendationReason.length, `${career.id} reason too short`).toBeGreaterThan(20)
      expect(career.skillsApplied.length, `${career.id} needs skills`).toBeGreaterThan(0)
      expect(career.pathway.igcse).toBeTruthy()
      expect(career.pathway.aLevel).toBeTruthy()
      expect(career.pathway.universityCourses.length).toBeGreaterThan(0)
      expect(career.pathway.otherSubjects.length).toBeGreaterThan(0)
      expect(career.description.length).toBeGreaterThan(20)
    })
  })

  it('all ids are unique', () => {
    const ids = careers.map((c) => c.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('all categories are from the approved list', () => {
    const validCategories = ['Technology', 'Healthcare', 'Business & Finance', 'Law & Government', 'Creative & Media', 'Engineering', 'Education', 'Science', 'Marine & Ocean', 'Hospitality & Tourism']
    careers.forEach((career) => {
      expect(validCategories).toContain(career.category)
    })
  })
})

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import type { Career } from '../data/careers'

const { mockSave, mockFrom, mockSet, mockHtml2pdf } = vi.hoisted(() => {
  const mockSave = vi.fn().mockResolvedValue(undefined)
  const mockFrom = vi.fn()
  const mockSet = vi.fn()
  const mockHtml2pdf = vi.fn()

  mockSet.mockReturnValue({ from: mockFrom, save: mockSave })
  mockFrom.mockReturnValue({ save: mockSave })
  mockHtml2pdf.mockReturnValue({ set: mockSet, from: mockFrom, save: mockSave })

  return { mockSave, mockFrom, mockSet, mockHtml2pdf }
})

vi.mock('html2pdf.js', () => ({ default: mockHtml2pdf }))

const mockCareer: Career = {
  id: 'software-engineer',
  title: 'Software Engineer',
  aliases: [],
  category: 'Technology',
  recommendation: 'CS',
  recommendationReason: 'reason',
  skillsApplied: [],
  pathway: {
    igcse: 'CS 0478',
    aLevel: 'CS A-Level',
    universityCourses: [],
    otherSubjects: [],
  },
  description: 'desc',
}

describe('useExportCard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockSave.mockResolvedValue(undefined)
    mockSet.mockReturnValue({ from: mockFrom, save: mockSave })
    mockFrom.mockReturnValue({ save: mockSave })
    mockHtml2pdf.mockReturnValue({ set: mockSet, from: mockFrom, save: mockSave })
    window.open = vi.fn()
  })

  it('isGenerating starts false', async () => {
    const { useExportCard } = await import('./useExportCard')
    const ref = { current: document.createElement('div') }
    const { result } = renderHook(() => useExportCard(ref, mockCareer))
    expect(result.current.isGenerating).toBe(false)
  })

  it('isGenerating true during generation, false after', async () => {
    const { useExportCard } = await import('./useExportCard')
    const ref = { current: document.createElement('div') }
    let resolveSave!: () => void
    mockSave.mockImplementation(
      () => new Promise<void>((resolve) => { resolveSave = resolve })
    )

    const { result } = renderHook(() => useExportCard(ref, mockCareer))

    let emailPromise!: Promise<void>
    act(() => { emailPromise = result.current.generateAndEmail() })
    expect(result.current.isGenerating).toBe(true)

    await act(async () => { resolveSave(); await emailPromise })
    expect(result.current.isGenerating).toBe(false)
  })

  it('opens mailto with CS subject label', async () => {
    const { useExportCard } = await import('./useExportCard')
    const ref = { current: document.createElement('div') }
    const { result } = renderHook(() => useExportCard(ref, mockCareer))
    await act(async () => { await result.current.generateAndEmail() })

    expect(window.open).toHaveBeenCalledOnce()
    const url = (window.open as ReturnType<typeof vi.fn>).mock.calls[0][0] as string
    expect(url).toContain('mailto:')
    expect(url).toContain('IT%20Career%20Pathway')
    expect(url).toContain('Computer%20Science%200478')
  })

  it('uses ICT label for ICT recommendation', async () => {
    const { useExportCard } = await import('./useExportCard')
    const ref = { current: document.createElement('div') }
    const ictCareer = { ...mockCareer, recommendation: 'ICT' as const }
    const { result } = renderHook(() => useExportCard(ref, ictCareer))
    await act(async () => { await result.current.generateAndEmail() })

    const url = (window.open as ReturnType<typeof vi.fn>).mock.calls[0][0] as string
    expect(url).toContain('ICT%200417')
  })

  it('uses combined label for Both recommendation', async () => {
    const { useExportCard } = await import('./useExportCard')
    const ref = { current: document.createElement('div') }
    const bothCareer = { ...mockCareer, recommendation: 'Both' as const }
    const { result } = renderHook(() => useExportCard(ref, bothCareer))
    await act(async () => { await result.current.generateAndEmail() })

    const url = (window.open as ReturnType<typeof vi.fn>).mock.calls[0][0] as string
    expect(url).toContain('CS%200478%20or%20ICT%200417')
  })

  it('print calls window.print', async () => {
    const { useExportCard } = await import('./useExportCard')
    const ref = { current: document.createElement('div') }
    window.print = vi.fn()
    const { result } = renderHook(() => useExportCard(ref, mockCareer))
    act(() => { result.current.print() })
    expect(window.print).toHaveBeenCalledOnce()
  })

  it('does nothing when cardRef.current is null', async () => {
    const { useExportCard } = await import('./useExportCard')
    const ref = { current: null }
    const { result } = renderHook(() => useExportCard(ref, mockCareer))
    await act(async () => { await result.current.generateAndEmail() })
    expect(mockHtml2pdf).not.toHaveBeenCalled()
    expect(window.open).not.toHaveBeenCalled()
  })
})

import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ShareActions } from './ShareActions'

describe('ShareActions', () => {
  it('renders Email pathway button', () => {
    render(<ShareActions onEmail={vi.fn()} onPrint={vi.fn()} isGenerating={false} />)
    expect(screen.getByText('Email pathway')).toBeInTheDocument()
  })

  it('renders Print pathway button', () => {
    render(<ShareActions onEmail={vi.fn()} onPrint={vi.fn()} isGenerating={false} />)
    expect(screen.getByText('Print pathway')).toBeInTheDocument()
  })

  it('email button shows Generating... when isGenerating', () => {
    render(<ShareActions onEmail={vi.fn()} onPrint={vi.fn()} isGenerating={true} />)
    expect(screen.getByText('Generating...')).toBeInTheDocument()
    expect(screen.queryByText('Email pathway')).not.toBeInTheDocument()
  })

  it('email button disabled when isGenerating', () => {
    render(<ShareActions onEmail={vi.fn()} onPrint={vi.fn()} isGenerating={true} />)
    expect(screen.getByRole('button', { name: /generating/i })).toBeDisabled()
  })

  it('email button enabled when not generating', () => {
    render(<ShareActions onEmail={vi.fn()} onPrint={vi.fn()} isGenerating={false} />)
    expect(screen.getByRole('button', { name: /email pathway/i })).not.toBeDisabled()
  })

  it('calls onEmail when email button clicked', async () => {
    const onEmail = vi.fn().mockResolvedValue(undefined)
    render(<ShareActions onEmail={onEmail} onPrint={vi.fn()} isGenerating={false} />)
    await userEvent.click(screen.getByRole('button', { name: /email pathway/i }))
    expect(onEmail).toHaveBeenCalledOnce()
  })

  it('calls onPrint when print button clicked', async () => {
    const onPrint = vi.fn()
    render(<ShareActions onEmail={vi.fn()} onPrint={onPrint} isGenerating={false} />)
    await userEvent.click(screen.getByRole('button', { name: /print pathway/i }))
    expect(onPrint).toHaveBeenCalledOnce()
  })

  it('container has data-no-print attribute', () => {
    const { container } = render(<ShareActions onEmail={vi.fn()} onPrint={vi.fn()} isGenerating={false} />)
    expect(container.querySelector('[data-no-print]')).toBeInTheDocument()
  })

  it('print button has data-no-print attribute', () => {
    render(<ShareActions onEmail={vi.fn()} onPrint={vi.fn()} isGenerating={false} />)
    expect(screen.getByRole('button', { name: /print pathway/i })).toHaveAttribute('data-no-print')
  })
})

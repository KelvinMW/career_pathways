import { Mail, Printer } from 'lucide-react'

interface Props {
  onEmail: () => Promise<void>
  onPrint: () => void
  isGenerating: boolean
}

export function ShareActions({ onEmail, onPrint, isGenerating }: Props) {
  return (
    <div className="mt-3 flex gap-3" data-no-print>
      <button
        type="button"
        onClick={onEmail}
        disabled={isGenerating}
        className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <Mail size={16} />
        {isGenerating ? 'Generating...' : 'Email pathway'}
      </button>

      <button
        type="button"
        onClick={onPrint}
        className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50 transition-colors"
        data-no-print
      >
        <Printer size={16} />
        Print pathway
      </button>
    </div>
  )
}

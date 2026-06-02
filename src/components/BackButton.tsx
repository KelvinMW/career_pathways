import { ArrowLeft } from 'lucide-react'

interface Props {
  onBack: () => void
}

export function BackButton({ onBack }: Props) {
  return (
    <button
      type="button"
      onClick={onBack}
      className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors focus:outline-none focus:underline"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      Back to search
    </button>
  )
}

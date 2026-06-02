import { ChevronRight } from 'lucide-react'
import type { Career } from '../data/careers'

interface Props {
  results: Career[]
  query: string
  onSelect: (career: Career) => void
}

export function SearchDropdown({ results, query, onSelect }: Props) {
  if (results.length === 0 && query.length < 3) return null
  if (results.length === 0) {
    return (
      <div className="mt-2 w-full max-w-xl rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
        <div className="px-4 py-6 text-center text-slate-500 text-sm">
          <p>
            No career found for <span className="font-semibold text-slate-700">"{query}"</span>
          </p>
          <p className="mt-1 text-slate-400">Try "doctor", "engineer" or "designer"</p>
        </div>
      </div>
    )
  }

  return (
    <ul
      role="listbox"
      aria-label="Career search results"
      className="mt-2 w-full max-w-xl rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden divide-y divide-slate-100"
    >
      {results.map((career) => (
        <li key={career.id} role="option" aria-selected="false">
          <button
            onClick={() => onSelect(career)}
            className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-indigo-50 transition-colors focus:outline-none focus:bg-indigo-50"
          >
            <div>
              <p className="text-sm font-semibold text-slate-900">{career.title}</p>
              <p className="text-xs text-slate-500 mt-0.5">{career.category}</p>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-400 flex-shrink-0" aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  )
}

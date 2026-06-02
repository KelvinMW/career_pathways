import { Monitor } from 'lucide-react'

export function Header() {
  return (
    <header className="bg-indigo-600 text-white px-6 py-4 flex items-center gap-3">
      <Monitor className="h-6 w-6 flex-shrink-0" aria-hidden="true" />
      <div>
        <p className="text-sm font-medium text-indigo-200">Independent School</p>
        <h1 className="text-lg font-semibold leading-tight">IT Department – Career Pathways</h1>
      </div>
    </header>
  )
}

import { useState, useEffect, useRef, useCallback } from 'react'
import Fuse from 'fuse.js'
import { careers, type Career } from './data/careers'
import { Header } from './components/Header'
import { SearchBar } from './components/SearchBar'
import { SearchDropdown } from './components/SearchDropdown'
import { CareerCard } from './components/CareerCard'

const fuse = new Fuse(careers, {
  keys: [
    { name: 'title', weight: 0.5 },
    { name: 'aliases', weight: 0.4 },
    { name: 'category', weight: 0.1 },
  ],
  threshold: 0.35,
  minMatchCharLength: 2,
  ignoreLocation: true,
})

export default function App() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Career[]>([])
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const selectedCareerRef = useRef<Career | null>(null)

  useEffect(() => {
    if (query.length < 3) {
      setResults([])
      return
    }
    const found = fuse.search(query).slice(0, 6).map((r) => r.item)
    setResults(found)
  }, [query])

  const handleBack = useCallback(() => {
    setSelectedCareer(null)
    selectedCareerRef.current = null
  }, [])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setResults([])
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key !== 'Escape') return
      if (selectedCareerRef.current) handleBack()
      else setResults([])
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [handleBack])

  function handleSelect(career: Career) {
    setSelectedCareer(career)
    selectedCareerRef.current = career
    setQuery('')
    setResults([])
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      <Header />

      <main className="flex flex-1 flex-col items-center px-4 py-12">
        {selectedCareer ? (
          <CareerCard career={selectedCareer} onBack={handleBack} />
        ) : (
          <div className="w-full max-w-xl flex flex-col items-center gap-2" ref={containerRef}>
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-6">
              What career are you interested in?
            </h2>
            <SearchBar value={query} onChange={setQuery} />
            <SearchDropdown results={results} query={query} onSelect={handleSelect} />
          </div>
        )}
      </main>
    </div>
  )
}

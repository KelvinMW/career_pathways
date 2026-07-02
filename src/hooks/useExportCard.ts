import { useState } from 'react'
import type { RefObject } from 'react'
import html2pdf from 'html2pdf.js'
import type { Career, SubjectRecommendation } from '../data/careers'

const subjectLabels: Record<SubjectRecommendation, string> = {
  CS: 'Computer Science 0478',
  ICT: 'ICT 0417',
  Both: 'CS 0478 or ICT 0417',
}

export function useExportCard(
  cardRef: RefObject<HTMLDivElement | null>,
  career: Career
): {
  generateAndEmail: () => Promise<void>
  print: () => void
  isGenerating: boolean
} {
  const [isGenerating, setIsGenerating] = useState(false)

  async function generateAndEmail() {
    if (!cardRef.current) return
    setIsGenerating(true)
    try {
      await html2pdf()
        .set({
          filename: `it-career-pathway-${career.id}.pdf`,
          margin: 10,
          image: { type: 'jpeg', quality: 0.95 },
          html2canvas: { scale: 2 },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        })
        .from(cardRef.current)
        .save()
    } finally {
      setIsGenerating(false)
    }

    const subjectLabel = subjectLabels[career.recommendation]
    const body = encodeURIComponent(
      `Hi,\n\nPlease find my IT career pathway PDF in your Downloads folder.\n\nCareer: ${career.title}\nRecommended subject: ${subjectLabel}\n\n— Independent School IT Department`
    )
    const subject = encodeURIComponent(`IT Career Pathway – ${career.title}`)
    window.open(`mailto:?subject=${subject}&body=${body}`)
  }

  function print() {
    window.print()
  }

  return { generateAndEmail, print, isGenerating }
}

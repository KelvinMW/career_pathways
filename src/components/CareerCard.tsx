import { useRef } from 'react'
import type { Career } from '../data/careers'
import { BackButton } from './BackButton'
import { SubjectBadge } from './SubjectBadge'
import { SkillsList } from './SkillsList'
import { PathwayTimeline } from './PathwayTimeline'
import { OtherSubjects } from './OtherSubjects'
import { ShareActions } from './ShareActions'
import { useExportCard } from '../hooks/useExportCard'

interface Props {
  career: Career
  onBack: () => void
}

export function CareerCard({ career, onBack }: Props) {
  const cardRef = useRef<HTMLDivElement>(null)
  const { generateAndEmail, print, isGenerating } = useExportCard(cardRef, career)

  return (
    <div className="animate-fade-in w-full max-w-2xl">
      <div data-no-print>
        <BackButton onBack={onBack} />
      </div>

      <div ref={cardRef} className="mt-4 rounded-2xl bg-white shadow-lg border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="border-b border-slate-100 px-6 py-5">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-2xl font-bold text-slate-900">{career.title}</h2>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 flex-shrink-0 mt-1">
              {career.category}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{career.description}</p>
        </div>

        <div className="px-6 py-5 space-y-6">
          {/* Recommendation */}
          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">
              Recommended IT subject
            </h3>
            <div className="flex flex-col gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
              <SubjectBadge recommendation={career.recommendation} />
              <p className="text-sm text-slate-700 leading-relaxed">{career.recommendationReason}</p>
            </div>
          </section>

          {/* Skills */}
          <SkillsList skills={career.skillsApplied} subject={career.recommendation} />

          {/* Pathway */}
          <PathwayTimeline pathway={career.pathway} />

          {/* Other subjects */}
          <OtherSubjects subjects={career.pathway.otherSubjects} />
        </div>
      </div>

      <ShareActions onEmail={generateAndEmail} onPrint={print} isGenerating={isGenerating} />
    </div>
  )
}

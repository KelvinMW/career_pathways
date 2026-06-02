import { ChevronRight, GraduationCap } from 'lucide-react'
import type { Career } from '../data/careers'

interface Props {
  pathway: Career['pathway']
}

interface StepProps {
  label: string
  content: string | string[]
}

function Step({ label, content }: StepProps) {
  return (
    <div className="flex flex-col min-w-0">
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-1">{label}</span>
      {Array.isArray(content) ? (
        <ul className="space-y-0.5">
          {content.map((item) => (
            <li key={item} className="text-sm font-medium text-slate-800">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <span className="text-sm font-medium text-slate-800">{content}</span>
      )}
    </div>
  )
}

export function PathwayTimeline({ pathway }: Props) {
  return (
    <section>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3 flex items-center gap-2">
        <GraduationCap className="h-4 w-4" aria-hidden="true" />
        Your pathway
      </h3>
      <div className="flex flex-wrap items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
        <Step label="S4 – S5" content={pathway.igcse} />
        <ChevronRight className="h-4 w-4 text-slate-300 mt-5 flex-shrink-0" aria-hidden="true" />
        <Step label="A Level" content={pathway.aLevel} />
        <ChevronRight className="h-4 w-4 text-slate-300 mt-5 flex-shrink-0" aria-hidden="true" />
        <Step label="University" content={pathway.universityCourses} />
      </div>
    </section>
  )
}

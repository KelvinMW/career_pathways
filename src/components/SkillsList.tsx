import { CheckCircle } from 'lucide-react'
import type { SubjectRecommendation } from '../data/careers'

const subjectLabel: Record<SubjectRecommendation, string> = {
  CS: 'CS 0478',
  ICT: 'ICT 0417',
  Both: 'CS 0478 & ICT 0417',
}

interface Props {
  skills: string[]
  subject: SubjectRecommendation
}

export function SkillsList({ skills, subject }: Props) {
  return (
    <section>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">
        Skills you will use from {subjectLabel[subject]}
      </h3>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {skills.map((skill) => (
          <li key={skill} className="flex items-start gap-2 text-sm text-slate-700">
            <CheckCircle className="h-4 w-4 text-indigo-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}

import type { SubjectRecommendation } from '../data/careers'

const config: Record<SubjectRecommendation, { label: string; className: string }> = {
  CS: {
    label: 'Computer Science 0478',
    className: 'bg-indigo-700 text-white',
  },
  ICT: {
    label: 'ICT 0417',
    className: 'bg-teal-600 text-white',
  },
  Both: {
    label: 'CS 0478 or ICT 0417',
    className: 'bg-violet-600 text-white',
  },
}

interface Props {
  recommendation: SubjectRecommendation
}

export function SubjectBadge({ recommendation }: Props) {
  const { label, className } = config[recommendation]
  return (
    <span className={`inline-block rounded-full px-4 py-1 text-sm font-semibold ${className}`}>
      {label}
    </span>
  )
}

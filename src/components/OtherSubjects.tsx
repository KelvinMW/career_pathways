interface Props {
  subjects: string[]
}

export function OtherSubjects({ subjects }: Props) {
  return (
    <section>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">
        Other subjects that strengthen this path
      </h3>
      <div className="flex flex-wrap gap-2">
        {subjects.map((subject) => (
          <span
            key={subject}
            className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700"
          >
            {subject}
          </span>
        ))}
      </div>
    </section>
  )
}

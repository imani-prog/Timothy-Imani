import { Briefcase, Calendar } from 'lucide-react'
import { experience } from '../../data/experienceData'

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-5 sm:px-8 font-serif">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-semibold uppercase tracking-wider text-orange-700">
            Experience
          </h2>
          <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Where I've Worked &amp; Contributed
          </h3>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="absolute left-4.75 top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-800" />

          <ol aria-label="Professional experience" className="space-y-8">
            {experience.map((job) => (
              <li key={job.company} className="relative pl-14">
                <div className="absolute left-0 top-1 w-10 h-10 flex items-center justify-center">
                  <Briefcase size={24} className="text-orange-700" aria-hidden="true" />
                </div>

                <article className="">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-lg font-semibold text-slate-900">
                      {job.role}
                    </h4>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                      <Calendar size={13} aria-hidden="true" />
                      {job.period}
                    </span>
                  </div>

                  <div className="mt-1 mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="font-medium text-orange-700 dark:text-orange-400">
                      {job.company}
                    </p>
                    {job.location && (
                      <p className="text-xs sm:text-sm text-slate-500">
                        {job.location}
                      </p>
                    )}
                  </div>

                  <ul className="space-y-2.5">
                    {job.points.map((point) => (
                      <li
                        key={point}
                        className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex gap-2.5"
                      >
                        <span aria-hidden="true" className="mt-2 w-1 h-1 rounded-full bg-orange-400 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
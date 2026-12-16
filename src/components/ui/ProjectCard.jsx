import { ExternalLink } from 'lucide-react'

export default function ProjectCard({ project }) {
  const {
    name,
    category,
    image,
    techStack,
    overview,
    highlights,
    status,
    liveUrl,
    githubUrl,
  } = project

  return (
    <article className="bg-white border border-slate-200  overflow-hidden flex flex-col hover:shadow-lg transition-shadow">
      <img
        src={image}
        alt={`${name} project preview`}
        className="w-full h-48 object-cover"
        loading="lazy"
        decoding="async"
      />

      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-2">
          {category && (
            <span className="text-xs font-semibold uppercase tracking-wide text-orange-700">
              {category}
            </span>
          )}
          {status && (
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
              {status}
            </span>
          )}
        </div>

        <h4 className="font-semibold text-lg text-slate-900">
          {name}
        </h4>

        <div className="mt-4">
          <h5 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Overview
          </h5>
          <p className="mt-1 text-sm text-slate-600 leading-relaxed">
            {overview}
          </p>
        </div>

        {highlights?.length > 0 && (
          <div className="mt-4">
            <h5 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Key capabilities
            </h5>
            <ul className="mt-2 space-y-1.5">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2 text-sm text-slate-600 leading-relaxed">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-600" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        )}

        {techStack?.length > 0 && (
          <div className="mt-4">
            <h5 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Built with
            </h5>
            <div className="flex flex-wrap gap-2 mt-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-gray-100 text-orange-700 font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-4 mt-5">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-orange-700 hover:underline"
            >
              <ExternalLink size={15} />
              {status ? 'View landing page' : 'View project'}
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-orange-700 hover:underline"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                alt=""
                aria-hidden="true"
                className="w-4 h-4 object-contain"
              />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
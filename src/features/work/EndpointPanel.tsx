import type { ApiProject, Endpoint } from '@/data/projects';
import { t } from '@/i18n/t';

const methodColors: Record<Endpoint['method'], string> = {
  GET: 'text-tea',
  POST: 'text-glow',
};

interface EndpointPanelProps {
  project: ApiProject;
}

export const EndpointPanel = ({ project }: EndpointPanelProps) => (
  <figure className="relative isolate flex flex-col rounded-xl bg-night ring-1 ring-snow/10 lg:col-span-5 lg:aspect-video">
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 rounded-xl bg-radial-[at_100%_0%] from-glow/15 to-transparent to-60%"
    />
    <figcaption className="flex items-center justify-between gap-4 border-b border-snow/10 px-4 py-3 text-sm text-mist sm:px-6">
      <span>{t('work.endpoints')}</span>
      <code className="font-mono text-snow">{project.base}</code>
    </figcaption>
    <ul className="flex flex-1 flex-col justify-center gap-2.5 px-4 py-5 font-mono text-xs sm:px-6 sm:text-sm">
      {project.endpoints.map((endpoint) => (
        <li key={`${endpoint.method} ${endpoint.path}`} className="flex gap-4">
          <span
            className={`w-10 shrink-0 font-semibold ${methodColors[endpoint.method]}`}
          >
            {endpoint.method}
          </span>
          <span className="text-snow">
            {endpoint.path.split(/(?=\/)/).map((segment) => (
              <span
                key={segment}
                className={segment.startsWith('/:') ? 'text-mist' : undefined}
              >
                {segment}
              </span>
            ))}
          </span>
        </li>
      ))}
    </ul>
  </figure>
);

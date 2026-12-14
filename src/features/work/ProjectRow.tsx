import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';

import { TechList } from '@/components/TechList';
import type { Project } from '@/data/projects';
import { t } from '@/i18n/t';
import { EndpointPanel } from './EndpointPanel';

interface ProjectRowProps {
  project: Project;
}

export const ProjectRow = ({ project }: ProjectRowProps) => (
  <article
    aria-labelledby={`${project.id}-name`}
    className="grid gap-6 lg:grid-cols-8 lg:gap-8"
  >
    {project.kind === 'app' ? (
      <a
        href={project.live}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="group block overflow-hidden rounded-xl ring-1 ring-snow/10 lg:col-span-5"
      >
        <img
          src={project.image}
          alt={t('work.screenshot', {
            name: project.name,
          })}
          loading="lazy"
          decoding="async"
          className="aspect-video w-full object-cover object-top transition-transform duration-700 ease-dawn group-hover:scale-[1.03]"
        />
      </a>
    ) : (
      <EndpointPanel project={project} />
    )}

    <div className="lg:col-span-3 lg:pt-2">
      <h3
        id={`${project.id}-name`}
        className="font-display text-3xl font-bold tracking-tight text-snow"
      >
        {project.name}
      </h3>
      <p className="mt-3 max-w-[60ch] leading-relaxed text-mist">
        {t(project.summary)}
      </p>
      <TechList
        items={project.stack}
        className="mt-4 text-sm leading-relaxed text-mist"
      />
      <ul className="mt-6 flex flex-col gap-3">
        {project.kind === 'app' && (
          <li>
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="link-underline inline-flex items-center gap-2 text-snow"
            >
              <FaArrowUpRightFromSquare
                aria-hidden="true"
                className="size-3.5 text-glow"
              />
              {t('work.live')}
              <span className="sr-only">{t('site.newTab')}</span>
            </a>
          </li>
        )}
        <li>
          <a
            href={project.source}
            target="_blank"
            rel="noreferrer"
            className="link-underline inline-flex items-center gap-2 text-snow"
          >
            <FaGithub aria-hidden="true" className="size-4 text-glow" />
            {t('work.source')}
            <span className="sr-only">{t('site.newTab')}</span>
          </a>
        </li>
      </ul>
    </div>
  </article>
);

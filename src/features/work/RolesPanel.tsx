import type { AppProject } from '@/data/projects';
import { t } from '@/i18n/t';

interface RolesPanelProps {
  project: AppProject;
}

export const RolesPanel = ({ project }: RolesPanelProps) => (
  <figure className="relative isolate flex flex-col rounded-xl bg-night ring-1 ring-snow/10 lg:col-span-5 lg:aspect-video">
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 rounded-xl bg-radial-[at_100%_0%] from-tea/15 to-transparent to-60%"
    />
    <figcaption className="border-b border-snow/10 px-4 py-3 text-sm text-mist sm:px-6">
      {t('work.roles')}
    </figcaption>
    <dl className="flex flex-1 flex-col justify-center gap-4 px-4 py-5 text-sm sm:px-6 sm:text-base">
      {project.roles.map((role) => (
        <div
          key={role.id}
          className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-4"
        >
          <dt className="font-mono font-semibold text-tea">{t(role.name)}</dt>
          <dd className="text-snow">{t(role.can)}</dd>
        </div>
      ))}
    </dl>
  </figure>
);

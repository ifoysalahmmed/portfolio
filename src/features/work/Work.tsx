import { Section } from '@/components/Section';
import { projects } from '@/data/projects';
import { t } from '@/i18n/t';
import { ProjectRow } from './ProjectRow';

export const Work = () => (
  <Section id="work" title={t('work.title')} intro={t('work.intro')}>
    <div className="flex flex-col gap-20">
      {projects.map((project) => (
        <ProjectRow key={project.id} project={project} />
      ))}
    </div>
  </Section>
);

import { Section } from '@/components/Section';
import { jobs } from '@/data/experience';
import { t } from '@/i18n/t';
import { JobEntry } from './JobEntry';

export const Experience = () => (
  <Section
    id="experience"
    title={t('experience.title')}
    intro={t('experience.intro')}
  >
    <div className="flex flex-col gap-20">
      {jobs.map((job) => (
        <JobEntry key={job.id} job={job} />
      ))}
    </div>
  </Section>
);

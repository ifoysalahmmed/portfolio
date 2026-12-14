import { Section } from '@/components/Section';
import { TechList } from '@/components/TechList';
import { skillGroups } from '@/data/skills';
import { t } from '@/i18n/t';

export const Skills = () => (
  <Section id="skills" title={t('skills.title')} intro={t('skills.intro')}>
    <div className="divide-y divide-snow/10 border-y border-snow/10">
      {skillGroups.map((group) => (
        <div
          key={group.id}
          className="grid gap-2 py-6 lg:grid-cols-[12rem_1fr] lg:items-baseline lg:gap-8"
        >
          <h3 className="font-display text-lg font-semibold text-glow">
            {t(group.title)}
          </h3>
          <TechList items={group.skills} className="text-lg leading-relaxed" />
        </div>
      ))}
    </div>
  </Section>
);

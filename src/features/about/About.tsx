import portrait from '@/assets/portrait.jpg';
import { Section } from '@/components/Section';
import { t, type MessageKey } from '@/i18n/t';

interface Fact {
  id: string;
  label: MessageKey;
  value: MessageKey;
}

const facts: readonly Fact[] = [
  {
    id: 'studied',
    label: 'about.studied',
    value: 'about.studiedValue',
  },
  {
    id: 'based-in',
    label: 'about.basedIn',
    value: 'site.location',
  },
  {
    id: 'builds-with',
    label: 'about.buildsWith',
    value: 'about.buildsWithValue',
  },
];

export const About = () => (
  <Section id="about" title={t('about.title')} intro={t('about.intro')}>
    <div className="grid gap-10 sm:grid-cols-[1fr_13rem] sm:items-start lg:grid-cols-[1fr_15rem]">
      <div className="max-w-[60ch] space-y-5 text-lg leading-relaxed">
        <p>{t('about.first')}</p>
        <p className="text-mist">{t('about.second')}</p>

        <dl className="mt-10 divide-y divide-snow/10 border-y border-snow/10">
          {facts.map((fact) => (
            <div
              key={fact.id}
              className="grid gap-1 py-4 text-base sm:grid-cols-[8rem_1fr] sm:gap-4"
            >
              <dt className="text-mist">{t(fact.label)}</dt>
              <dd>{t(fact.value)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <figure className="order-first w-44 sm:order-none sm:w-full">
        <div className="overflow-hidden rounded-t-full rounded-b-2xl bg-glow">
          <img
            src={portrait}
            alt={t('about.portrait')}
            width={640}
            height={800}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover object-top mix-blend-multiply grayscale contrast-125"
          />
        </div>
      </figure>
    </div>
  </Section>
);

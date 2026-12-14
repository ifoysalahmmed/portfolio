import type { MessageKey } from '@/i18n/t';

export interface SkillGroup {
  id: string;
  title: MessageKey;
  skills: readonly string[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    id: 'languages',
    title: 'skills.languages',
    skills: ['TypeScript', 'JavaScript (ES6+)', 'SQL'],
  },
  {
    id: 'backend',
    title: 'skills.backend',
    skills: [
      'Node.js',
      'Express.js',
      'Bun',
      'REST APIs',
      'JWT',
      'Passport',
      'RBAC',
      'Zod',
      'Redis',
    ],
  },
  {
    id: 'frontend',
    title: 'skills.frontend',
    skills: [
      'React 19',
      'Vite',
      'TanStack Query',
      'Zustand',
      'React Hook Form',
      'Tailwind CSS',
      'shadcn/ui',
      'Leaflet',
    ],
  },
  {
    id: 'databases',
    title: 'skills.databases',
    skills: ['PostgreSQL', 'MongoDB (Mongoose)', 'SQLite', 'Elasticsearch'],
  },
  {
    id: 'devops',
    title: 'skills.devops',
    skills: [
      'Linux',
      'Docker',
      'Prometheus',
      'Grafana',
      'Alertmanager',
      'Git',
      'GitHub',
      'GitLab',
      'Vercel',
    ],
  },
  {
    id: 'testing',
    title: 'skills.testing',
    skills: [
      'Unit testing (bun test)',
      'Postman',
      'API and regression testing',
      'Selenium (basic)',
    ],
  },
];

import type { MessageKey } from '@/i18n/t';

export interface Highlight {
  id: string;
  title: MessageKey;
  body: MessageKey;
  stack: readonly string[];
  ongoing?: boolean;
}

export interface Job {
  id: string;
  role: MessageKey;
  company: string;
  place: MessageKey;
  start: string;
  summary: MessageKey;
  highlights: readonly Highlight[];
}

export const jobs: readonly Job[] = [
  {
    id: 'easytrax',
    role: 'experience.easytrax.role',
    company: 'Easytrax World',
    place: 'site.location',
    start: '2024-07',
    summary: 'experience.easytrax.summary',
    highlights: [
      {
        id: 'admin-dashboard',
        title: 'experience.dashboard.title',
        body: 'experience.dashboard.body',
        stack: ['React 19', 'TypeScript', 'TanStack Query', 'Zustand', 'Zod'],
      },
      {
        id: 'track-repair',
        title: 'experience.trackRepair.title',
        body: 'experience.trackRepair.body',
        stack: [
          'Node.js',
          'Leaflet',
          'OSRM',
          'Elasticsearch',
          'PostgreSQL',
          'MongoDB',
        ],
      },
      {
        id: 'monitoring',
        title: 'experience.monitoring.title',
        body: 'experience.monitoring.body',
        stack: ['Prometheus', 'Grafana', 'Alertmanager'],
      },
      {
        id: 'geocoding',
        title: 'experience.geocoding.title',
        body: 'experience.geocoding.body',
        stack: ['Node.js', 'TypeScript', 'Express 5', 'MongoDB'],
        ongoing: true,
      },
      {
        id: 'installer-app',
        title: 'experience.installer.title',
        body: 'experience.installer.body',
        stack: ['Bun', 'SQLite', 'React'],
      },
      {
        id: 'operations',
        title: 'experience.operations.title',
        body: 'experience.operations.body',
        stack: ['Linux', 'Docker', 'Postman'],
      },
    ],
  },
];

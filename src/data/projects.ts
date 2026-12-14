import type { MessageKey } from '@/i18n/t';

export interface Role {
  id: string;
  name: MessageKey;
  can: MessageKey;
}

export interface Endpoint {
  method: 'GET' | 'POST';
  path: string;
}

interface ProjectBase {
  id: string;
  name: string;
  summary: MessageKey;
  stack: readonly string[];
  source: string;
}

export interface AppProject extends ProjectBase {
  kind: 'app';
  roles: readonly Role[];
  live: string;
}

export interface ApiProject extends ProjectBase {
  kind: 'api';
  base: string;
  endpoints: readonly Endpoint[];
}

export type Project = AppProject | ApiProject;

export const projects: readonly Project[] = [
  {
    id: 'tour-api',
    kind: 'api',
    name: 'Tour Management API',
    summary: 'work.tourApi',
    stack: [
      'TypeScript',
      'Node.js',
      'Express 5',
      'MongoDB',
      'Redis',
      'Zod',
      'Passport',
      'SSLCommerz',
    ],
    source: 'https://github.com/ifoysalahmmed/tour-management-system-backend',
    base: '/api/v1',
    endpoints: [
      {
        method: 'POST',
        path: '/auth/login',
      },
      {
        method: 'POST',
        path: '/otp/verify',
      },
      {
        method: 'GET',
        path: '/tour/:slug',
      },
      {
        method: 'POST',
        path: '/booking',
      },
      {
        method: 'GET',
        path: '/payment/invoice/:paymentId',
      },
      {
        method: 'GET',
        path: '/stats/bookings',
      },
    ],
  },
  {
    id: 'crown-art',
    kind: 'app',
    name: 'Crown Art',
    summary: 'work.crownArt',
    stack: ['React', 'TanStack Query', 'Express', 'MongoDB', 'Stripe', 'JWT'],
    source: 'https://github.com/ifoysalahmmed/crown-art-client',
    roles: [
      {
        id: 'student',
        name: 'work.crownArt.student',
        can: 'work.crownArt.studentCan',
      },
      {
        id: 'instructor',
        name: 'work.crownArt.instructor',
        can: 'work.crownArt.instructorCan',
      },
      {
        id: 'admin',
        name: 'work.crownArt.admin',
        can: 'work.crownArt.adminCan',
      },
    ],
    live: 'https://crown-art-client.web.app/',
  },
];

import type { EntityFilter } from '@/types';

/** Query key factory TanStack Query untuk fitur careers. */
export const careerKeys = {
  all: ['careers'] as const,
  jobs: (entity: EntityFilter) => [...careerKeys.all, 'jobs', entity] as const,
  statuses: () => [...careerKeys.all, 'status'] as const,
  status: (query: string) => [...careerKeys.statuses(), query] as const,
};

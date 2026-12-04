import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { EntityFilter } from '@/types';
import { careersService } from '../services/careersService';
import { careerKeys } from './careerKeys';

export function useJobs(entity: EntityFilter) {
  return useQuery({
    queryKey: careerKeys.jobs(entity),
    queryFn: () => careersService.getJobs(entity),
    placeholderData: keepPreviousData,
  });
}

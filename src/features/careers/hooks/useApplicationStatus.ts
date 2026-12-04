import { useQuery } from '@tanstack/react-query';
import { careersService } from '../services/careersService';
import { careerKeys } from './careerKeys';

export function useApplicationStatus(query: string) {
  const normalized = query.trim().toUpperCase();

  return useQuery({
    queryKey: careerKeys.status(normalized),
    queryFn: () => careersService.getApplicationStatus(normalized),
    enabled: normalized.length > 0,
    staleTime: 0,
  });
}

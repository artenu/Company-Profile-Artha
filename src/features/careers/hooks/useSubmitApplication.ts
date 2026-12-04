import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { ApplicantStatus, ApplicationPayload } from '@/types';
import { careersService } from '../services/careersService';
import { careerKeys } from './careerKeys';

export function useSubmitApplication(options?: { onSuccess?: (result: ApplicantStatus) => void }) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ApplicationPayload) => careersService.submitApplication(payload),
    onSuccess: async (result) => {
      await queryClient.invalidateQueries({ queryKey: careerKeys.statuses() });
      options?.onSuccess?.(result);
    },
  });
}

import { useMutation } from '@tanstack/react-query';
import type { LoginPayload, LoginResponse } from '@/types';
import { authService } from '../services/authService';

export function useLogin(options?: { onSuccess?: (result: LoginResponse) => void }) {
  return useMutation({
    mutationFn: (payload: LoginPayload) => authService.loginSso(payload),
    onSuccess: (result) => options?.onSuccess?.(result),
  });
}

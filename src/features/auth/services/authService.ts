import { apiFetch } from '@/lib/apiFetch';
import type { LoginPayload, LoginResponse } from '@/types';

export const authService = {
  loginSso(payload: LoginPayload): Promise<LoginResponse> {
    return apiFetch<LoginResponse>('/auth/sso/login', { method: 'POST', body: payload });
  },
};

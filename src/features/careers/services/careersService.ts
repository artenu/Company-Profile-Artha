import { apiFetch, isNotFound } from '@/lib/apiFetch';
import type { ApplicantStatus, ApplicationPayload, EntityFilter, Job } from '@/types';

export const careersService = {
  getJobs(entity: EntityFilter = 'ALL'): Promise<Job[]> {
    return apiFetch<Job[]>('/careers/jobs', { params: { entity: entity === 'ALL' ? undefined : entity } });
  },

  /** Cari status lamaran berdasarkan nomor registrasi / nama. Mengembalikan `null` bila tidak ditemukan. */
  async getApplicationStatus(query: string): Promise<ApplicantStatus | null> {
    try {
      return await apiFetch<ApplicantStatus>('/careers/applications/status', { params: { q: query } });
    } catch (error) {
      if (isNotFound(error)) return null;
      throw error;
    }
  },

  submitApplication(payload: ApplicationPayload): Promise<ApplicantStatus> {
    return apiFetch<ApplicantStatus>('/careers/applications', { method: 'POST', body: payload });
  },
};

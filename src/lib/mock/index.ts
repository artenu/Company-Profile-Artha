/**
 * Mock API lokal — menggantikan backend selama belum tersedia.
 * Aktif bila `VITE_USE_MOCK_API` tidak bernilai `false` (lihat `.env.example`).
 * Endpoint di sini harus mengikuti kontrak yang dipakai oleh `features/<fitur>/services`.
 */
import type { ApplicantStatus, ApplicationPayload, LoginPayload, LoginResponse } from '@/types';
import { ApiError } from '../apiError';
import type { HttpMethod } from '../apiFetch';
import { applicantsSeed } from './data/applicants';
import { jobsSeed } from './data/jobs';

const LATENCY_MS = 300;

const db = {
  jobs: [...jobsSeed],
  applicants: [...applicantsSeed],
};

type Handler = (ctx: { query: URLSearchParams; body: unknown; params: string[] }) => unknown;

interface Route {
  method: HttpMethod;
  pattern: RegExp;
  handler: Handler;
}

const routes: Route[] = [
  {
    method: 'GET',
    pattern: /^\/careers\/jobs$/,
    handler: ({ query }) => {
      const entity = query.get('entity');
      return entity && entity !== 'ALL' ? db.jobs.filter((job) => job.entity === entity) : db.jobs;
    },
  },
  {
    method: 'GET',
    pattern: /^\/careers\/applications\/status$/,
    handler: ({ query }) => {
      const q = (query.get('q') ?? '').trim().toUpperCase();
      const found =
        q &&
        db.applicants.find(
          (applicant) => applicant.regId.toUpperCase() === q || applicant.name.toUpperCase().includes(q),
        );
      if (!found) throw new ApiError(404, 'Application not found');
      return found;
    },
  },
  {
    method: 'POST',
    pattern: /^\/careers\/applications$/,
    handler: ({ body }) => {
      const payload = body as ApplicationPayload;
      const job = db.jobs.find((item) => item.id === payload.jobId);
      if (!job) throw new ApiError(422, 'Job not found');

      const created: ApplicantStatus = {
        regId: `ARTHA-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        name: payload.fullName || 'Kandidat Artha',
        position: job.title.en,
        entity: job.entity,
        status: 'LOLOS',
        stage: 'Terdaftar di Artha HRIS',
        note: {
          id: 'Berkas lamaran Anda berhasil masuk ke sistem HRD Artha dan lolos verifikasi awal.',
          en: 'Your application has been recorded in Artha HRIS and passed initial verification.',
        },
      };
      db.applicants.unshift(created);
      return created;
    },
  },
  {
    method: 'POST',
    pattern: /^\/auth\/sso\/login$/,
    handler: ({ body }): LoginResponse => {
      const { email } = body as LoginPayload;
      return { success: true, message: `Authenticated as ${email}` };
    },
  },
];

export async function mockFetch<T>(method: HttpMethod, url: string, body?: unknown): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, LATENCY_MS));

  const [pathname, search = ''] = url.split('?');
  for (const route of routes) {
    if (route.method !== method) continue;
    const match = pathname.match(route.pattern);
    if (match) {
      const result = route.handler({ query: new URLSearchParams(search), body, params: match.slice(1) });
      // Kembalikan salinan agar state mock tidak termutasi dari luar.
      return structuredClone(result) as T;
    }
  }

  throw new ApiError(404, `[mock] No handler for ${method} ${pathname}`);
}

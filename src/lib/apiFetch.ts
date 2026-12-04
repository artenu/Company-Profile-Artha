import { ApiError } from './apiError';
import { mockFetch } from './mock';

export { ApiError, isNotFound } from './apiError';

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api';
const USE_MOCK = import.meta.env.VITE_USE_MOCK_API !== 'false';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface ApiFetchOptions extends Omit<RequestInit, 'body' | 'method'> {
  method?: HttpMethod;
  /** Body dalam bentuk object — otomatis di-serialize ke JSON. */
  body?: unknown;
  /** Query string, nilai undefined / kosong diabaikan. */
  params?: Record<string, string | number | undefined>;
}

function buildQuery(params?: ApiFetchOptions['params']): string {
  if (!params) return '';
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') search.append(key, String(value));
  });
  const query = search.toString();
  return query ? `?${query}` : '';
}

/**
 * Wrapper `fetch` untuk seluruh pemanggilan API.
 * Selama backend belum tersedia, request dilayani oleh mock API (lihat `src/lib/mock`).
 */
export async function apiFetch<T>(path: string, options: ApiFetchOptions = {}): Promise<T> {
  const { method = 'GET', body, params, headers, ...rest } = options;
  const url = `${path}${buildQuery(params)}`;

  if (USE_MOCK) {
    return mockFetch<T>(method, url, body);
  }

  const response = await fetch(`${BASE_URL}${url}`, {
    ...rest,
    method,
    headers: {
      Accept: 'application/json',
      ...(body !== undefined && { 'Content-Type': 'application/json' }),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data: unknown = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      typeof data === 'object' && data !== null && 'message' in data
        ? String((data as { message: unknown }).message)
        : response.statusText;
    throw new ApiError(response.status, message, data);
  }

  return data as T;
}

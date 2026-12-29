import { useQuery } from '@tanstack/react-query';

const API_URL = import.meta.env.VITE_CAREERS_API_URL?.trim().replace(/\/+$/, '');

/** Lowongan yang ditayangkan HCGA di ASS (`GET /api/public/careers`). */
export interface Opening {
  id: string;
  title: string;
  company: string;
  location: string;
  employment_type: 'permanent' | 'contract';
  description: string;
  requirements: string[];
  apply_email: string;
  closes_on: string | null;
}

/** Tanpa `VITE_CAREERS_API_URL`, tidak ada request dan bagian lowongan tidak tampil. */
export function useOpenings() {
  return useQuery({
    queryKey: ['careers', 'openings'],
    enabled: Boolean(API_URL),
    queryFn: async ({ signal }): Promise<Opening[]> => {
      const response = await fetch(`${API_URL}/api/public/careers?site=artha`, { signal });
      if (!response.ok) throw new Error(`Careers API answered ${response.status}`);
      return ((await response.json()) as { items: Opening[] }).items;
    },
  });
}

import { GROUP_ENTITIES } from '@/constants/companies';
import type { EntityCode } from '@/types';

/** Opsi filter per entitas (opsi "semua" dirender terpisah karena labelnya diterjemahkan). */
export const ENTITY_FILTER_OPTIONS: { value: EntityCode; label: string }[] = GROUP_ENTITIES.map(({ code, label }) => ({
  value: code,
  label,
}));

/** Nomor registrasi contoh untuk demo cek status. */
export const SAMPLE_REG_IDS = ['ARTHA-2026-8812', 'ARTHA-2026-6190'] as const;

export const DEFAULT_STATUS_QUERY = SAMPLE_REG_IDS[0];

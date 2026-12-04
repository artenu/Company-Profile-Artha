import type { EntityCode } from './company';
import type { Localized, LocalizedText } from './i18n';

export type JobPortal = 'LinkedIn' | 'JobStreet' | 'Glints';

export type EntityFilter = EntityCode | 'ALL';

export interface Job {
  id: string;
  entity: EntityCode;
  entityFull: string;
  title: LocalizedText;
  dept: string;
  location: string;
  type: string;
  deadline: string;
  portals: JobPortal[];
  criteria: Localized<string[]>;
}

export type ApplicationResult = 'LOLOS' | 'TIDAK LOLOS';

export interface ApplicantStatus {
  regId: string;
  name: string;
  position: string;
  entity: string;
  status: ApplicationResult;
  stage: string;
  note: LocalizedText;
}

export interface ApplicationPayload {
  jobId: string;
  fullName: string;
  email: string;
  whatsapp: string;
  cvUrl: string;
}

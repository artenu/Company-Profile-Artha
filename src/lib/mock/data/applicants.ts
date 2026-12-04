import type { ApplicantStatus } from '@/types';

export const applicantsSeed: ApplicantStatus[] = [
  {
    regId: 'ARTHA-2026-8812',
    name: 'Budi Santoso',
    position: 'Senior Freight Forwarding Specialist',
    entity: 'Artha',
    status: 'LOLOS',
    stage: 'Offering Letter Sent',
    note: {
      id: 'Selamat! Anda dinyatakan LOLOS seluruh tahapan seleksi. Tim HRD Artha telah mengirimkan Offering Letter ke email Anda.',
      en: 'Congratulations! You have PASSED all selection stages. Artha HRD has sent the Offering Letter to your email.',
    },
  },
  {
    regId: 'ARTHA-2026-7405',
    name: 'Nadia Putri',
    position: 'Full-Stack Software Engineer',
    entity: 'Artenu',
    status: 'LOLOS',
    stage: 'Lolos Interview User',
    note: {
      id: 'Selamat! Anda dinyatakan LOLOS tahap Technical Test dan dijadwalkan mengikuti Interview User bersama CTO Artenu.',
      en: 'Congratulations! You PASSED the Technical Test and are scheduled for a User Interview with Artenu CTO.',
    },
  },
  {
    regId: 'ARTHA-2026-6190',
    name: 'Dimas Pratama',
    position: 'Coal Trading Officer',
    entity: 'Lentera',
    status: 'TIDAK LOLOS',
    stage: 'Seleksi Administrasi',
    note: {
      id: 'Terima kasih telah melamar di PT. Lentera Elok Karbonindo. Saat ini kualifikasi Anda belum sesuai dengan kebutuhan posisi.',
      en: 'Thank you for applying to PT. Lentera Elok Karbonindo. Currently your profile does not match the role requirements.',
    },
  },
];

import type { Job } from '@/types';

export const jobsSeed: Job[] = [
  {
    id: 'JOB-ALS-01',
    entity: 'ALS',
    entityFull: 'PT. Artha Lintas Samudera',
    title: {
      id: 'Senior Freight Forwarding & Customs Specialist',
      en: 'Senior Freight Forwarding & Customs Specialist',
    },
    dept: 'Operations & Logistics',
    location: 'Jakarta Utara (Hybrid)',
    type: 'Full-Time',
    deadline: '30 Des 2026',
    portals: ['LinkedIn', 'JobStreet'],
    criteria: {
      id: [
        'S1 Manajemen Logistik / Transportasi Laut / Kepabeanan',
        'Pengalaman minimal 4 tahun di freight forwarding ekspor-impor',
        'Memiliki sertifikat PPJK dan menguasai sistem CEISA 4.0',
      ],
      en: [
        'Bachelor’s degree in Logistics / Maritime Transport / Customs',
        'Minimum 4 years of experience in export-import freight forwarding',
        'Certified PPJK specialist proficient in CEISA 4.0',
      ],
    },
  },
  {
    id: 'JOB-ATN-01',
    entity: 'ATN',
    entityFull: 'PT. Artha Teknologi Nusantara (Artenu)',
    title: {
      id: 'Full-Stack Software Engineer (Enterprise ERP)',
      en: 'Full-Stack Software Engineer (Enterprise ERP)',
    },
    dept: 'Software Engineering',
    location: 'Jakarta Selatan (Hybrid)',
    type: 'Full-Time',
    deadline: '15 Jan 2027',
    portals: ['LinkedIn', 'Glints'],
    criteria: {
      id: [
        'S1 Teknik Informatika / Ilmu Komputer atau setara',
        'Menguasai TypeScript, React/Next.js, Node.js, dan PostgreSQL',
        'Pengalaman membangun sistem ERP, Logistik, atau HRIS menjadi nilai tambah',
      ],
      en: [
        'Bachelor’s degree in Computer Science / Software Engineering',
        'Proficient in TypeScript, React/Next.js, Node.js, and PostgreSQL',
        'Experience building ERP, Logistics, or HRIS systems is a strong plus',
      ],
    },
  },
  {
    id: 'JOB-VEI-01',
    entity: 'VEI',
    entityFull: 'PT. Veddira Excellent Indonesia',
    title: {
      id: 'International Commodity & Chemical Sales Executive',
      en: 'International Commodity & Chemical Sales Executive',
    },
    dept: 'Commercial & Trading',
    location: 'Jakarta Pusat (On-Site)',
    type: 'Full-Time',
    deadline: '28 Des 2026',
    portals: ['LinkedIn', 'JobStreet', 'Glints'],
    criteria: {
      id: [
        'S1 Teknik Kimia / Agribisnis / Bisnis Internasional',
        'Pengalaman min. 3 tahun di perdagangan bahan kimia industri',
        'Fasih berbahasa Inggris aktif untuk negosiasi ekspor-impor',
      ],
      en: [
        'Bachelor’s degree in Chemical Engineering / Agribusiness / International Business',
        'Min. 3 years in industrial chemical trading',
        'Fluent in English for international trade negotiations',
      ],
    },
  },
  {
    id: 'JOB-VEI-02',
    entity: 'VEI',
    entityFull: 'PT. Veddira Excellent Indonesia',
    title: {
      id: 'Mineral Quality & Supply Analyst',
      en: 'Mineral Quality & Supply Analyst',
    },
    dept: 'Mineral Trading',
    location: 'Jakarta & Site Visit',
    type: 'Full-Time',
    deadline: '10 Jan 2027',
    portals: ['LinkedIn', 'JobStreet'],
    criteria: {
      id: [
        'S1 Teknik Pertambangan / Metalurgi / Geologi',
        'Memahami regulasi RKAB, IUP OPK, dan prosedur survei kuantitas & kualitas mineral',
        'Bersedia melakukan perjalanan dinas ke area pelabuhan muat',
      ],
      en: [
        'Bachelor’s degree in Mining Engineering / Metallurgy / Geology',
        'Familiar with RKAB regulations, IUP OPK, and mineral QA/QC surveying',
        'Willing to travel to loading ports and mine sites',
      ],
    },
  },
  {
    id: 'JOB-LEK-01',
    entity: 'LEK',
    entityFull: 'PT. Lentera Elok Karbonindo',
    title: {
      id: 'Coal Trading & Vessel Chartering Officer',
      en: 'Coal Trading & Vessel Chartering Officer',
    },
    dept: 'Energy & Coal Trading',
    location: 'Jakarta Selatan (On-Site)',
    type: 'Full-Time',
    deadline: '05 Jan 2027',
    portals: ['LinkedIn', 'JobStreet'],
    criteria: {
      id: [
        'S1 Semua Jurusan (diutamakan Teknik Pertambangan / Maritim / Bisnis)',
        'Pengalaman min. 3 tahun dalam transaksi batubara domestik/ekspor dan charter tongkang',
        'Memahami spesifikasi GAR, ARB, serta dokumen COA & COW',
      ],
      en: [
        'Bachelor’s degree in Mining / Maritime / Business Administration',
        'Min. 3 years in domestic/export coal trading and barge chartering',
        'Solid understanding of GAR/ARB specs and COA/COW documentation',
      ],
    },
  },
];

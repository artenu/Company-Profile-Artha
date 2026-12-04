import type { LocalizedText } from '@/types';

export interface MilestoneData {
  year: number;
  image: string;
  alt: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const MILESTONES: MilestoneData[] = [
  {
    year: 2017,
    image: '/assets/images/milestone-2017-artha.webp',
    alt: '2017 PT. Artha Lintas Samudera',
    title: {
      id: 'The Beginning — Logistik',
      en: 'The Beginning — Logistics',
    },
    description: {
      id: 'Berdirinya PT. Artha Lintas Samudera sebagai perusahaan logistik terintegrasi yang menjadi fondasi utama Artha Company.',
      en: 'Establishment of PT. Artha Lintas Samudera as an integrated logistics provider, laying the foundation for Artha Company.',
    },
  },
  {
    year: 2023,
    image: '/assets/images/milestone-2023-veddira.webp',
    alt: '2023 PT. Veddira Excellent Indonesia',
    title: {
      id: 'Ekspansi Bisnis Bahan Kimia Industri',
      en: 'Expansion into Industrial Chemicals',
    },
    description: {
      id: 'Pendirian PT. Veddira Excellent Indonesia untuk menggarap distribusi bahan kimia industri.',
      en: 'Establishment of PT. Veddira Excellent Indonesia to lead domestic and export trading of industrial chemical supplies.',
    },
  },
  {
    year: 2025,
    image: '/assets/images/milestone-2025-lentera.webp',
    alt: '2025 PT. Lentera Elok Karbonindo',
    title: {
      id: 'Penguatan Sektor Energi & Coal Trading',
      en: 'Strengthening Energy & Coal Trading',
    },
    description: {
      id: 'Berdirinya PT. Lentera Elok Karbonindo yang berfokus pada perdagangan batubara dan pemenuhan kebutuhan pasokan energi industri.',
      en: 'Establishment of PT. Lentera Elok Karbonindo focusing on coal trading and reliable industrial energy supply.',
    },
  },
  {
    year: 2026,
    image: '/assets/images/milestone-2026-artenu.webp',
    alt: '2026 PT. Artha Teknologi Nusantara',
    title: {
      id: 'Transformasi Digital & Software Engineering',
      en: 'Digital Transformation & Software Engineering',
    },
    description: {
      id: 'Peluncuran PT. Artha Teknologi Nusantara (Artenu), menghadirkan rekayasa perangkat lunak enterprise, sistem ERP, dan inovasi digital.',
      en: 'Launch of PT. Artha Teknologi Nusantara (Artenu), delivering enterprise software engineering, ERP systems, and digital innovation.',
    },
  },
];

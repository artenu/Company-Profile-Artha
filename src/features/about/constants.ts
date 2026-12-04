import type { Localized, LocalizedText } from '@/types';

export const ABOUT_OVERVIEW: {
  eyebrow: string;
  title: LocalizedText;
  lead: LocalizedText;
  details: Localized<string[]>;
} = {
  eyebrow: 'OVERVIEW',
  title: {
    id: 'Dari Logistik Menuju Rantai Pasok Terintegrasi',
    en: 'From Logistics to Integrated Supply Chain',
  },
  lead: {
    id: 'PT. Artha Lintas Samudera didirikan pada tahun 2017 sebagai Logistics Company yang berfokus pada layanan logistik terintegrasi, mulai dari pengangkutan dan distribusi kargo hingga pengiriman antar-pulau di seluruh Indonesia.',
    en: 'PT. Artha Lintas Samudera was established in 2017 as a Logistics Company focused on integrated logistics services, from cargo transportation and distribution to inter-island delivery throughout Indonesia.',
  },
  details: {
    id: [
      'Berangkat dari pengalaman operasional logistik dan pasokan yang kokoh tersebut, PT. Artha Lintas Samudera bertransformasi menjadi perusahaan induk yang mengelola portofolio bisnis terdiversifikasi di empat sektor ekonomi utama: logistik terintegrasi, perdagangan bahan kimia industri dan mineral strategis, perdagangan batubara dan pasokan energi, serta rekayasa perangkat lunak modern.',
      'Sebagai induk usaha, kami menjalankan tata kelola korporat yang disiplin, alokasi modal strategis, dan sinergi operasional menyeluruh bagi seluruh entitas anak.',
    ],
    en: [
      'Building on its strong logistics and supply operations experience, PT. Artha Lintas Samudera transformed into a parent company managing a diversified business portfolio across four key sectors: integrated logistics; industrial chemicals and strategic minerals; coal trading and energy supply; and modern software engineering.',
      'As the parent company, we uphold disciplined corporate governance, strategic capital allocation, and comprehensive operational synergy for all subsidiaries.',
    ],
  },
};

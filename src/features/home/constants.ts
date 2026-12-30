import { COMPANIES } from "@/constants/companies";
import type { CompanyProfile, Localized, LocalizedText } from "@/types";

export interface HeroSlideData {
  company: CompanyProfile;
  title: LocalizedText;
  mobileImage?: string;
}

export const HERO_SLIDES: HeroSlideData[] = [
  {
    company: COMPANIES.artha,
    title: {
      id: "Menghubungkan jalur distribusi strategis nusantara",
      en: "Connecting strategic distribution routes across Indonesia",
    },
  },
  {
    company: COMPANIES.veddira,
    title: {
      id: "Memperkuat pasokan kimia dan mineral",
      en: "Strengthening chemical and mineral supply",
    },
  },
  {
    company: COMPANIES.lentera,
    title: {
      id: "Menjamin keandalan pasokan batubara",
      en: "Ensuring reliable coal supply",
    },
  },
  {
    company: COMPANIES.artenu,
    title: {
      id: "Mendorong inovasi melalui transformasi dan digitalisasi",
      en: "Driving innovation through transformation and digitalization",
    },
  },
];

export const HERO_AUTOPLAY_MS = 5500;

export const HOME_INTRO: {
  eyebrow: string;
  title: string;
  paragraphs: Localized<string[]>;
} = {
  eyebrow: "ABOUT ARTHA",
  title: "PT. Artha Lintas Samudera",
  paragraphs: {
    id: [
      "Didirikan pada tahun 2017 dengan fondasi di bidang logistik, bisnis kami telah berkembang menjadi portofolio yang terdiversifikasi di empat pilar bisnis utama: logistik, bahan kimia industri, mineral strategis dan energi, serta rekayasa perangkat lunak modern.",
      "Melalui kapabilitas bisnis yang saling melengkapi, kami menghadirkan solusi logistik terintegrasi, pasokan bahan kimia industri, perdagangan mineral strategis dan batubara, pasokan energi, serta solusi berbasis teknologi yang mendukung pertumbuhan industri, efisiensi operasional, dan pengembangan bisnis yang berkelanjutan.",
    ],
    en: [
      "Established in 2017 with a foundation in logistics, our business has evolved into a diversified portfolio spanning four core business pillars: logistics, industrial chemicals, strategic minerals and energy, and modern software engineering.",
      "Through our complementary business capabilities, we deliver integrated logistics solutions, industrial chemical supply, strategic mineral and coal trading, energy supply, and technology-driven solutions that support industrial growth, operational efficiency, and sustainable business development.",
    ],
  },
};

export const HOME_INSIGHTS_COPY: {
  subtitle: LocalizedText;
  viewAll: LocalizedText;
} = {
  subtitle: {
    id: "Wawasan proyek terkini dan sorotan operasional dari jaringan Artha Company.",
    en: "Recent project insights and operational highlights from across Artha Company.",
  },
  viewAll: {
    id: "Lihat semua insight",
    en: "View all insights",
  },
};

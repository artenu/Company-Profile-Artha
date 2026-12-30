import type { CompanyKey, CompanyProfile, EntityCode } from "@/types";

export const COMPANIES: Record<CompanyKey, CompanyProfile> = {
  artha: {
    key: "artha",
    name: "PT. Artha Lintas Samudera",
    shortName: "Artha",
    category: "Integrated Logistics",
    service: "Logistics",
    logo: "/assets/logos/artha.png",
    banner: "/assets/images/tongkang-banner.webp",
    bannerMobile: "/assets/images/port-terminal-mobile.webp",
    paragraphs: {
      id: [
        "PT. Artha Lintas Samudera merupakan perusahaan induk yang berdiri sejak tahun 2017 dengan fokus awal pada layanan logistik terintegrasi—pengangkutan, distribusi, dan pengiriman kargo di seluruh wilayah Indonesia.",
        "Seiring pertumbuhan bisnis, Artha berperan sebagai pusat kendali strategis, tata kelola korporat, alokasi modal, dan sinergi operasional bagi seluruh entitas anak usaha di sektor komoditas, mineral, energi, maupun teknologi digital.",
        "Didukung jaringan pelabuhan strategis, armada mitra terpercaya, serta standar keselamatan dan kepatuhan tinggi, Artha memastikan kelancaran distribusi kargo domestik maupun internasional secara efisien dan tepat waktu.",
      ],
      en: [
        "PT. Artha Lintas Samudera serves as the parent company established in 2017, initially focusing on integrated logistics services—cargo transportation, distribution, and delivery across the Indonesian archipelago.",
        "As the business expanded, Artha evolved into the strategic hub for corporate governance, capital allocation, and operational synergy across all subsidiary businesses in commodities, minerals, energy, and digital technology.",
        "Backed by strategic port networks, reliable fleet partnerships, and rigorous safety standards, Artha ensures seamless, timely, and cost-efficient domestic and international cargo distribution.",
      ],
    },
  },
  veddira: {
    key: "veddira",
    name: "PT. Veddira Excellent Indonesia",
    shortName: "Veddira",
    category: "Industrial Chemicals & Mineral Trading",
    service: "Chemicals & Mineral Trading",
    logo: "/assets/logos/veddira.png",
    banner: "/assets/images/veddira-banner.webp",
    bannerMobile: "/assets/images/veddira-mobile.webp",
    paragraphs: {
      id: [
        "Didirikan pada tahun 2023, PT. Veddira Excellent Indonesia bergerak di bidang distribusi bahan kimia industri (industrial chemicals) untuk kebutuhan manufaktur nasional dan pasar ekspor.",
        "Veddira juga bergerak di bidang perdagangan komoditas mineral strategis dengan standar kendali mutu yang ketat.",
        "Melalui kemitraan langsung dengan produsen kimia bersertifikat dan pemegang izin tambang resmi, ekosistem Veddira menghadirkan pasokan yang transparan, terukur, dan berkelanjutan.",
      ],
      en: [
        "Established in 2023, PT. Veddira Excellent Indonesia operates in industrial chemical distribution serving national manufacturing and global export markets.",
        "Veddira also trades strategic mineral commodities under strict quality assurance standards.",
        "Through direct partnerships with certified chemical producers and licensed mining operators, the Veddira ecosystem delivers transparent, traceable, and sustainable supply.",
      ],
    },
  },
  lentera: {
    key: "lentera",
    name: "PT. Lentera Elok Karbonindo",
    shortName: "Lentera",
    category: "Coal Trading",
    service: "Coal Trading",
    logo: "/assets/logos/lentera.png",
    banner: "/assets/images/tug-boat-tongkang-banner.webp",
    bannerMobile: "/assets/images/tug-boat-mobile.webp",
    paragraphs: {
      id: [
        "PT. Lentera Elok Karbonindo berdiri pada tahun 2025 sebagai pilar bisnis energi Artha Company yang bergerak di bidang perdagangan batubara (coal trading) dan pasokan energi industri.",
        "Lentera menjembatani produsen tambang batubara terpercaya dengan konsumen industri, pembangkit listrik, serta mitra ekspor regional melalui manajemen kualitas kalori dan jadwal pengapalan yang presisi.",
        "Bersinergi langsung dengan kapabilitas logistik maritim PT. Artha Lintas Samudera, Lentera menawarkan solusi pengadaan batubara end-to-end mulai dari stockpile hingga pelabuhan bongkar tujuan.",
      ],
      en: [
        "PT. Lentera Elok Karbonindo was founded in 2025 as the energy pillar of Artha Company, specializing in coal trading and industrial energy supply.",
        "Lentera connects reputable coal mining producers with industrial off-takers, power generation facilities, and regional export partners through strict calorific quality control and precise vessel scheduling.",
        "In direct synergy with PT. Artha Lintas Samudera’s maritime logistics capabilities, Lentera provides end-to-end coal procurement solutions from mine stockpile to discharge port.",
      ],
    },
  },
  artenu: {
    key: "artenu",
    name: "PT. Artha Teknologi Nusantara",
    shortName: "Artenu",
    category: "Technology & Software Engineering",
    service: "Technology & Software Engineering",
    logo: "/assets/logos/artenu.png",
    banner: "/assets/images/tech-artenu-banner.webp",
    bannerMobile: "/assets/images/tech-artenu-mobile.webp",
    website: { url: "https://artenu.id", label: "artenu.id" },
    paragraphs: {
      id: [
        "PT. Artha Teknologi Nusantara, beroperasi dengan merek dagang Artenu, berdiri pada tahun 2026 sebagai perusahaan teknologi informasi dan rekayasa perangkat lunak (software engineering) di bawah naungan Artha Company.",
        "Artenu merancang dan mengembangkan sistem ERP terintegrasi, platform manajemen logistik & armada, sistem HRIS, analitik data, serta aplikasi web dan mobile berskala enterprise.",
        "Selain menjadi tulang punggung digitalisasi seluruh entitas Artha, Artenu juga melayani klien korporat eksternal dalam membangun ekosistem digital yang aman, tangguh, dan siap berkembang.",
      ],
      en: [
        "PT. Artha Teknologi Nusantara, operating under the brand Artenu, was established in 2026 as the information technology and software engineering arm of Artha Company.",
        "Artenu architects and builds integrated ERP systems, fleet & logistics management platforms, HRIS portals, data analytics engines, and enterprise-grade web and mobile applications.",
        "Beyond spearheading digital transformation across all Artha entities, Artenu partners with external corporate clients to deliver secure, resilient, and scalable digital ecosystems.",
      ],
    },
  },
};

/** Urutan tampil empat pilar bisnis. */
export const PILLAR_ORDER: CompanyKey[] = [
  "artha",
  "veddira",
  "lentera",
  "artenu",
];

/** Seluruh entitas legal di bawah Artha Company. */
export const GROUP_ENTITIES: { code: EntityCode; label: string }[] = [
  { code: "ALS", label: "PT. Artha Lintas Samudera" },
  { code: "ATN", label: "PT. Artha Teknologi Nusantara (Artenu)" },
  { code: "VEI", label: "PT. Veddira Excellent Indonesia" },
  { code: "LEK", label: "PT. Lentera Elok Karbonindo" },
];

/** Tahun berdirinya PT. Artha Lintas Samudera. */
export const FOUNDED_YEAR = 2017;

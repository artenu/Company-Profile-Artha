import type { Localized } from "./i18n";

export type CompanyKey = "artha" | "veddira" | "lentera" | "artenu";

/** Kode entitas legal di bawah Artha Company. */
export type EntityCode = "ALS" | "ATN" | "VEI" | "LEK";

export interface CompanyProfile {
  key: CompanyKey;
  name: string;
  shortName: string;
  category: string;
  /** Label layanan yang tampil di kolom pilar About Artha. */
  service: string;
  /** Logo asli; tampilan putih pada latar gelap dibuat melalui CSS. */
  logo: string;
  banner: string;
  website?: { url: string; label: string };
  paragraphs: Localized<string[]>;
  bannerMobile?: string;
}

import type { TranslationKey } from '@/lib/i18n';
import { COMPANIES, PILLAR_ORDER } from './companies';

export interface NavItem {
  labelKey: TranslationKey;
  href: string;
  children?: NavItem[];
}

/** Id section pada HomePage — dipakai sebagai anchor navigasi. */
export const SECTION_IDS = {
  home: 'home',
  aboutArtha: 'about-artha',
  aboutPillars: 'about-pillars',
  milestone: 'milestone',
  groupHolding: 'corporate-structure',
  subsidiaries: 'subsidiaries',
  insight: 'insight',
  careers: 'careers',
  contact: 'contact',
} as const;

export const PAGE_PATHS = {
  home: '/',
  aboutArtha: '/about',
  milestone: '/milestone',
  groupHolding: '/corporate-structure',
  subsidiaries: '/subsidiaries',
  insight: '/insight',
  careers: '/careers',
} as const;

/** Tujuan tombol Login: halaman masuk Artha CMS. */
export const CMS_LOGIN_URL = import.meta.env.VITE_CMS_URL || 'https://cms.artha.co.id';

/** Halaman yang diawali hero gelap: header tampil transparan sampai halaman di-scroll. */
export const IMMERSIVE_PATHS: string[] = [
  PAGE_PATHS.home,
  PAGE_PATHS.aboutArtha,
  PAGE_PATHS.subsidiaries,
  PAGE_PATHS.insight,
  PAGE_PATHS.careers,
];

export const ABOUT_SECTION_LINKS = {
  aboutArtha: `${PAGE_PATHS.aboutArtha}#${SECTION_IDS.aboutArtha}`,
  milestone: `${PAGE_PATHS.aboutArtha}#${SECTION_IDS.milestone}`,
  groupHolding: `${PAGE_PATHS.aboutArtha}#${SECTION_IDS.groupHolding}`,
} as const;

export const MAIN_NAV: NavItem[] = [
  { labelKey: 'nav_home', href: PAGE_PATHS.home },
  {
    labelKey: 'nav_about',
    href: PAGE_PATHS.aboutArtha,
    children: [
      { labelKey: 'nav_about_artha', href: ABOUT_SECTION_LINKS.aboutArtha },
      { labelKey: 'nav_milestone', href: ABOUT_SECTION_LINKS.milestone },
      { labelKey: 'nav_group_holding', href: ABOUT_SECTION_LINKS.groupHolding },
    ],
  },
  { labelKey: 'nav_subsidiaries', href: PAGE_PATHS.subsidiaries },
  { labelKey: 'nav_insight', href: PAGE_PATHS.insight },
  { labelKey: 'nav_careers', href: PAGE_PATHS.careers },
];

export const FOOTER_NAV: NavItem[] = [
  { labelKey: 'nav_home', href: PAGE_PATHS.home },
  { labelKey: 'nav_about_artha', href: ABOUT_SECTION_LINKS.aboutArtha },
  { labelKey: 'nav_milestone', href: ABOUT_SECTION_LINKS.milestone },
  { labelKey: 'nav_group_holding', href: ABOUT_SECTION_LINKS.groupHolding },
  { labelKey: 'nav_insight', href: PAGE_PATHS.insight },
  { labelKey: 'nav_careers', href: PAGE_PATHS.careers },
];

/** Tautan halaman Subsidiaries per perusahaan (urutan mengikuti pilar bisnis). */
export const COMPANY_TABS = PILLAR_ORDER.map((key) => ({
  company: COMPANIES[key],
  href: `${PAGE_PATHS.subsidiaries}?company=${key}`,
}));

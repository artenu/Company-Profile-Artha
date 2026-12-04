import { COMPANIES } from '@/constants/companies';

export interface OrgNode {
  name: string;
  description: string;
  logo: string;
  website?: { url: string; label: string };
  /** Persentase kepemilikan oleh entitas induk langsung. */
  ownership: number;
}

export const PARENT_HOLDING = {
  name: 'PT. ARTHA LINTAS SAMUDERA',
  description: 'Parent Company & Logistics',
  logo: COMPANIES.artha.logo,
};

export const SUBSIDIARY_TREE: OrgNode[] = [
  {
    name: 'PT. ARTHA TEKNOLOGI NUSANTARA',
    description: 'Technology & Software Engineering',
    logo: COMPANIES.artenu.logo,
    website: COMPANIES.artenu.website,
    ownership: 51,
  },
  {
    name: 'PT. VEDDIRA EXCELLENT INDONESIA',
    description: 'Chemical & Mineral Trading',
    logo: COMPANIES.veddira.logo,
    ownership: 25,
  },
  {
    name: 'PT. LENTERA ELOK KARBONINDO',
    description: 'Coal Trading',
    logo: COMPANIES.lentera.logo,
    ownership: 49,
  },
];

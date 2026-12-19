import { Link } from "react-router-dom";
import { COMPANIES } from "@/constants/companies";
import { COMPANY_TABS, FOOTER_NAV, SECTION_IDS } from "@/constants/navigation";
import {
  ArrowUpIcon,
  Container,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  ThreadsIcon,
  TikTokIcon,
  XIcon,
  YouTubeIcon,
  PhoneIcon,
} from "@/components/ui";
import { useTranslation } from "@/lib/i18n";
import type { CompanyKey } from "@/types";

const CONTACT_EMAIL = "admin@artha.co.id";

/** Akun media sosial. Isi `href` bila tautan resmi sudah tersedia; tanpa `href` ikon tampil tanpa tautan. */
const SOCIAL_LINKS: {
  label: string;
  icon: typeof InstagramIcon;
  href?: string;
}[] = [
  { label: "LinkedIn", icon: LinkedInIcon },
  { label: "Instagram", icon: InstagramIcon },
  { label: "Facebook", icon: FacebookIcon },
  { label: "TikTok", icon: TikTokIcon },
  { label: "X", icon: XIcon },
  { label: "Threads", icon: ThreadsIcon },
  { label: "YouTube", icon: YouTubeIcon },
];

const socialClass =
  "flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.07] text-white/80 ring-1 ring-white/15 transition hover:bg-white hover:text-artha-navy";

/** Urutan anak perusahaan khusus di footer. */
const FOOTER_COMPANY_ORDER: CompanyKey[] = [
  "artha",
  "artenu",
  "veddira",
  "lentera",
];
const FOOTER_COMPANIES = FOOTER_COMPANY_ORDER.map(
  (key) => COMPANY_TABS.find(({ company }) => company.key === key)!,
);

const headingClass =
  "text-[11px] font-bold uppercase tracking-[0.22em] text-artha-sky";
const linkClass = "text-sm text-white/70 transition-colors hover:text-white";

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer
      id={SECTION_IDS.contact}
      className="relative isolate overflow-hidden bg-artha-navy-950 text-white">
      <div
        className="bg-grid-light mask-fade-b absolute inset-0 -z-10 opacity-60"
        aria-hidden="true"
      />
      <div
        className="absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-artha-blue/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-artha-sky/40 to-transparent"
        aria-hidden="true"
      />

      <Container className="pt-12">
        {/* Baris atas: logo & media sosial */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <img
            src={COMPANIES.artha.logo}
            alt="PT. Artha Lintas Samudera"
            className="h-7 w-auto self-start brightness-0 invert sm:self-center"
          />
          <ul
            className="flex flex-wrap items-center gap-2"
            aria-label="Social media">
            {SOCIAL_LINKS.map(({ label, icon: Icon, href }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={socialClass}>
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span
                    title={label}
                    aria-label={label}
                    role="img"
                    className={socialClass}>
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Kantor & kontak */}
          <div className="sm:col-span-2 lg:col-span-5">
            <h2 className={headingClass}>{t("footer_offices")}</h2>
            <div className="mt-4 space-y-4 text-sm text-white/70">
              <div className="flex gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-artha-sky" />
                <address className="not-italic leading-6">
                  Jl Perjuangan 11 F, Kebon Jeruk,
                  <br />
                  Jakarta, 11530,
                  <br />
                  Indonesia
                </address>
              </div>
              <div className="flex gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-artha-sky" />
                <address className="not-italic leading-6">
                  Jl Panjang Arteri, A14, 36, Kedoya Utara,
                  <br />
                  Kebon Jeruk, Kota Adm. Jakarta Barat,
                  <br />
                  DKI Jakarta, 11520
                </address>
              </div>
              <div className="flex gap-2.5">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-artha-sky" />
                <span>+62 852-8787-2505</span>
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-artha-sky">
                <MailIcon className="h-4 w-4 shrink-0 text-artha-sky" />
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          {/* Navigasi */}
          <nav
            aria-label={t("footer_navigation")}
            className="lg:col-span-3 lg:col-start-7">
            <h2 className={headingClass}>{t("footer_navigation")}</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.labelKey}>
                  <Link to={item.href} className={linkClass}>
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Anak perusahaan */}
          <div className="lg:col-span-3">
            <h2 className={headingClass}>{t("nav_subsidiaries")}</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {FOOTER_COMPANIES.map(({ company, href }) => (
                <li key={company.key}>
                  <Link to={href} className={linkClass} title={company.name}>
                    {company.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-white/10 py-5 text-xs text-white/50">
          <p>
            © {year} PT. Artha Lintas Samudera. {t("footer_rights")}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={t("common_back_to_top")}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.07] text-white ring-1 ring-white/15 transition hover:-translate-y-0.5 hover:bg-white hover:text-artha-navy">
            <ArrowUpIcon className="h-4 w-4" />
          </button>
        </div>
      </Container>
    </footer>
  );
}

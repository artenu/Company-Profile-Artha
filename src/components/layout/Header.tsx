import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { COMPANIES } from "@/constants/companies";
import {
  CMS_LOGIN_URL,
  COMPANY_TABS,
  IMMERSIVE_PATHS,
  MAIN_NAV,
  PAGE_PATHS,
  SECTION_IDS,
  type NavItem,
} from "@/constants/navigation";
import {
  buttonClasses,
  ChevronDownIcon,
  CloseIcon,
  Container,
  LoginIcon,
  MenuIcon,
  ArrowRightIcon,
} from "@/components/ui";
import { useBodyScrollLock, useScrolled } from "@/hooks";
import { cn } from "@/lib/cn";
import { useTranslation } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

function isActive(pathname: string, href: string) {
  const path = href.split(/[?#]/)[0];
  return path === PAGE_PATHS.home
    ? pathname === path
    : pathname.startsWith(path);
}

export function Header() {
  const { t } = useTranslation();
  const { pathname, hash, search } = useLocation();
  const scrolled = useScrolled(40);
  const [mobileOpen, setMobileOpen] = useState(false);
  const transparent =
    IMMERSIVE_PATHS.includes(pathname) && !scrolled && !mobileOpen;
  const tone = transparent ? "light" : "dark";

  useBodyScrollLock(mobileOpen);

  // Tutup menu mobile setiap kali halaman berpindah.
  useEffect(() => setMobileOpen(false), [pathname, hash, search]);

  return (
    <>
      <header
        data-tone={transparent ? "transparent" : "solid"}
        className="site-header fixed inset-x-0 top-0 z-50">
        <Container className="flex h-20 items-center justify-between gap-6">
          <Link
            to={PAGE_PATHS.home}
            className="flex shrink-0 items-center rounded-md"
            aria-label="Artha Company — Home">
            <img
              src={COMPANIES.artha.logo}
              alt="Artha Company"
              className={cn(
                "h-8 w-auto transition-[filter] duration-300 sm:h-9",
                transparent && "brightness-0 invert",
              )}
            />
          </Link>

          {/* Navigasi utama (desktop) */}
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {MAIN_NAV.map((item) => (
              <DesktopNavItem
                key={item.labelKey}
                item={item}
                pathname={pathname}
              />
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher tone={tone} className="hidden md:flex" />
            <a
              href={`#${SECTION_IDS.contact}`}
              className={cn(
                "hidden h-9 items-center rounded-full px-4 text-xs font-bold transition xl:inline-flex",
                transparent
                  ? "text-white hover:bg-white/10"
                  : "text-artha-navy hover:bg-artha-mist",
              )}>
              {t("nav_contact")}
            </a>
            <a
              href={CMS_LOGIN_URL}
              className={buttonClasses({
                variant: transparent ? "light" : "primary",
                size: "sm",
                className: "hidden md:inline-flex",
              })}>
              <LoginIcon className="h-3.5 w-3.5" />
              {t("nav_login")}
            </a>

            <button
              type="button"
              aria-label={t("nav_toggle_menu")}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((open) => !open)}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full transition lg:hidden",
                transparent
                  ? "bg-white/10 ring-1 ring-white/25 hover:bg-white/20"
                  : "bg-slate-100 hover:bg-slate-200",
              )}>
              {mobileOpen ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </Container>
      </header>

      {/* Di luar <header>: backdrop-filter pada header menjadi containing block bagi elemen `fixed`. */}
      {mobileOpen && (
        <MobileMenu
          pathname={pathname}
          onClose={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}

/* -------------------------------------------------------------------------- */

interface MenuLink {
  key: string;
  href: string;
  label: string;
  description?: string;
  logo?: string;
}

/** Sub-menu untuk item navigasi: Subsidiaries memakai daftar perusahaan, lainnya dari `children`. */
function useSubLinks(item: NavItem): MenuLink[] | undefined {
  const { t } = useTranslation();
  if (item.labelKey === "nav_subsidiaries") {
    return COMPANY_TABS.map(({ company, href }) => ({
      key: company.key,
      href,
      label: company.shortName,
      description: company.service,
      logo: company.logo,
    }));
  }
  return item.children?.map((child) => ({
    key: child.labelKey,
    href: child.href,
    label: t(child.labelKey),
  }));
}

function DesktopNavItem({
  item,
  pathname,
}: {
  item: NavItem;
  pathname: string;
}) {
  const { t } = useTranslation();
  const links = useSubLinks(item);
  const active = isActive(pathname, item.href);

  if (!links) {
    return (
      <Link
        to={item.href}
        className="nav-link"
        aria-current={active ? "page" : undefined}>
        {t(item.labelKey)}
      </Link>
    );
  }

  const isCompanyMenu = item.labelKey === "nav_subsidiaries";

  return (
    <div className="group relative py-5">
      <Link
        to={item.href}
        className="nav-link"
        aria-current={active ? "page" : undefined}
        aria-haspopup="true">
        {t(item.labelKey)}
        <ChevronDownIcon className="h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-hover:rotate-180" />
      </Link>

      <div
        className={cn(
          "invisible absolute left-1/2 top-full -translate-x-1/2 translate-y-2 pt-1 opacity-0 transition-all duration-200",
          "group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100",
        )}>
        <div
          className={cn(
            "rounded-2xl bg-white p-2 text-artha-navy shadow-lift ring-1 ring-slate-900/5",
            isCompanyMenu ? "grid w-[34rem] grid-cols-2 gap-1" : "w-60",
          )}>
          {links.map((link) =>
            isCompanyMenu ? (
              <Link
                key={link.key}
                to={link.href}
                className="group/item relative flex flex-col rounded-xl p-4 transition hover:bg-artha-mist">
                {/* Logo sudah memuat nama merek, jadi tidak diulang sebagai teks. */}
                <img
                  src={link.logo}
                  alt={link.label}
                  className="h-6 w-auto self-start object-contain"
                />
                <span className="mt-3 block pr-5 text-xs leading-snug text-slate-500">
                  {link.description}
                </span>
                <ArrowRightIcon className="absolute right-4 top-5 h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover/item:translate-x-0 group-hover/item:opacity-100" />
              </Link>
            ) : (
              <Link
                key={link.key}
                to={link.href}
                className="group/item flex items-center justify-between rounded-xl px-4 py-3 text-[13px] font-bold transition hover:bg-artha-mist">
                {link.label}
                <ArrowRightIcon className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover/item:translate-x-0 group-hover/item:opacity-100" />
              </Link>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

interface MobileMenuProps {
  pathname: string;
  onClose: () => void;
}

function MobileMenu({ pathname, onClose }: MobileMenuProps) {
  const { t } = useTranslation();

  return (
    <div
      id="mobile-menu"
      className="fixed inset-x-0 bottom-0 top-20 z-50 animate-fade-in overflow-y-auto border-t border-slate-100 bg-white text-artha-navy lg:hidden">
      <Container className="flex min-h-full flex-col py-6">
        <nav aria-label="Mobile" className="divide-y divide-slate-100">
          {MAIN_NAV.map((item) => (
            <MobileNavGroup
              key={item.labelKey}
              item={item}
              pathname={pathname}
            />
          ))}
        </nav>

        <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
          <LanguageSwitcher />
          <a
            href={`#${SECTION_IDS.contact}`}
            onClick={onClose}
            className={buttonClasses({ variant: "secondary", size: "sm" })}>
            {t("nav_contact")}
          </a>
          <a href={CMS_LOGIN_URL} className={buttonClasses({ size: "sm" })}>
            <LoginIcon className="h-3.5 w-3.5" />
            {t("nav_login")}
          </a>
        </div>
      </Container>
    </div>
  );
}

function MobileNavGroup({
  item,
  pathname,
}: {
  item: NavItem;
  pathname: string;
}) {
  const { t } = useTranslation();
  const links = useSubLinks(item);
  const active = isActive(pathname, item.href);

  return (
    <div className="py-4">
      <Link
        to={item.href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex items-center justify-between text-lg font-bold tracking-tight",
          active && "text-artha-blue",
        )}>
        {t(item.labelKey)}
        {!links && <ArrowRightIcon className="h-4 w-4 opacity-40" />}
      </Link>
      {links && (
        <div className="mt-3 grid grid-cols-2 gap-2">
          {links.map((link) => (
            <Link
              key={link.key}
              to={link.href}
              className="rounded-xl bg-slate-50 px-3.5 py-3 text-[13px] font-semibold text-slate-700 ring-1 ring-slate-100 transition active:bg-artha-mist">
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

import { Link } from "react-router-dom";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui";
import { PAGE_PATHS } from "@/constants/navigation";
import { useTranslation } from "@/lib/i18n";
import type { CompanyProfile } from "@/types";

interface PillarCardProps {
  company: CompanyProfile;
  /** Nomor urut pilar (dimulai dari 1). */
  index?: number;
}

/** Kartu pilar bisnis: membuka halaman Subsidiaries untuk perusahaan tersebut. */
export function PillarCard({ company, index }: PillarCardProps) {
  const { t } = useTranslation();

  return (
    <Link
      to={`${PAGE_PATHS.subsidiaries}?company=${company.key}`}
      className="group relative isolate flex min-h-[420px] w-full flex-col justify-between overflow-hidden rounded-3xl p-7 text-left shadow-card ring-1 ring-white/10 transition-shadow duration-500 hover:shadow-lift lg:min-h-[480px]">
      <img
        src={company.bannerMobile}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-artha-navy-900 via-artha-navy-900/10" />

      <div className="flex items-start justify-between">
        {index !== undefined && (
          <span className="text-sm font-bold tabular-nums text-white/60">
            {String(index).padStart(2, "0")}
          </span>
        )}
        <span className="ml-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white backdrop-blur-sm transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-artha-navy">
          <ArrowUpRightIcon className="h-4 w-4" />
        </span>
      </div>

      <div>
        <div className="flex h-12 items-center">
          <img
            src={company.logo}
            alt={company.shortName}
            className="max-h-10 max-w-[11rem] object-contain brightness-0 invert"
          />
        </div>
        <p className="mt-4 text-[15px] font-semibold leading-snug text-white">
          {company.service}
        </p>
        <span className="mt-6 block h-px w-12 bg-white/40 transition-all duration-500 group-hover:w-full group-hover:bg-white/70" />
        <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/80 transition-colors group-hover:text-white">
          {t("click_here")}
          <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

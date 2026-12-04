import { ArrowUpRightIcon } from '@/components/ui';
import type { OrgNode } from '../constants';

interface OrgCardProps {
  node: Pick<OrgNode, 'name' | 'description' | 'logo' | 'website'>;
  variant?: 'parent' | 'child';
}

export function OrgCard({ node, variant = 'child' }: OrgCardProps) {
  if (variant === 'parent') {
    return (
      <div className="relative flex w-full max-w-md flex-col items-center overflow-hidden rounded-3xl bg-white px-6 py-8 text-center shadow-lift ring-1 ring-artha-navy/15">
        <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-artha-navy via-artha-blue to-artha-sky" aria-hidden="true" />
        <img src={node.logo} alt={node.name} className="h-10 w-auto max-w-[10rem] object-contain sm:h-11" />
        {/* Nama PT hanya tampil di tablet & desktop; di HP cukup logo */}
        <h3 className="mt-4 hidden text-xl font-extrabold leading-snug tracking-tight text-artha-navy sm:block">{node.name}</h3>
        <p className="mt-5 rounded-full sm:mt-3 bg-artha-navy px-3.5 py-1 text-xs font-semibold text-white">{node.description}</p>
      </div>
    );
  }

  return (
    <div className="group relative flex w-full flex-1 flex-col items-center overflow-hidden rounded-2xl bg-white px-2 pb-4 pt-5 text-center shadow-soft ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:ring-artha-navy/20 sm:rounded-3xl sm:px-5 sm:pb-6 sm:pt-7">
      <span
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-artha-navy via-artha-blue to-artha-sky transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      {/* Logo: tinggi tetap agar sejajar antar kartu */}
      <div className="flex h-7 w-full items-center justify-center sm:h-10">
        <img src={node.logo} alt={node.name} className="max-h-full w-auto max-w-[85%] object-contain sm:max-w-[10rem]" />
      </div>
      {/* Nama PT hanya tampil di tablet & desktop (tinggi minimum dua baris agar sejajar antar kartu) */}
      <h3 className="mt-4 hidden min-h-[2.5rem] text-sm font-extrabold leading-snug tracking-tight text-artha-navy sm:block">
        {node.name}
      </h3>
      <span className="mt-4 h-px w-8 bg-slate-200 sm:mt-3" aria-hidden="true" />
      <p className="mt-2 flex min-h-[2.6rem] items-center justify-center text-[10px] font-medium leading-snug text-slate-500 sm:mt-3 sm:min-h-[2.1rem] sm:text-xs">{node.description}</p>

      {node.website && (
        <a
          href={node.website.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto hidden items-center gap-1 pt-4 text-xs font-bold text-artha-blue hover:underline sm:inline-flex"
        >
          {node.website.label}
          <ArrowUpRightIcon className="h-3 w-3" />
        </a>
      )}
    </div>
  );
}

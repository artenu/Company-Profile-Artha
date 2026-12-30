import { buttonClasses, Container } from '@/components/ui';
import { useTranslation } from '@/lib/i18n';
import { useOpenings } from '../hooks/useOpenings';
import { parseDescription, parseItem, type JobItem } from '../jobText';

const TEXT = {
  id: {
    title: 'Lowongan yang sedang dibuka',
    viewDetails: 'Lihat detail',
    hideDetails: 'Tutup detail',
    about: 'Tentang posisi ini',
    requirements: 'Persyaratan',
    closesOn: 'Lamaran ditutup',
    sendTo: 'Kirim CV ke',
    applyGmail: 'Lamar lewat Gmail',
    apply: 'Aplikasi email lain',
    subject: 'Lamaran',
    dateLocale: 'id-ID',
    types: { permanent: 'Karyawan tetap', contract: 'Kontrak' },
  },
  en: {
    title: 'Current openings',
    viewDetails: 'View details',
    hideDetails: 'Hide details',
    about: 'About the role',
    requirements: 'Requirements',
    closesOn: 'Applications close',
    sendTo: 'Send your CV to',
    applyGmail: 'Apply with Gmail',
    apply: 'Other email app',
    subject: 'Application',
    dateLocale: 'en-GB',
    types: { permanent: 'Permanent', contract: 'Contract' },
  },
};

/** `mailto:` hanya menawarkan aplikasi terpasang, jadi pengguna Gmail di browser diberi tautan sendiri. */
function gmailUrl(to: string, subject: string) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}`;
}

function JobList({ items }: { items: JobItem[] }) {
  return (
    <ul className="list-disc space-y-3 pl-5 marker:text-artha-blue">
      {items.map(({ topic, text }, index) => (
        <li key={index} className="pl-1">
          {topic && <strong className="font-bold text-artha-navy">{topic}: </strong>}
          {text}
        </li>
      ))}
    </ul>
  );
}

/**
 * Daftar lowongan dari ASS; tidak dirender bila kosong atau ASS tidak bisa dihubungi.
 * Tiap lowongan berupa baris yang bisa dibuka, supaya teks panjang tidak memenuhi halaman.
 */
export function OpeningsSection() {
  const { pick } = useTranslation();
  const { data: openings } = useOpenings();
  const text = pick(TEXT);

  if (!openings?.length) return null;

  return (
    <Container size="lg" className="pt-16">
      <h2 className="text-2xl font-extrabold tracking-tight text-artha-navy sm:text-[2rem]">{text.title}</h2>
      <ul className="mt-8 space-y-4">
        {openings.map((opening) => (
          <li key={opening.id}>
            <details className="group rounded-3xl bg-white ring-1 ring-slate-200 transition-shadow open:ring-slate-300 hover:ring-slate-300">
              <summary className="flex cursor-pointer list-none flex-col gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between md:px-8 [&::-webkit-details-marker]:hidden">
                <div>
                  <p className="text-sm font-bold text-artha-blue">{opening.company}</p>
                  <h3 className="mt-1 text-xl font-extrabold text-artha-navy">{opening.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {opening.location} · {text.types[opening.employment_type]}
                    {opening.closes_on &&
                      ` · ${text.closesOn} ${new Intl.DateTimeFormat(text.dateLocale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(opening.closes_on))}`}
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-2 text-sm font-bold text-artha-navy">
                  <span className="group-open:hidden">{text.viewDetails}</span>
                  <span className="hidden group-open:inline">{text.hideDetails}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </summary>
              <div className="mx-6 border-t border-slate-200 py-6 md:mx-8 md:py-8">
                <div className="grid gap-8 leading-7 text-slate-600 lg:grid-cols-2 lg:gap-12">
                  <div>
                    <h4 className="font-bold text-artha-navy">{text.about}</h4>
                    <div className="mt-4 space-y-3">
                      {parseDescription(opening.description).map((block, index) =>
                        block.kind === 'list' ? <JobList key={index} items={block.items} /> : <p key={index}>{block.text}</p>,
                      )}
                    </div>
                  </div>
                  {opening.requirements.length > 0 && (
                    <div>
                      <h4 className="mb-4 font-bold text-artha-navy">{text.requirements}</h4>
                      <JobList items={opening.requirements.map(parseItem)} />
                    </div>
                  )}
                </div>
                <div className="mt-8 border-t border-slate-200 pt-6">
                  <p className="text-sm text-slate-600">
                    {text.sendTo} <span className="break-all font-bold text-artha-navy">{opening.apply_email}</span>
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <a
                      href={gmailUrl(opening.apply_email, `${text.subject}: ${opening.title}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClasses({ size: 'lg', className: 'w-fit' })}
                    >
                      {text.applyGmail}
                    </a>
                    <a
                      href={`mailto:${opening.apply_email}?subject=${encodeURIComponent(`${text.subject}: ${opening.title}`)}`}
                      className="text-sm font-bold text-artha-navy underline underline-offset-4"
                    >
                      {text.apply}
                    </a>
                  </div>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </Container>
  );
}

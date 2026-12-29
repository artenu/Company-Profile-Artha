import { buttonClasses, Container } from '@/components/ui';
import { useTranslation } from '@/lib/i18n';
import { useOpenings } from '../hooks/useOpenings';

const TEXT = {
  id: {
    title: 'Lowongan yang sedang dibuka',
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

/** Daftar lowongan dari ASS; tidak dirender bila kosong atau ASS tidak bisa dihubungi. */
export function OpeningsSection() {
  const { pick } = useTranslation();
  const { data: openings } = useOpenings();
  const text = pick(TEXT);

  if (!openings?.length) return null;

  return (
    <Container size="lg" className="pt-16">
      <h2 className="text-2xl font-extrabold tracking-tight text-artha-navy sm:text-[2rem]">{text.title}</h2>
      <ul className="mt-8 grid gap-6 lg:grid-cols-2">
        {openings.map((opening) => (
          <li key={opening.id} className="rounded-3xl bg-white p-8 ring-1 ring-slate-200">
            <p className="text-sm font-bold text-artha-blue">{opening.company}</p>
            <h3 className="mt-1 text-xl font-extrabold text-artha-navy">{opening.title}</h3>
            <p className="mt-2 text-sm text-slate-600">
              {opening.location} · {text.types[opening.employment_type]}
            </p>
            {opening.closes_on && (
              <p className="mt-1 text-sm text-slate-600">
                {text.closesOn}{' '}
                {new Intl.DateTimeFormat(text.dateLocale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(opening.closes_on))}
              </p>
            )}
            <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">{opening.description}</p>
            {opening.requirements.length > 0 && (
              <>
                <h4 className="mt-4 font-bold text-artha-navy">{text.requirements}</h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600">
                  {opening.requirements.map((requirement, index) => (
                    <li key={index}>{requirement}</li>
                  ))}
                </ul>
              </>
            )}
            <p className="mt-6 text-sm text-slate-600">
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
          </li>
        ))}
      </ul>
    </Container>
  );
}

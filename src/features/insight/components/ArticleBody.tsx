import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { buttonClasses, CheckIcon } from '@/components/ui';
import type { NewsBlock } from '@/content/news';

/** Teks di antara *bintang* tampil miring (istilah asing), selebihnya teks biasa. */
function withEmphasis(text: string): ReactNode {
  return text.split(/\*([^*]+)\*/).map((part, index) => (index % 2 === 1 ? <em key={index}>{part}</em> : part));
}

/** Isi artikel dari CMS: paragraf, judul, subjudul, kutipan, daftar poin, kotak ajakan, tombol. */
export function ArticleBody({ blocks }: { blocks: NewsBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (typeof block === 'string') return <p key={index}>{withEmphasis(block)}</p>;

        if ('heading' in block) return <h2 key={index}>{block.heading}</h2>;

        if ('subheading' in block) return <h3 key={index}>{block.subheading}</h3>;

        if ('quote' in block) {
          return (
            <blockquote key={index} className="relative my-12 rounded-3xl bg-artha-mist px-7 py-8 first:mt-0 sm:px-10 sm:py-10">
              <span className="absolute -top-5 left-7 font-serif text-7xl leading-none text-artha-blue/40 sm:left-10" aria-hidden="true">
                “
              </span>
              <p className="text-balance text-xl font-semibold leading-relaxed tracking-tight text-artha-navy sm:text-2xl">
                {withEmphasis(block.quote)}
              </p>
            </blockquote>
          );
        }

        if ('callout' in block) {
          return (
            <aside key={index} className="relative isolate mt-14 overflow-hidden rounded-3xl bg-artha-navy-950 p-8 text-white sm:p-10">
              <div className="bg-grid-light absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
              <div className="absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-artha-blue/30 blur-3xl" aria-hidden="true" />
              <p className="text-balance text-xl font-bold leading-snug sm:text-2xl">{block.callout.heading}</p>
              <p className="mt-4 text-[16px] leading-8 text-white/75">{withEmphasis(block.callout.text)}</p>
            </aside>
          );
        }

        if ('list' in block) {
          return (
            <ul key={index}>
              {block.list.map((point, pointIndex) => (
                <li key={pointIndex} className="flex gap-4">
                  <span className="mt-1.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-artha-navy text-white">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    {point.lead && (
                      <Fragment>
                        <strong>{withEmphasis(point.lead)}</strong>{' '}
                      </Fragment>
                    )}
                    {withEmphasis(point.text)}
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <div key={index} className="mt-8 flex flex-wrap gap-3">
            {block.actions.map((action, actionIndex) => (
              <Link key={action.to} to={action.to} className={buttonClasses({ variant: actionIndex === 0 ? 'primary' : 'secondary' })}>
                {action.label}
              </Link>
            ))}
          </div>
        );
      })}
    </>
  );
}

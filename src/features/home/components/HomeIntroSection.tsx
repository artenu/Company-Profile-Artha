import { Link } from 'react-router-dom';
import { COMPANIES } from '@/constants/companies';
import { ABOUT_SECTION_LINKS } from '@/constants/navigation';
import { ArrowRightIcon, buttonClasses, Container, Eyebrow, Reveal } from '@/components/ui';
import { GroupHighlights } from '@/features/about';
import { useTranslation } from '@/lib/i18n';
import { HOME_INTRO } from '../constants';

export function HomeIntroSection() {
  const { t, pick } = useTranslation();

  return (
    <section id="home-about" aria-labelledby="home-intro-title" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="bg-grid mask-radial absolute -right-32 top-0 h-[36rem] w-[36rem] opacity-70" aria-hidden="true" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <Eyebrow>{HOME_INTRO.eyebrow}</Eyebrow>
          <h2 id="home-intro-title" className="mt-5 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-artha-navy sm:text-[2.75rem]">
            {HOME_INTRO.title}
          </h2>
          <div className="mt-7 space-y-5 text-pretty text-base leading-8 text-slate-600 sm:text-[17px]">
            {pick(HOME_INTRO.paragraphs).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link to={ABOUT_SECTION_LINKS.aboutArtha} className={buttonClasses({ variant: 'outline', className: 'mt-9' })}>
            {t('nav_about_artha')}
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-5">
          <div className="relative">
            <div className="absolute -inset-3 -z-10 rotate-2 rounded-[2rem] bg-gradient-to-br from-artha-mist to-artha-navy-100" aria-hidden="true" />
            <div className="overflow-hidden rounded-[1.75rem] shadow-card">
              <img
                src={COMPANIES.artha.banner}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full scale-105 object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
              />
            </div>
            <div className="absolute -bottom-8 left-4 right-4 rounded-2xl bg-white/95 p-5 shadow-lift ring-1 ring-slate-900/5 backdrop-blur sm:left-8 sm:right-8 sm:p-6">
              <GroupHighlights />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

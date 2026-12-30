import { SECTION_IDS } from "@/constants/navigation";
import { ChevronLeftIcon, ChevronRightIcon, Container } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useTranslation } from "@/lib/i18n";
import { HERO_AUTOPLAY_MS, HERO_SLIDES } from "../constants";
import { useSlider } from "../hooks/useSlider";

const arrowClass =
  "flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-artha-navy";

export function HeroSlider() {
  const { t, pick } = useTranslation();
  const { current, goTo, next, prev } = useSlider(
    HERO_SLIDES.length,
    HERO_AUTOPLAY_MS,
  );

  return (
    <section
      id={SECTION_IDS.home}
      aria-roledescription="carousel"
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-artha-navy-950 sm:min-h-[640px]">
      {HERO_SLIDES.map((slide, index) => {
        const active = index === current;
        return (
          <div
            key={slide.company.key}
            className={cn("hero-slide", active && "is-active")}
            aria-hidden={!active}>
            <picture>
              {slide.company.bannerMobile && (
                <source
                  media="(max-width: 639px)"
                  srcSet={slide.company.bannerMobile}
                />
              )}
              <img
                src={slide.company.banner}
                alt=""
                fetchPriority={index === 0 ? "high" : "low"}
                className="hero-media absolute inset-0 h-full w-full object-cover"
              />
            </picture>
            {/* Overlay: di HP gelap dari bawah saja agar foto tetap terlihat; di layar lebar gelap dari kiri */}
            <div className="absolute inset-0 hidden bg-gradient-to-r from-artha-navy-950/75 via-artha-navy-950/40 to-artha-navy-950/10 sm:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-artha-navy-950/90 via-artha-navy-950/40 to-artha-navy-950/15 sm:hidden" />

            {/* Di HP judul berada di bawah (dekat navigasi slide); di layar lebar di tengah */}
            <Container className="relative z-10 flex h-full flex-col justify-end pb-32 pt-28 sm:justify-center sm:pb-24">
              <div className="max-w-3xl">
                <h1 className="hero-reveal text-balance text-[2.5rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
                  {pick(slide.title)}
                </h1>
              </div>
            </Container>
          </div>
        );
      })}

      {/* Navigasi slide: gradient gelap di belakangnya agar tetap terlihat di foto yang terang */}
      <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-artha-navy-950/70 via-artha-navy-950/30 to-transparent pt-16">
        <Container>
          <div className="flex items-center justify-between gap-6 border-t border-white/25 py-6 sm:py-7">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((slide, index) => {
                const active = index === current;
                return (
                  <button
                    key={slide.company.key}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={t("common_slide", {
                      number: String(index + 1),
                    })}
                    aria-current={active}
                    className="flex h-6 items-center">
                    <span
                      className={cn(
                        "relative block h-[3px] overflow-hidden rounded-full transition-all duration-500",
                        active
                          ? "w-12 bg-white/35"
                          : "w-5 bg-white/55 hover:bg-white/80",
                      )}>
                      {active && (
                        <span
                          key={current}
                          className="absolute inset-0 origin-left animate-progress bg-white"
                          style={{ animationDuration: `${HERO_AUTOPLAY_MS}ms` }}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label={t("common_previous")}
                className={arrowClass}>
                <ChevronLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={t("common_next")}
                className={arrowClass}>
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

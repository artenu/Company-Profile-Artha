import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";

interface PageHeroProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Gambar latar; tanpa gambar akan memakai pola grid. */
  image?: string;
  /** Konten tambahan di bawah deskripsi (tab, tombol, dsb.). */
  children?: ReactNode;
  /** Ruang ekstra di bawah, untuk kartu yang menumpuk (-mt) ke hero. */
  overlap?: boolean;
  className?: string;
  titleId?: string;
  /** Lebar container, samakan dengan konten di bawahnya. */
  size?: "md" | "lg" | "xl";
}

/** Header halaman bergaya gelap, dipakai di seluruh halaman selain beranda. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  children,
  overlap,
  className,
  titleId,
  size = "xl",
}: PageHeroProps) {
  return (
    <header
      className={cn(
        "relative isolate overflow-hidden bg-artha-navy-950 text-white",
        className,
      )}>
      {image ? (
        <img
          key={image}
          src={image}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full scale-105 animate-fade-in object-cover opacity-50"
        />
      ) : (
        <div
          className="bg-grid-light mask-fade-b absolute inset-0 -z-20"
          aria-hidden="true"
        />
      )}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-artha-navy-950 via-artha-navy-250/65"
        aria-hidden="true"
      />

      <Container
        size={size}
        className={cn(
          "pt-36 sm:pt-40",
          overlap ? "pb-36 sm:pb-40" : "pb-16 sm:pb-20",
        )}>
        <div className="max-w-3xl animate-fade-up">
          {eyebrow && <Eyebrow tone="light">{eyebrow}</Eyebrow>}
          <h1
            id={titleId}
            className="mt-5 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
              {description}
            </p>
          )}
        </div>
        {children && (
          <div className="mt-9 animate-fade-up [animation-delay:120ms]">
            {children}
          </div>
        )}
      </Container>
    </header>
  );
}

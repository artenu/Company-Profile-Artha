# Artha Company — Corporate Website

Website korporat **PT. Artha Lintas Samudera (Artha Company)**, dibangun dengan React + TypeScript (Vite).

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 3 · React Router · TanStack Query · Zustand · Yup

## Menjalankan

```bash
npm install
npm run dev        # development server
npm run build      # typecheck + build produksi ke dist/
npm run preview    # preview hasil build
```

Salin `.env.example` menjadi `.env` bila ingin mengatur API:

| Variabel | Keterangan |
| --- | --- |
| `VITE_API_BASE_URL` | Base URL backend yang dipakai `apiFetch` |
| `VITE_USE_MOCK_API` | `true` (default) = pakai mock API lokal; `false` = kirim request ke backend |

## Struktur Folder

```
src/
├── app/                      # Router, providers, layout utama
│   ├── layouts/MainLayout.tsx    # Header, Footer, Login modal, Toast, scroll handling
│   ├── providers.tsx             # QueryClientProvider
│   └── router.tsx                # Hanya mengimpor dari pages/
├── pages/                    # Satu file per route (komposisi section dari features/)
│   ├── HomePage.tsx, AboutPage.tsx, SubsidiariesPage.tsx
│   ├── InsightPage.tsx, InsightArticlePage.tsx, CareersPage.tsx
│   └── NotFoundPage.tsx
├── components/
│   ├── layout/               # Kerangka situs: Header, Footer, LanguageSwitcher
│   └── ui/                   # Komponen dasar reusable (design system)
│       ├── Button.tsx (+ buttonClasses), Container.tsx, Eyebrow.tsx
│       ├── SectionHeading.tsx, PageHero.tsx, Reveal.tsx
│       ├── Modal.tsx, FormField.tsx, Toast.tsx, icons.tsx
├── features/                 # Dikelompokkan per fitur (components, constants, hooks, ...)
│   ├── home/                 # Hero slider, intro, pilar, insight terbaru
│   ├── about/                # Overview, 4 pilar + detail perusahaan, GroupHighlights
│   ├── milestone/            # Timeline "How we grew"
│   ├── group-holding/        # Corporate structure (kepemilikan %)
│   ├── subsidiaries/         # Profil anak perusahaan per tab
│   ├── insight/              # Daftar & halaman artikel insight
│   ├── careers/              # Halaman karier (+ komponen lowongan/cek status siap pakai)
│   └── auth/                 # Login Corporate SSO
├── hooks/                    # Hook global: useInView, useScrolled, useBodyScrollLock
├── lib/                      # apiFetch, i18n, mock API, validation, cn
├── stores/                   # Store Zustand global (bahasa, toast)
├── constants/                # Data lintas fitur: companies.ts, navigation.ts
├── styles/globals.css        # Tailwind layers + style global (header, hero, reveal, prose)
├── types/
├── App.tsx
└── main.tsx

public/assets/                # Gambar & logo (diakses via /assets/...)
```

### Gambar

- File asli (resolusi penuh) disimpan di `assets-source/` dan **tidak** ikut di-deploy.
- Versi siap web (WebP, maks. 1920px) serta favicon dibuat ke `public/assets/` dengan `npm run images` (memakai `sharp`).
- Untuk menambah/mengganti gambar: taruh file asli di `assets-source/images/`, jalankan `npm run images`, lalu rujuk sebagai `/assets/images/<nama>.webp`.

### Design system

- **Token** ada di `tailwind.config.ts`: `artha-navy` (+ skala `50`–`950`), `artha-navy-dark`, `artha-blue`, `artha-sky`, `artha-mist`, `artha-ink`, shadow `soft`/`card`/`lift`, serta animasi `fade-up`, `scale-in`, `progress`.
- **Gunakan komponen `components/ui`** alih-alih menulis ulang kelas: `Container` untuk lebar konten, `SectionHeading`/`Eyebrow` untuk judul section, `PageHero` untuk header halaman, `buttonClasses()` untuk tombol maupun `<Link>`, dan `Reveal` untuk animasi muncul saat scroll.
- **Header transparan**: halaman yang diawali hero gelap didaftarkan di `IMMERSIVE_PATHS` (`constants/navigation.ts`); halaman lain otomatis mendapat header solid dan padding atas.

### Konvensi

- **Konten statis** milik satu fitur disimpan di `features/<fitur>/constants.ts`; yang dipakai lintas fitur di `src/constants/`.
- **Teks bilingual**: label UI di `lib/i18n/translations.ts` (akses via `t('key')`); konten data memakai tipe `Localized<T>` (`{ id, en }`) dan diambil via `pick(value)`.
- **Pemanggilan API** hanya melalui `features/<fitur>/services` → `apiFetch`. Komponen memakai hook TanStack Query di `features/<fitur>/hooks`, tidak memanggil service langsung.
- **Mock API**: endpoint di `lib/mock/index.ts` mencerminkan kontrak backend:
  - `GET  /careers/jobs?entity=ALS`
  - `GET  /careers/applications/status?q=<regId|nama>`
  - `POST /careers/applications`
  - `POST /auth/sso/login`

/**
 * Kamus teks UI (label, heading, tombol, pesan validasi).
 * Konten data (profil perusahaan, milestone, lowongan) disimpan bersama datanya dalam bentuk `Localized<T>`.
 * Placeholder `{nama}` diisi lewat `t(key, { nama: '...' })`.
 */
const id = {
  // Navigation
  nav_home: 'Home',
  nav_about: 'About Us',
  nav_about_artha: 'About Artha',
  nav_milestone: 'Milestone',
  nav_group_holding: 'Corporate Structure',
  nav_subsidiaries: 'Subsidiaries',
  nav_insight: 'Insight',
  nav_careers: 'Careers',
  nav_contact: 'Contact Us',
  nav_login: 'Login',
  nav_toggle_menu: 'Buka/tutup menu',

  // Common
  common_close: 'Tutup',
  common_previous: 'Sebelumnya',
  common_next: 'Berikutnya',
  common_slide: 'Slide {number}',
  common_retry: 'Coba lagi',
  common_back_to_top: 'Kembali ke atas',

  // Hero & ringkasan perusahaan
  facts_founded: 'Tahun berdiri',
  facts_pillars: 'Pilar bisnis',

  // About
  about_title: 'Empat Pilar Bisnis Terintegrasi',
  click_here: 'Click Here',
  back_to_pillars: 'Kembali ke About Artha',
  visit_website: 'Kunjungi Website Resmi',

  // Milestone
  milestone_eyebrow: 'MILESTONE',
  milestone_title: 'How we grew',

  // Corporate structure
  struct_eyebrow: 'OWNERSHIP',
  struct_title: 'Corporate Structure',

  // Insight
  insight_eyebrow: 'INSIGHT',
  insight_title: 'Perspektif Industri & Kabar Korporat',
  insight_read_more: 'Baca selengkapnya',
  insight_back_all: 'Kembali ke semua Insight',
  insight_not_found: 'Insight tidak ditemukan',
  insight_back_to_list: 'Kembali ke Insight',
  insight_published: 'Dipublikasikan {date}',

  // Careers
  careers_eyebrow: 'CAREERS AT ARTHA',
  careers_title: 'Berkarya bersama Artha',
  careers_subtitle:
    'Setiap langkah besar dimulai dari orang-orang yang siap bergerak bersama. Temukan ruang untuk bertumbuh di ekosistem logistik, komoditas, energi, dan teknologi kami.',
  careers_contact_eyebrow: 'MULAI DARI SINI',
  careers_contact_title: 'Mari kenalan dan bangun masa depan bersama.',
  careers_contact_description: 'Ingin bergabung dengan Artha? Kirim CV terbaru dan perkenalan singkat melalui email. Sertakan bidang atau posisi yang Anda minati agar kami dapat mengenal profil Anda lebih baik.',
  careers_fields_label: 'Bidang usaha Artha',
  careers_email_label: 'Kirim lamaran dan perkenalan Anda ke',
  careers_email_action: 'Kirim Email',
  careers_email_hint: 'Tombol ini membuka aplikasi email di perangkat Anda.',
  careers_filter_label: 'Filter PT:',
  careers_filter_all: 'Semua Entitas',
  careers_apply: 'Lamar via Artha HRD',
  careers_criteria_heading: 'Kriteria & Ketentuan Utama:',
  careers_deadline: 'Deadline',
  careers_jobs_error: 'Gagal memuat lowongan.',
  careers_jobs_empty: 'Belum ada lowongan untuk entitas ini.',

  careers_status_badge: 'Artha HRIS Live Sync',
  careers_status_title: 'Cek Pengumuman Hasil Seleksi Lamaran',
  careers_status_input_label: 'Nomor registrasi',
  careers_status_placeholder: 'Nomor Registrasi (cth: ARTHA-2026-8812)',
  careers_status_submit: 'Cek Hasil',
  careers_status_loading: 'Memeriksa data di Artha HRIS…',
  careers_status_error: 'Gagal memeriksa status. Silakan coba lagi.',
  careers_status_hint: 'Masukkan nomor registrasi yang valid (contoh:',
  careers_status_hint_or: 'atau',

  careers_apply_badge: 'Artha HRD Direct Apply',
  careers_apply_name: 'Nama Lengkap Sesuai KTP',
  careers_apply_name_placeholder: 'Contoh: Andi Wijaya',
  careers_apply_email: 'Email Aktif',
  careers_apply_whatsapp: 'Nomor WhatsApp',
  careers_apply_cv: 'Tautan CV / Portofolio / LinkedIn',
  careers_apply_submit: 'Kirim Lamaran ke Artha HRIS',
  careers_apply_submitting: 'Mengirim…',
  careers_apply_error: 'Gagal mengirim lamaran. Silakan coba lagi.',
  careers_apply_success: 'Lamaran terkirim! Nomor Registrasi HRD Anda: {regId}',

  // Auth
  login_title: 'Artha Corporate SSO',
  login_subtitle: 'Akses portal internal Artha, Artenu, Veddira, dan Lentera.',
  login_email: 'Email Korporat',
  login_password: 'Kata Sandi',
  login_submit: 'Masuk ke Portal',
  login_submitting: 'Memproses…',
  login_error: 'Autentikasi gagal. Silakan coba lagi.',
  login_success: 'Autentikasi Corporate SSO berhasil.',

  // Validation (dipakai sebagai message di schema Yup)
  validation_name_required: 'Nama lengkap wajib diisi',
  validation_name_min: 'Nama minimal 3 karakter',
  validation_email_required: 'Email wajib diisi',
  validation_email_invalid: 'Format email tidak valid',
  validation_whatsapp_required: 'Nomor WhatsApp wajib diisi',
  validation_whatsapp_invalid: 'Nomor WhatsApp tidak valid (contoh: 0812xxxxxxxx)',
  validation_cv_required: 'Tautan CV / portofolio wajib diisi',
  validation_cv_invalid: 'Tautan harus berupa URL lengkap (https://...)',
  validation_password_required: 'Kata sandi wajib diisi',

  // Footer
  footer_navigation: 'Navigation',
  footer_offices: 'Kantor',
  footer_rights: 'All Rights Reserved.',

  // Not found
  notfound_title: 'Halaman tidak ditemukan',
  notfound_subtitle: 'Halaman yang Anda cari tidak tersedia atau telah dipindahkan.',
  notfound_back: 'Kembali ke Beranda',
};

export type TranslationKey = keyof typeof id;

const en: Record<TranslationKey, string> = {
  // Navigation
  nav_home: 'Home',
  nav_about: 'About Us',
  nav_about_artha: 'About Artha',
  nav_milestone: 'Milestone',
  nav_group_holding: 'Corporate Structure',
  nav_subsidiaries: 'Subsidiaries',
  nav_insight: 'Insight',
  nav_careers: 'Careers',
  nav_contact: 'Contact Us',
  nav_login: 'Login',
  nav_toggle_menu: 'Toggle menu',

  // Common
  common_close: 'Close',
  common_previous: 'Previous',
  common_next: 'Next',
  common_slide: 'Slide {number}',
  common_retry: 'Try again',
  common_back_to_top: 'Back to top',

  // Hero & group highlights
  facts_founded: 'Established',
  facts_pillars: 'Business pillars',

  // About
  about_title: 'Four Integrated Business Pillars',
  click_here: 'Click Here',
  back_to_pillars: 'Back to About Artha',
  visit_website: 'Visit Official Website',

  // Milestone
  milestone_eyebrow: 'MILESTONE',
  milestone_title: 'How we grew',

  // Corporate structure
  struct_eyebrow: 'OWNERSHIP',
  struct_title: 'Corporate Structure',

  // Insight
  insight_eyebrow: 'INSIGHT',
  insight_title: 'Industry Perspectives & Corporate News',
  insight_read_more: 'Read more',
  insight_back_all: 'Back to all Insights',
  insight_not_found: 'Insight not found',
  insight_back_to_list: 'Back to Insight',
  insight_published: 'Published {date}',

  // Careers
  careers_eyebrow: 'CAREERS AT ARTHA',
  careers_title: 'Grow your career with Artha',
  careers_subtitle:
    'Every meaningful step begins with people ready to move forward together. Find room to grow across our logistics, commodities, energy, and technology businesses.',
  careers_contact_eyebrow: 'START HERE',
  careers_contact_title: 'Let’s connect and build what comes next.',
  careers_contact_description: 'Interested in joining Artha? Email us your latest CV and a brief introduction. Include the field or role that interests you so we can get to know your profile.',
  careers_fields_label: 'Artha business areas',
  careers_email_label: 'Send your application and introduction to',
  careers_email_action: 'Send Email',
  careers_email_hint: 'This button opens the email app on your device.',
  careers_filter_label: 'Filter Entity:',
  careers_filter_all: 'All Entities',
  careers_apply: 'Apply via Artha HRD',
  careers_criteria_heading: 'Key Criteria & Requirements:',
  careers_deadline: 'Deadline',
  careers_jobs_error: 'Failed to load job openings.',
  careers_jobs_empty: 'No openings for this entity yet.',

  careers_status_badge: 'Artha HRIS Live Sync',
  careers_status_title: 'Check Your Application Result',
  careers_status_input_label: 'Registration number',
  careers_status_placeholder: 'Registration No. (e.g. ARTHA-2026-8812)',
  careers_status_submit: 'Check Result',
  careers_status_loading: 'Checking Artha HRIS records…',
  careers_status_error: 'Failed to check status. Please try again.',
  careers_status_hint: 'Enter a valid registration number (e.g.',
  careers_status_hint_or: 'or',

  careers_apply_badge: 'Artha HRD Direct Apply',
  careers_apply_name: 'Full Name (as per ID Card)',
  careers_apply_name_placeholder: 'e.g. Andi Wijaya',
  careers_apply_email: 'Active Email',
  careers_apply_whatsapp: 'WhatsApp Number',
  careers_apply_cv: 'CV / Portfolio / LinkedIn Link',
  careers_apply_submit: 'Submit Application to Artha HRIS',
  careers_apply_submitting: 'Submitting…',
  careers_apply_error: 'Failed to submit application. Please try again.',
  careers_apply_success: 'Application submitted! Your HRD Registration ID: {regId}',

  // Auth
  login_title: 'Artha Corporate SSO',
  login_subtitle: 'Access the internal portals of Artha, Artenu, Veddira, and Lentera.',
  login_email: 'Corporate Email',
  login_password: 'Password',
  login_submit: 'Sign in to Portal',
  login_submitting: 'Signing in…',
  login_error: 'Authentication failed. Please try again.',
  login_success: 'Corporate SSO authentication successful.',

  // Validation
  validation_name_required: 'Full name is required',
  validation_name_min: 'Name must be at least 3 characters',
  validation_email_required: 'Email is required',
  validation_email_invalid: 'Invalid email format',
  validation_whatsapp_required: 'WhatsApp number is required',
  validation_whatsapp_invalid: 'Invalid WhatsApp number (e.g. 0812xxxxxxxx)',
  validation_cv_required: 'CV / portfolio link is required',
  validation_cv_invalid: 'Link must be a full URL (https://...)',
  validation_password_required: 'Password is required',

  // Footer
  footer_navigation: 'Navigation',
  footer_offices: 'Offices',
  footer_rights: 'All Rights Reserved.',

  // Not found
  notfound_title: 'Page not found',
  notfound_subtitle: 'The page you are looking for is unavailable or has been moved.',
  notfound_back: 'Back to Home',
};

export const translations = { id, en } as const;

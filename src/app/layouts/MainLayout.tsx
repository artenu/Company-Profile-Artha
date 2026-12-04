import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer, Header } from '@/components/layout';
import { Toast } from '@/components/ui';
import { IMMERSIVE_PATHS } from '@/constants/navigation';
import { LoginModal } from '@/features/auth';

export function MainLayout() {
  const [loginOpen, setLoginOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const immersive = IMMERSIVE_PATHS.includes(pathname);

  // Scroll ke atas saat pindah halaman, atau ke anchor bila URL memiliki hash.
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return (
    <>
      <Header onLoginClick={() => setLoginOpen(true)} />
      {/* Halaman "immersive" memulai konten di bawah header transparan; lainnya diberi ruang setinggi header. */}
      <main className={immersive ? undefined : 'pt-20'}>
        <Outlet />
      </main>
      <Footer />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      <Toast />
    </>
  );
}
